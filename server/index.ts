import "dotenv/config";
import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";
import { createWalk, getWalk, updateWalk } from "./routes/walks";
export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);
app.post("/api/walks/create", createWalk);
app.get("/api/walks/:walkId", getWalk);
app.put("/api/walks/:walkId", updateWalk);
  return app;
}
