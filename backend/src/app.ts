import express, { Request, Response } from "express";

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Basic route
app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    message: "Web Scraping Dashboard API is running",
  });
});

// Health check
app.get("/api/health", (req: Request, res: Response) => {
  res.status(200).json({
    status: "OK",
    message: "Web Scraping Dashboard API is healthy",
    timestamp: new Date().toISOString(),
  });
});

export default app;