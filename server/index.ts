import "dotenv/config";
import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";
import walkRoutes from './routes/walks';        // ✅ Changed
import locationRoutes from './routes/locations';
import blurbRoutes from './routes/blurbs';
import scriptRoutes from './routes/script';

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
//script routes
  app.use('/api', scriptRoutes);
  // Example routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);

  return app;
}