// client/api/walks.ts
// API helper functions for Pathways 370 backend integration

const API_BASE = '/api';

// ============================================
// TYPES
// ============================================

export interface Walk {
  id: string;
  location: string[];
  themes: string[];
  description: string;
  duration: 'short' | 'medium' | 'long' | 'custom';
  customDuration?: number;
  developmentalAge: 'child' | 'teen' | 'adult';
  tone: 'casual' | 'formal' | 'enthusiastic';
  finalScript?: string;
  createdAt: Date;
  resource: string[];
}

export interface Resource {
  id: string;
  walkId: string;
  fileType: 'pdf' | 'jpg' | 'png';
  filePath: string;
  fileName: string;
  extractedText?: string;
  userDescription?: string;
  aiDescription?: string;
  reliabilityScore?: number;
  tags: string[];
  flagged: boolean;
}

export interface Location {
  id: string;
  walkId: string;
  name: string;
  order: number;
  blurbs: string[];
  transition?: string;
  description?: string;
}

export interface Blurb {
  id: string;
  walkId: string;
  content: string;
  tags: string[];
  order: number;
  isLocationSpecific: boolean;
  locationId?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

// ============================================
// WALK ENDPOINTS
// ============================================

/**
 * Create a new walk
 * Used on: Welcome Page
 */
export async function createWalk(data: {
  location: string[];
  themes: string[];
  description: string;
  duration: 'short' | 'medium' | 'long' | 'custom';
  customDuration?: number;
}): Promise<ApiResponse<Walk>> {
  const response = await fetch(`${API_BASE}/walks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return response.json();
}

/**
 * Get a walk by ID
 */
export async function getWalk(walkId: string): Promise<ApiResponse<{
  walk: Walk;
  resourceCount: number;
  locationCount: number;
}>> {
  const response = await fetch(`${API_BASE}/walks/${walkId}`);
  return response.json();
}

/**
 * Update walk settings (tone, age level, final script)
 */
export async function updateWalk(
  walkId: string,
  updates: {
    developmentalAge?: 'child' | 'teen' | 'adult';
    tone?: 'casual' | 'formal' | 'enthusiastic';
    finalScript?: string;
  }
): Promise<ApiResponse<Walk>> {
  const response = await fetch(`${API_BASE}/walks/${walkId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates)
  });
  return response.json();
}

// ============================================
// RESOURCE ENDPOINTS
// ============================================

/**
 * Upload a resource file (PDF, JPG, PNG)
 * Used on: Archive Page
 */
export async function uploadResource(
  walkId: string,
  file: File,
  userDescription?: string
): Promise<Resource> {
  const formData = new FormData();
  formData.append('file', file);
  if (userDescription) {
    formData.append('userDescription', userDescription);
  }

  const response = await fetch(`${API_BASE}/walks/${walkId}/resources`, {
    method: 'POST',
    body: formData
  });

  if (!response.ok) {
    throw new Error('Failed to upload resource');
  }

  return response.json();
}

/**
 * Get all resources for a walk
 */
export async function getResources(walkId: string): Promise<Resource[]> {
  const response = await fetch(`${API_BASE}/walks/${walkId}/resources`);
  return response.json();
}

/**
 * Delete a resource
 */
export async function deleteResource(resourceId: string): Promise<{ message: string }> {
  const response = await fetch(`${API_BASE}/resources/${resourceId}`, {
    method: 'DELETE'
  });
  return response.json();
}

// ============================================
// BLURB GENERATION
// ============================================

/**
 * Generate AI blurbs from uploaded resources
 * Used on: Categorize Page (after uploading resources)
 */
export async function generateBlurbs(walkId: string): Promise<{
  message: string;
  blurbs: Blurb[];
  metadata: {
    totalWalkMinutes: number;
    narrationMinutes: number;
    totalWords: number;
    wordsPerBlurb: number;
  };
}> {
  const response = await fetch(`${API_BASE}/walks/${walkId}/generate-blurbs`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' }
  });

  if (!response.ok) {
    throw new Error('Failed to generate blurbs');
  }

  return response.json();
}

/**
 * Get unassigned blurbs (for drag-and-drop)
 */
export async function getUnassignedBlurbs(walkId: string): Promise<Blurb[]> {
  const response = await fetch(`${API_BASE}/walks/${walkId}/unassigned-blurbs`);
  return response.json();
}

// ============================================
// LOCATION ENDPOINTS
// ============================================

/**
 * Create a new location stop
 * Used on: Studio Page
 */
export async function createLocation(
  walkId: string,
  data: {
    name: string;
    description?: string;
    order?: number;
  }
): Promise<Location> {
  const response = await fetch(`${API_BASE}/walks/${walkId}/locations`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return response.json();
}

/**
 * Get all locations for a walk
 */
export async function getLocations(walkId: string): Promise<Location[]> {
  const response = await fetch(`${API_BASE}/walks/${walkId}/locations`);
  return response.json();
}

/**
 * Update a location
 */
export async function updateLocation(
  locationId: string,
  updates: {
    name?: string;
    description?: string;
    transition?: string;
  }
): Promise<Location> {
  const response = await fetch(`${API_BASE}/locations/${locationId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates)
  });
  return response.json();
}

/**
 * Delete a location
 */
export async function deleteLocation(locationId: string): Promise<{ message: string }> {
  const response = await fetch(`${API_BASE}/locations/${locationId}`, {
    method: 'DELETE'
  });
  return response.json();
}

/**
 * Reorder locations
 */
export async function reorderLocations(
  walkId: string,
  locationIds: string[]
): Promise<Location[]> {
  const response = await fetch(`${API_BASE}/walks/${walkId}/locations/reorder`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ locationIds })
  });
  return response.json();
}

/**
 * Set transition text for a location
 */
export async function setTransition(
  locationId: string,
  transition: string
): Promise<{ message: string; location: Location }> {
  const response = await fetch(`${API_BASE}/locations/${locationId}/transition`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ transition })
  });
  return response.json();
}

// ============================================
// BLURB MANAGEMENT
// ============================================

/**
 * Assign a blurb to a location
 */
export async function assignBlurbToLocation(
  locationId: string,
  data: {
    content: string;
    tags?: string[];
    isLocationSpecific?: boolean;
  }
): Promise<Blurb> {
  const response = await fetch(`${API_BASE}/locations/${locationId}/blurbs`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return response.json();
}

/**
 * Get all blurbs for a location
 */
export async function getBlurbsForLocation(locationId: string): Promise<Blurb[]> {
  const response = await fetch(`${API_BASE}/locations/${locationId}/blurbs`);
  return response.json();
}

/**
 * Update blurb content/tags
 */
export async function updateBlurb(
  blurbId: string,
  updates: {
    content?: string;
    tags?: string[];
  }
): Promise<Blurb> {
  const response = await fetch(`${API_BASE}/blurbs/${blurbId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates)
  });
  return response.json();
}

/**
 * Edit blurb text (for manual editing)
 */
export async function editBlurbText(
  blurbId: string,
  content: string
): Promise<{ message: string; blurb: Blurb }> {
  const response = await fetch(`${API_BASE}/blurbs/${blurbId}/text`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ content })
  });
  return response.json();
}

/**
 * Move a blurb to a different location
 */
export async function moveBlurb(
  blurbId: string,
  newLocationId: string
): Promise<Blurb> {
  const response = await fetch(`${API_BASE}/blurbs/${blurbId}/move`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ newLocationId })
  });
  return response.json();
}

/**
 * Reorder blurbs within a location
 */
export async function reorderBlurbs(
  locationId: string,
  blurbIds: string[]
): Promise<Blurb[]> {
  const response = await fetch(`${API_BASE}/locations/${locationId}/blurbs/reorder`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ blurbIds })
  });
  return response.json();
}

/**
 * Delete a blurb
 */
export async function deleteBlurb(blurbId: string): Promise<{ message: string }> {
  const response = await fetch(`${API_BASE}/blurbs/${blurbId}`, {
    method: 'DELETE'
  });
  return response.json();
}

// ============================================
// SCRIPT COMPILATION
// ============================================

/**
 * Get the compiled script for the entire walk
 * Used on: Audio Page
 */
export async function getCompiledScript(walkId: string): Promise<{
  walkId: string;
  walkName: string;
  locationCount: number;
  locations: Array<{
    locationId: string;
    name: string;
    description?: string;
    order: number;
    blurbs: Array<{
      id: string;
      content: string;
      order: number;
      tags: string[];
    }>;
    transition: string;
  }>;
  fullScript: string;
}> {
  const response = await fetch(`${API_BASE}/walks/${walkId}/script`);
  return response.json();
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Test if backend is reachable
 */
export async function pingBackend(): Promise<{ message: string }> {
  const response = await fetch(`${API_BASE}/ping`);
  return response.json();
}

// ============================================
// AUDIO EXPORT ENDPOINTS
// ============================================

/**
 * Generate a short audio sample for preview
 * Used on: Audio Page (before generating full audio)
 */
export async function generateAudioSample(walkId: string): Promise<{
  success: boolean;
  message: string;
  audioUrl: string;
  filePath: string;
}> {
  const response = await fetch(`${API_BASE}/walks/${walkId}/export/sample`, {
    method: 'POST'
  });
  return response.json();
}

/**
 * Generate the full audio file for download
 * Used on: Audio Page (final export)
 */
export async function generateFullAudio(walkId: string): Promise<{
  success: boolean;
  message: string;
  audioUrl: string;
  filePath: string;
  scriptLength: number;
  estimatedMinutes: number;
}> {
  const response = await fetch(`${API_BASE}/walks/${walkId}/export/audio`, {
    method: 'POST'
  });
  return response.json();
}

/**
 * Get debug info (development only)
 */
export async function getDebugInfo(): Promise<any> {
  const response = await fetch(`${API_BASE}/debug`);
  return response.json();
}