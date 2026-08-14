import express, { Request, Response } from "express";
import cors from "cors";
import bodyParser from "body-parser";

// Import routes
import { chatRoutes } from "./routes/chat.js";
import { qaRoutes } from "./routes/qa.js";
import { healthRoutes } from "./routes/health.js";

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Health check endpoint
app.get("/health", (req: Request, res: Response) => {
  res.json({ status: "OK", message: "Server is running" });
});

// API Routes
app.use("/api/health", healthRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/qa", qaRoutes);

// Root endpoint
app.get("/", (req: Request, res: Response) => {
  res.json({
    message: "LangChain Gemini AI Express Server",
    version: "1.0.0",
    endpoints: {
      health: "GET /health",
      chat: {
        simple: "POST /api/chat/simple",
        withHistory: "POST /api/chat/history",
      },
      qa: {
        ask: "POST /api/qa/ask",
      },
    },
  });
});

// Error handling middleware
app.use((err: any, req: Request, res: Response) => {
  console.error(err);
  res.status(500).json({
    error: "Internal Server Error",
    message: err.message,
  });
});

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({ error: "Endpoint not found" });
});

export { app, PORT };
