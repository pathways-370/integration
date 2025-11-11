// server/routes/walks.ts - Section 1: Walk creation

import { Router, RequestHandler } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { dataStore } from '../data/store';
import { Walk, CreateWalkRequest, ApiResponse } from '@shared/type';

const router = Router();

// POST /api/walks - Create new walk
const createWalk: RequestHandler = (req, res) => {
  try {
    const { location, themes, description, duration, customDuration } = req.body as CreateWalkRequest;

    // Validation
    if (!location) {
      res.status(400).json({
        success: false,
        error: 'Location is required'
      });
      return;
    }

    // Create walk object
    const walk: Walk = {
      id: uuidv4(),
      location: [],
      themes: themes || [],
      description,
      duration: duration || 'medium',
      customDuration,
      developmentalAge: 'adult',
      tone: 'casual',
      createdAt: new Date(),
      resource: []         // ✅ Add this
    };

    // Save to store
    dataStore.walks.set(walk.id, walk);

    const response: ApiResponse<Walk> = {
      success: true,
      data: walk
    };

    res.status(201).json(response);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to create walk'
    });
  }
};

// GET /api/walks/:walkId - Get walk by ID
const getWalk: RequestHandler = (req, res) => {
  try {
    const { walkId } = req.params;
    const walk = dataStore.walks.get(walkId);

    if (!walk) {
      res.status(404).json({
        success: false,
        error: 'Walk not found'
      });
      return;
    }

    // Get resource count
    const resources = walk.resource
      .map(id => dataStore.resources.get(id))
      .filter(r => r !== undefined);
    
    const locations = walk.location
      .map(id => dataStore.locations.get(id))
      .filter(l => l !== undefined);

    res.json({
      success: true,
      data: {
        walk,
        resourceCount: resources.length,
        locationCount: locations.length
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to get walk'
    });
  }
};

// PUT /api/walks/:walkId - Update walk settings
const updateWalk: RequestHandler = (req, res) => {
  try {
    const { walkId } = req.params;
    const walk = dataStore.walks.get(walkId);

    if (!walk) {
      res.status(404).json({
        success: false,
        error: 'Walk not found'
      });
      return;
    }

    // Update only provided fields
    const { developmentalAge, tone, finalScript } = req.body;
    
    if (developmentalAge) walk.developmentalAge = developmentalAge;
    if (tone) walk.tone = tone;
    if (finalScript !== undefined) walk.finalScript = finalScript;

    // No need to call saveWalk - we're updating the object in the Map directly

    res.json({
      success: true,
      data: walk
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to update walk'
    });
  }
};

// ============================================
// REGISTER ROUTES
// ============================================
router.post('/walks', createWalk);
router.get('/walks/:walkId', getWalk);
router.put('/walks/:walkId', updateWalk);

export default router;