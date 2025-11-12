import "dotenv/config";
import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";
import walkRoutes from './routes/walks';        // ✅ Changed
import locationRoutes from './routes/locations';
import blurbRoutes from './routes/blurbs';
import { dataStore } from './data/store';

export function createServer() {
  const app = express();

  // Middleware
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use(cors());

  // Routes
  app.use('/api', walkRoutes);        // ✅ Now works!
  app.use('/api', locationRoutes);

  //blurbs
  app.use('/api', blurbRoutes);

  // Example routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);

  // Debug endpoint - ADD THIS TEMPORARILY
app.get("/api/debug", (_req, res) => {
  res.json({
    walks: Array.from(dataStore.walks.keys()),
    locations: Array.from(dataStore.locations.keys()),
    blurbs: Array.from(dataStore.blurbs.keys()),
    walkDetails: Array.from(dataStore.walks.values()),
    locationDetails: Array.from(dataStore.locations.values())
  });
});

  return app;
}