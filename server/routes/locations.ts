import { Router, RequestHandler } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { Location } from '@shared/type';
import { dataStore } from '../data/store';

const router = Router();

// ============================================
// CREATE NEW LOCATION
// ============================================
// POST /api/walks/:walkId/locations
// Body: { name: string, description?: string, order?: number }
const createLocation: RequestHandler = (req, res) => {
  const { walkId } = req.params;
  const { name, description, order } = req.body;

  // Validate: Walk must exist
  const walk = dataStore.walks.get(walkId);
  if (!walk) {
    res.status(404).json({ error: 'Walk not found' });
    return;
  }

  // Validate: Name is required
  if (!name || typeof name !== 'string') {
    res.status(400).json({ error: 'Location name is required' });
    return;
  }

  // Create new location
  const newLocation: Location = {
    id: uuidv4(),
    walkId,
    name: name.trim(),
    description: description?.trim() || '',
    order: order ?? walk.location.length, // Default: add to end
    blurbs: [],
    transition: '',
    //audioUrl: null,
    //qrCodeUrl: null
  };

  // Save to data store
  dataStore.locations.set(newLocation.id, newLocation);
  
  // Add to walk's location list
  walk.location.push(newLocation.id);

  res.status(201).json(newLocation);
};

// ============================================
// GET ALL LOCATIONS FOR A WALK
// ============================================
// GET /api/walks/:walkId/locations
const getLocationsByWalk: RequestHandler = (req, res) => {
  const { walkId } = req.params;

  // Validate: Walk must exist
  const walk = dataStore.walks.get(walkId);
  if (!walk) {
    res.status(404).json({ error: 'Walk not found' });
    return;
  }

  // Get all locations for this walk
  const locations = walk.location
    .map(locationId => dataStore.locations.get(locationId))
    .filter((loc): loc is Location => loc !== undefined) // Remove any missing locations
    .sort((a, b) => a.order - b.order); // Sort by order

  res.json(locations);
};

// ============================================
// UPDATE LOCATION DETAILS
// ============================================
// PUT /api/locations/:locationId
// Body: { name?: string, description?: string, transitionText?: string }
const updateLocation: RequestHandler = (req, res) => {
  const { locationId } = req.params;
  const { name, description, transitionText } = req.body;

  // Find location
  const location = dataStore.locations.get(locationId);
  if (!location) {
    res.status(404).json({ error: 'Location not found' });
    return;
  }

  // Update fields if provided
  if (name !== undefined) {
    location.name = name.trim();
  }
  if (description !== undefined) {
    location.description = description.trim();
  }
  if (transitionText !== undefined) {
    location.transition = transitionText.trim();
  }

  res.json(location);
};

// ============================================
// DELETE LOCATION
// ============================================
// DELETE /api/locations/:locationId
const deleteLocation: RequestHandler = (req, res) => {
  const { locationId } = req.params;

  // Find location
  const location = dataStore.locations.get(locationId);
  if (!location) {
    res.status(404).json({ error: 'Location not found' });
    return;
  }

  // Remove from walk's location list
  const walk = dataStore.walks.get(location.walkId);
  if (walk) {
    walk.location = walk.location.filter(id => id !== locationId);
  }

  // Delete all blurbs associated with this location
  location.blurbs.forEach(blurbs => {
    dataStore.blurbs.delete(blurbs);
  });

  // Delete the location
  dataStore.locations.delete(locationId);

  res.json({ message: 'Location deleted successfully' });
};

// ============================================
// REORDER LOCATIONS
// ============================================
// PUT /api/walks/:walkId/locations/reorder
// Body: { locationIds: string[] } - Array of location IDs in new order
const reorderLocations: RequestHandler = (req, res) => {
  const { walkId } = req.params;
  const { locationIds } = req.body;

  // Validate: Walk must exist
  const walk = dataStore.walks.get(walkId);
  if (!walk) {
    res.status(404).json({ error: 'Walk not found' });
    return;
  }

  // Validate: locationIds must be an array
  if (!Array.isArray(locationIds)) {
    res.status(400).json({ error: 'locationIds must be an array' });
    return;
  }

  // Validate: All location IDs must belong to this walk
  const validIds = locationIds.every(id => {
    const location = dataStore.locations.get(id);
    return location && location.walkId === walkId;
  });

  if (!validIds) {
    res.status(400).json({ error: 'Invalid location IDs provided' });
    return;
  }

  // Update order property on each location
  locationIds.forEach((locationId, index) => {
    const location = dataStore.locations.get(locationId);
    if (location) {
      location.order = index;
    }
  });

  // Update walk's location array
  walk.location = locationIds;

  // Return updated locations
  const locations = locationIds
    .map(id => dataStore.locations.get(id))
    .filter((loc): loc is Location => loc !== undefined);

  res.json(locations);
};

// ============================================
// REGISTER ROUTES
// ============================================
router.post('/walks/:walkId/locations', createLocation);
router.get('/walks/:walkId/locations', getLocationsByWalk);
router.put('/locations/:locationId', updateLocation);
router.delete('/locations/:locationId', deleteLocation);
router.put('/walks/:walkId/locations/reorder', reorderLocations);

export default router;