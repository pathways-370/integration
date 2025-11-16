// server/routes/resources.ts
import { Router, RequestHandler } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { Resource } from '@shared/type';
import { dataStore } from '../data/store';
import aiService from '../services/aiService';  // ✅ Changed this line
import { upload } from '../middleware/upload';

const router = Router();

// ============================================
// UPLOAD AND ANALYZE RESOURCE
// ============================================
// POST /api/walks/:walkId/resources
// Form data: file (PDF/JPG/PNG), userDescription (optional)
const uploadResource: RequestHandler = async (req, res) => {
  const { walkId } = req.params;
  const { userDescription } = req.body;

  // Validate: Walk must exist
  const walk = dataStore.getWalk(walkId);
  if (!walk) {
    res.status(404).json({ error: 'Walk not found' });
    return;
  }

  // Check if file was uploaded
  if (!req.file) {
    res.status(400).json({ error: 'No file uploaded' });
    return;
  }

  try {
    // Read file content (for now, just use filename as placeholder)
    // M3 can add proper PDF text extraction later
// Read file content properly
let resourceContent = '';

if (req.file.mimetype === 'application/pdf') {
  // Extract text from PDF
  const pdfParse = require('pdf-parse');
  const fs = require('fs');
  const dataBuffer = fs.readFileSync(req.file.path);
  const pdfData = await pdfParse(dataBuffer);
  resourceContent = pdfData.text;
} else {
  // For images, just use the filename for now
  resourceContent = `Image file: ${req.file.originalname}`;
}
    // Build walk context for AI
    const walkContext = {
      location: walk.location.join(', '),
      themes: walk.themes,
      description: walk.description
    };

    // Generate AI description using M3's function
    const aiDescription = await aiService.generateResourceDescription(
      resourceContent,
      walkContext,
      userDescription
    );

    // Check reliability
    const reliabilityScore = await aiService.checkReliability(resourceContent);

    // Generate tags
    const tags = await aiService.generateTags(resourceContent, walkContext);

    // Create resource object
    const newResource: Resource = {
      id: uuidv4(),
      walkId,
      fileType: req.file.mimetype.includes('pdf') ? 'pdf' : 
                req.file.mimetype.includes('jpeg') ? 'jpg' : 'png',
      filePath: req.file.path,
      fileName: req.file.originalname,
      userDescription: userDescription || undefined,
      aiDescription: aiDescription,
      reliabilityScore: reliabilityScore,
      tags: tags,
      flagged: reliabilityScore < 0.5 // Flag if reliability is low
    };

    // Save to store
    dataStore.saveResource(newResource);

    // Add to walk's resource list
    walk.resource.push(newResource.id);
    dataStore.saveWalk(walk);

    res.status(201).json(newResource);

  } catch (error) {
    console.error('Resource upload error:', error);
    res.status(500).json({ error: 'Failed to process resource' });
  }
};

// ============================================
// GET ALL RESOURCES FOR A WALK
// ============================================
// GET /api/walks/:walkId/resources
const getResourcesByWalk: RequestHandler = (req, res) => {
  const { walkId } = req.params;

  const walk = dataStore.getWalk(walkId);
  if (!walk) {
    res.status(404).json({ error: 'Walk not found' });
    return;
  }

  const resources = dataStore.getResourcesByWalkId(walkId);
  res.json(resources);
};

// ============================================
// DELETE RESOURCE
// ============================================
// DELETE /api/resources/:resourceId
const deleteResource: RequestHandler = (req, res) => {
  const { resourceId } = req.params;

  const resource = dataStore.getResource(resourceId);
  if (!resource) {
    res.status(404).json({ error: 'Resource not found' });
    return;
  }

  // Remove from walk's resource list
  const walk = dataStore.getWalk(resource.walkId);
  if (walk) {
    walk.resource = walk.resource.filter(id => id !== resourceId);
    dataStore.saveWalk(walk);
  }

  // Delete the resource
  dataStore.deleteResource(resourceId);

  res.json({ message: 'Resource deleted successfully' });
};

// ============================================
// REGISTER ROUTES
// ============================================
router.post('/walks/:walkId/resources', upload.single('file'), uploadResource);
router.get('/walks/:walkId/resources', getResourcesByWalk);
router.delete('/resources/:resourceId', deleteResource);

export default router;