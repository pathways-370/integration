import { Router, RequestHandler } from 'express';
import { dataStore } from '../data/store';
import { generateAudio, generateSample } from '../services/ttsService';
import path from 'path';

const router = Router();

// ============================================
// GENERATE AUDIO SAMPLE (for preview)
// ============================================
// POST /api/walks/:walkId/export/sample
const generateAudioSample: RequestHandler = async (req, res) => {
  const { walkId } = req.params;

  // Validate: Walk must exist
  const walk = dataStore.getWalk(walkId);
  if (!walk) {
    res.status(404).json({ error: 'Walk not found' });
    return;
  }

  try {
    // Get compiled script
    const script = compileScript(walkId);
    
    if (!script || script.length === 0) {
      res.status(400).json({ error: 'No script content to generate audio from' });
      return;
    }

    // Generate sample (first 200 chars)
    const fileName = `walk-${walkId}-sample`;
    const filePath = await generateSample(script, fileName);

    res.json({
      success: true,
      message: 'Sample audio generated',
      audioUrl: `/exports/${fileName}.mp3`,
      filePath: filePath
    });

  } catch (error) {
    console.error('Sample generation error:', error);
    res.status(500).json({ error: 'Failed to generate audio sample' });
  }
};

// ============================================
// GENERATE FULL AUDIO
// ============================================
// POST /api/walks/:walkId/export/audio
const generateFullAudio: RequestHandler = async (req, res) => {
  const { walkId } = req.params;

  // Validate: Walk must exist
  const walk = dataStore.getWalk(walkId);
  if (!walk) {
    res.status(404).json({ error: 'Walk not found' });
    return;
  }

  try {
    // Get compiled script
    const script = compileScript(walkId);
    
    if (!script || script.length === 0) {
      res.status(400).json({ error: 'No script content to generate audio from' });
      return;
    }

    // Generate full audio
    const fileName = `walk-${walkId}`;
    const filePath = await generateAudio(script, fileName);

    // Store audio URL on walk (optional)
    walk.finalScript = script;
    dataStore.saveWalk(walk);

    res.json({
      success: true,
      message: 'Full audio generated',
      audioUrl: `/exports/${fileName}.mp3`,
      filePath: filePath,
      scriptLength: script.length,
      estimatedMinutes: Math.ceil(script.split(' ').length / 150) // ~150 words per minute
    });

  } catch (error) {
    console.error('Audio generation error:', error);
    res.status(500).json({ error: 'Failed to generate audio' });
  }
};

// ============================================
// HELPER: COMPILE SCRIPT FROM LOCATIONS & BLURBS
// ============================================
function compileScript(walkId: string): string {
  const locations = dataStore.getLocationsByWalkId(walkId);
  
  let fullScript = '';

  locations.forEach((location, index) => {
    // Location header
    fullScript += `Stop ${index + 1}: ${location.name}\n`;
    if (location.description) {
      fullScript += `${location.description}\n`;
    }
    fullScript += '\n';

    // Get blurbs for this location
    const blurbs = location.blurbs
      .map(blurbId => dataStore.getBlurb(blurbId))
      .filter(blurb => blurb !== undefined)
      .sort((a, b) => a!.order - b!.order);

    // Add blurb content
    blurbs.forEach(blurb => {
      if (blurb) {
        fullScript += `${blurb.content}\n\n`;
      }
    });

    // Add transition (if not last location)
    if (location.transition && index < locations.length - 1) {
      fullScript += `${location.transition}\n\n`;
    }
  });

  return fullScript.trim();
}

// ============================================
// REGISTER ROUTES
// ============================================
router.post('/walks/:walkId/export/sample', generateAudioSample);
router.post('/walks/:walkId/export/audio', generateFullAudio);

export default router;