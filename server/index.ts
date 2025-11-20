import "dotenv/config";
import express from "express";
import path from 'path';
import cors from "cors";
import { handleDemo } from "./routes/demo";
import walkRoutes from './routes/walks';        // ✅ Changed
import locationRoutes from './routes/locations';
import blurbRoutes from './routes/blurbs';
import scriptRoutes from './routes/script';
import resourceRoutes from './routes/resources';
import generateRoutes from './routes/generate';
import { generateAudio } from './services/ttsService.ts';
import exportRoutes from './routes/export';

export function createServer() {
  const app = express();

  // Middleware
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use(cors());
  app.use('/api', resourceRoutes);
  app.use('/api', generateRoutes);


  // Routes
  app.use('/api', walkRoutes);        // ✅ Now works!
  app.use('/api', locationRoutes);

  //blurbs
  app.use('/api', blurbRoutes);
//script routes
  app.use('/api', scriptRoutes);
  // Example routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  //register route
  app.use('/api', exportRoutes);

  //export route
  app.use('/exports', express.static(path.join(process.cwd(), 'exports')));

app.get('/api/test-audio', async (_req, res) => {
  try {
    const filePath = await generateAudio('Hello, this is a test of the audio system.', 'test-audio');
    res.json({ success: true, filePath });
  } catch (error) {
    res.status(500).json({ success: false, error: String(error) });
  }
});
  app.get("/api/demo", handleDemo);

  
  return app;
}