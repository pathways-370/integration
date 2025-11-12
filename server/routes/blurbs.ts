import { Router, RequestHandler } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { Blurb } from '@shared/type';
import { dataStore } from '../data/store';

const router = Router();

// ============================================
// CREATE BLURB AND ASSIGN TO LOCATION
// ============================================
// POST /api/locations/:locationId/blurbs
// Body: { content: string, tags?: string[], isLocationSpecific?: boolean }
const createBlurb: RequestHandler = (req, res) => {
  const { locationId } = req.params;
  const { content, tags, isLocationSpecific } = req.body;

  // Validate: Location must exist
  const location = dataStore.getLocation(locationId);
  if (!location) {
    res.status(404).json({ error: 'Location not found' });
    return;
  }

  // Validate: Content is required
  if (!content || typeof content !== 'string') {
    res.status(400).json({ error: 'Blurb content is required' });
    return;
  }

  // Create new blurb
  const newBlurb: Blurb = {
    id: uuidv4(),
    walkId: location.walkId,
    content: content.trim(),
    tags: tags || [],
    order: location.blurbs.length, // Add to end
    isLocationSpecific: isLocationSpecific ?? true,
    locationId: locationId
  };

  // Save blurb
  dataStore.saveBlurb(newBlurb);

  // Add to location's blurb list
  location.blurbs.push(newBlurb.id);
  dataStore.saveLocation(location);

  res.status(201).json(newBlurb);
};

// ============================================
// GET ALL BLURBS FOR A LOCATION
// ============================================
// GET /api/locations/:locationId/blurbs
const getBlurbsByLocation: RequestHandler = (req, res) => {
  const { locationId } = req.params;

  // Validate: Location must exist
  const location = dataStore.getLocation(locationId);
  if (!location) {
    res.status(404).json({ error: 'Location not found' });
    return;
  }

  // Get all blurbs for this location
  const blurbs = location.blurbs
    .map(blurbId => dataStore.getBlurb(blurbId))
    .filter((blurb): blurb is Blurb => blurb !== undefined)
    .sort((a, b) => a.order - b.order);

  res.json(blurbs);
};

// ============================================
// UPDATE BLURB CONTENT
// ============================================
// PUT /api/blurbs/:blurbId
// Body: { content?: string, tags?: string[] }
const updateBlurb: RequestHandler = (req, res) => {
  const { blurbId } = req.params;
  const { content, tags } = req.body;

  // Find blurb
  const blurb = dataStore.getBlurb(blurbId);
  if (!blurb) {
    res.status(404).json({ error: 'Blurb not found' });
    return;
  }

  // Update fields if provided
  if (content !== undefined) {
    blurb.content = content.trim();
  }
  if (tags !== undefined) {
    blurb.tags = tags;
  }

  dataStore.saveBlurb(blurb);

  res.json(blurb);
};

// ============================================
// MOVE BLURB TO DIFFERENT LOCATION
// ============================================
// PUT /api/blurbs/:blurbId/move
// Body: { newLocationId: string }
const moveBlurb: RequestHandler = (req, res) => {
  const { blurbId } = req.params;
  const { newLocationId } = req.body;

  // Validate: Blurb must exist
  const blurb = dataStore.getBlurb(blurbId);
  if (!blurb) {
    res.status(404).json({ error: 'Blurb not found' });
    return;
  }

  // Validate: New location must exist
  const newLocation = dataStore.getLocation(newLocationId);
  if (!newLocation) {
    res.status(404).json({ error: 'New location not found' });
    return;
  }

  // Validate: Locations must be in same walk
  if (newLocation.walkId !== blurb.walkId) {
    res.status(400).json({ error: 'Cannot move blurb to location in different walk' });
    return;
  }

  // Remove from old location
  if (blurb.locationId) {
    const oldLocation = dataStore.getLocation(blurb.locationId);
    if (oldLocation) {
      oldLocation.blurbs = oldLocation.blurbs.filter(id => id !== blurbId);
      dataStore.saveLocation(oldLocation);
    }
  }

  // Add to new location
  newLocation.blurbs.push(blurbId);
  dataStore.saveLocation(newLocation);

  // Update blurb
  blurb.locationId = newLocationId;
  blurb.order = newLocation.blurbs.length - 1; // Add to end
  dataStore.saveBlurb(blurb);

  res.json(blurb);
};

// ============================================
// REORDER BLURBS WITHIN A LOCATION
// ============================================
// PUT /api/locations/:locationId/blurbs/reorder
// Body: { blurbIds: string[] } - Array of blurb IDs in new order
const reorderBlurbs: RequestHandler = (req, res) => {
  const { locationId } = req.params;
  const { blurbIds } = req.body;

  // Validate: Location must exist
  const location = dataStore.getLocation(locationId);
  if (!location) {
    res.status(404).json({ error: 'Location not found' });
    return;
  }

  // Validate: blurbIds must be an array
  if (!Array.isArray(blurbIds)) {
    res.status(400).json({ error: 'blurbIds must be an array' });
    return;
  }

  // Validate: All blurb IDs must belong to this location
  const validIds = blurbIds.every(id => {
    const blurb = dataStore.getBlurb(id);
    return blurb && blurb.locationId === locationId;
  });

  if (!validIds) {
    res.status(400).json({ error: 'Invalid blurb IDs provided' });
    return;
  }

  // Update order property on each blurb
  blurbIds.forEach((blurbId, index) => {
    const blurb = dataStore.getBlurb(blurbId);
    if (blurb) {
      blurb.order = index;
      dataStore.saveBlurb(blurb);
    }
  });

  // Update location's blurb array
  location.blurbs = blurbIds;
  dataStore.saveLocation(location);

  // Return updated blurbs
  const blurbs = blurbIds
    .map(id => dataStore.getBlurb(id))
    .filter((blurb): blurb is Blurb => blurb !== undefined);

  res.json(blurbs);
};

// ============================================
// DELETE BLURB
// ============================================
// DELETE /api/blurbs/:blurbId
const deleteBlurb: RequestHandler = (req, res) => {
  const { blurbId } = req.params;

  // Find blurb
  const blurb = dataStore.getBlurb(blurbId);
  if (!blurb) {
    res.status(404).json({ error: 'Blurb not found' });
    return;
  }

  // Remove from location's blurb list
  if (blurb.locationId) {
    const location = dataStore.getLocation(blurb.locationId);
    if (location) {
      location.blurbs = location.blurbs.filter(id => id !== blurbId);
      dataStore.saveLocation(location);
    }
  }

  // Delete the blurb
  dataStore.deleteBlurb(blurbId);

  res.json({ message: 'Blurb deleted successfully' });
};

// ============================================
// REGISTER ROUTES
// ============================================
router.post('/locations/:locationId/blurbs', createBlurb);
router.get('/locations/:locationId/blurbs', getBlurbsByLocation);
router.put('/blurbs/:blurbId', updateBlurb);
router.put('/blurbs/:blurbId/move', moveBlurb);
router.put('/locations/:locationId/blurbs/reorder', reorderBlurbs);
router.delete('/blurbs/:blurbId', deleteBlurb);

export default router;