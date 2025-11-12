import { Router, RequestHandler } from 'express';
import { dataStore } from '../data/store';

const router = Router();

// ============================================
// GET FULL COMPILED SCRIPT
// ============================================
// GET /api/walks/:walkId/script
// Returns the complete script with all locations and blurbs
const getCompiledScript: RequestHandler = (req, res) => {
  const { walkId } = req.params;

  // Validate: Walk must exist
  console.log('walkId received:', walkId);
  console.log('Existing walk IDs:', Array.from(dataStore.walks.keys()));
  const walk = dataStore.getWalk(walkId);
  if (!walk) {
    res.status(404).json({ error: 'Walk not found' });
    return;
  }

  // Get all locations for this walk (sorted by order)
  const locations = dataStore.getLocationsByWalkId(walkId);

  // Build compiled script structure
  const compiledLocations = locations.map(location => {
    // Get all blurbs for this location (sorted by order)
    const blurbs = location.blurbs
      .map(blurbId => dataStore.getBlurb(blurbId))
      .filter(blurb => blurb !== undefined)
      .sort((a, b) => a.order - b.order)
      .map(blurb => ({
        id: blurb.id,
        content: blurb.content,
        order: blurb.order,
        tags: blurb.tags
      }));

    return {
      locationId: location.id,
      name: location.name,
      description: location.description,
      order: location.order,
      blurbs: blurbs,
      transition: location.transition || ''
    };
  });

  // Generate full script as plain text
  let fullScript = '';
  compiledLocations.forEach((location, index) => {
    // Location header
    fullScript += `Stop ${index + 1}: ${location.name}\n`;
    if (location.description) {
      fullScript += `${location.description}\n`;
    }
    fullScript += '\n';

    // Blurbs
    location.blurbs.forEach(blurb => {
      fullScript += `${blurb.content}\n\n`;
    });

    // Transition (if exists and not last location)
    if (location.transition && index < compiledLocations.length - 1) {
      fullScript += `[Transition]\n${location.transition}\n\n`;
    }

    // Separator between locations
    if (index < compiledLocations.length - 1) {
      fullScript += '---\n\n';
    }
  });

  res.json({
    walkId: walk.id,
    walkName: walk.location.join(', '),
    locationCount: locations.length,
    locations: compiledLocations,
    fullScript: fullScript.trim()
  });
};

// ============================================
// EDIT BLURB TEXT
// ============================================
// PUT /api/blurbs/:blurbId/text
// Body: { content: string }
const editBlurbText: RequestHandler = (req, res) => {
  const { blurbId } = req.params;
  const { content } = req.body;

  // Validate: Blurb must exist
  const blurb = dataStore.getBlurb(blurbId);
  if (!blurb) {
    res.status(404).json({ error: 'Blurb not found' });
    return;
  }

  // Validate: Content is required
  if (!content || typeof content !== 'string') {
    res.status(400).json({ error: 'Content is required' });
    return;
  }

  // Update content
  blurb.content = content.trim();
  dataStore.saveBlurb(blurb);

  res.json({
    message: 'Blurb text updated successfully',
    blurb: blurb
  });
};

// ============================================
// SET LOCATION TRANSITION TEXT
// ============================================
// PUT /api/locations/:locationId/transition
// Body: { transition: string }
const setTransitionText: RequestHandler = (req, res) => {
  const { locationId } = req.params;
  const { transition } = req.body;

  // Validate: Location must exist
  const location = dataStore.getLocation(locationId);
  if (!location) {
    res.status(404).json({ error: 'Location not found' });
    return;
  }

  // Validate: Transition must be a string (can be empty)
  if (transition === undefined || typeof transition !== 'string') {
    res.status(400).json({ error: 'Transition must be a string' });
    return;
  }

  // Update transition
  location.transition = transition.trim();
  dataStore.saveLocation(location);

  res.json({
    message: 'Transition text updated successfully',
    location: location
  });
};

// ============================================
// REGISTER ROUTES
// ============================================
router.get('/walks/:walkId/script', getCompiledScript);
router.put('/blurbs/:blurbId/text', editBlurbText);
router.put('/locations/:locationId/transition', setTransitionText);

export default router;