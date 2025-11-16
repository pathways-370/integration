// server/routes/generate.ts
import { Router, RequestHandler } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { Blurb } from '@shared/type';
import { dataStore } from '../data/store';
import aiService from '../services/aiService';

const router = Router();

// ============================================
// GENERATE BLURBS FROM RESOURCES USING AI
// ============================================
// POST /api/walks/:walkId/generate-blurbs
const generateBlurbs: RequestHandler = async (req, res) => {
  const { walkId } = req.params;

  // Validate: Walk must exist
  const walk = dataStore.getWalk(walkId);
  if (!walk) {
    res.status(404).json({ error: 'Walk not found' });
    return;
  }

  // Get all resources for this walk
  const resources = dataStore.getResourcesByWalkId(walkId);
  
  if (resources.length === 0) {
    res.status(400).json({ error: 'No resources uploaded for this walk. Upload resources first.' });
    return;
  }

  try {
    // ============================================
    // CALCULATE TOTAL WORD COUNT FROM WALK DURATION
    // ============================================
    
    // Step 1: Convert duration to minutes
    let totalMinutes: number;
    switch (walk.duration) {
      case 'short':
        totalMinutes = 15;
        break;
      case 'medium':
        totalMinutes = 45;
        break;
      case 'long':
        totalMinutes = 90;
        break;
      case 'custom':
        totalMinutes = walk.customDuration || 45;
        break;
      default:
        totalMinutes = 45;
    }

    // Step 2: Calculate narration time (60% of walk, 40% for walking/transitions)
    const narrationMinutes = totalMinutes * 0.6;
    
    // Step 3: Convert to words (average speaking rate: 150 words/minute)
    const WORDS_PER_MINUTE = 150;
    let totalWords = Math.floor(narrationMinutes * WORDS_PER_MINUTE);
    
    // Step 4: Apply overall cap (no more than 12 minutes total narration)
    const MAX_TOTAL_MINUTES = 12;
    const MAX_TOTAL_WORDS = MAX_TOTAL_MINUTES * WORDS_PER_MINUTE;
    totalWords = Math.min(totalWords, MAX_TOTAL_WORDS);
    
    // Step 5: Check per-blurb cap (no single blurb longer than 10 minutes)
    const MAX_WORDS_PER_BLURB = 10 * WORDS_PER_MINUTE; // 1500 words
    const wordsPerBlurb = Math.floor(totalWords / resources.length);
    
    if (wordsPerBlurb > MAX_WORDS_PER_BLURB) {
      // If individual blurbs would be too long, cap the total
      totalWords = MAX_WORDS_PER_BLURB * resources.length;
    }

    // Build walk context for AI
    const walkContext = {
      location: walk.location.join(', '),
      themes: walk.themes,
      description: walk.description
    };

    console.log(`Generating blurbs: ${totalWords} total words across ${resources.length} resources`);

    // Call M3's AI service with TOTAL word count
    // aiService will divide by resources.length internally
    const generatedBlurbs = await aiService.generateBlurbs(
      resources,
      walkContext,
      totalWords
    );

    // Create Blurb objects (unassigned to any location yet)
    const blurbObjects: Blurb[] = generatedBlurbs.map((blurb, index) => ({
      id: uuidv4(),
      walkId: walkId,
      content: blurb.content,
      tags: blurb.tags,
      order: index,
      isLocationSpecific: false,
      locationId: undefined
    }));

    // Save all blurbs to store
    blurbObjects.forEach(blurb => {
      dataStore.saveBlurb(blurb);
    });

    res.status(201).json({
      message: `Generated ${blurbObjects.length} blurbs from ${resources.length} resources`,
      blurbs: blurbObjects,
      metadata: {
        totalWalkMinutes: totalMinutes,
        narrationMinutes: Math.floor(narrationMinutes),
        totalWords: totalWords,
        wordsPerBlurb: Math.floor(totalWords / resources.length)
      }
    });

  } catch (error) {
    console.error('Blurb generation error:', error);
    res.status(500).json({ 
      error: 'Failed to generate blurbs. Check that OpenAI API key is configured.' 
    });
  }
};

// ============================================
// GET UNASSIGNED BLURBS (for drag-and-drop)
// ============================================
// GET /api/walks/:walkId/unassigned-blurbs
const getUnassignedBlurbs: RequestHandler = (req, res) => {
  const { walkId } = req.params;

  const walk = dataStore.getWalk(walkId);
  if (!walk) {
    res.status(404).json({ error: 'Walk not found' });
    return;
  }

  // Get all blurbs for this walk that aren't assigned to a location
  const allBlurbs = dataStore.getBlurbsByWalkId(walkId);
  const unassignedBlurbs = allBlurbs.filter(blurb => !blurb.locationId);

  res.json(unassignedBlurbs);
};

// ============================================
// REGISTER ROUTES
// ============================================
router.post('/walks/:walkId/generate-blurbs', generateBlurbs);
router.get('/walks/:walkId/unassigned-blurbs', getUnassignedBlurbs);

export default router;