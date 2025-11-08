// server/data/store.ts - In-memory storage (no database)

import { Walk, Resource, Location, Blurb } from '../../shared/types';
class DataStore {
  private walks = new Map<string, Walk>();
  private resources = new Map<string, Resource>();
  private locations = new Map<string, Location>();
  private blurbs = new Map<string, Blurb>();

  // Walk methods
  saveWalk(walk: Walk): void {
    this.walks.set(walk.id, walk);
  }

  getWalk(id: string): Walk | undefined {
    return this.walks.get(id);
  }

  deleteWalk(id: string): void {
    this.walks.delete(id);
  }

  // Resource methods
  saveResource(resource: Resource): void {
    this.resources.set(resource.id, resource);
  }

  getResource(id: string): Resource | undefined {
    return this.resources.get(id);
  }

  getResourcesByWalkId(walkId: string): Resource[] {
    return Array.from(this.resources.values())
      .filter(r => r.walkId === walkId);
  }

  deleteResource(id: string): void {
    this.resources.delete(id);
  }

  // Location methods
  saveLocation(location: Location): void {
    this.locations.set(location.id, location);
  }

  getLocation(id: string): Location | undefined {
    return this.locations.get(id);
  }

  getLocationsByWalkId(walkId: string): Location[] {
    return Array.from(this.locations.values())
      .filter(l => l.walkId === walkId)
      .sort((a, b) => a.order - b.order);
  }

  deleteLocation(id: string): void {
    this.locations.delete(id);
  }

  // Blurb methods
  saveBlurb(blurb: Blurb): void {
    this.blurbs.set(blurb.id, blurb);
  }

  getBlurb(id: string): Blurb | undefined {
    return this.blurbs.get(id);
  }

  getBlurbsByWalkId(walkId: string): Blurb[] {
    return Array.from(this.blurbs.values())
      .filter(b => b.walkId === walkId);
  }

  deleteBlurb(id: string): void {
    this.blurbs.delete(id);
  }
}

// Export single instance
export const dataStore = new DataStore();