// shared/type.ts - Data structures for your app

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

export interface CreateWalkRequest {
  location: string;
  themes: string[];
  description: string;
  duration: 'short' | 'medium' | 'long' | 'custom';
  customDuration?: number;
}