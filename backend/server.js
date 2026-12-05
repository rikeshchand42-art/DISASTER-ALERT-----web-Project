import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import { logger } from "./src/middleware/logger.js";
import { securityHeaders } from "./src/middleware/securityHeaders.js";
import { apiLimiter } from "./src/middleware/rateLimiter.js";
import { notFound } from "./src/middleware/notFound.js";
import { errorHandler } from "./src/middleware/errorHandler.js";
import { initDb } from "./src/config/initdb.js";
import authRoutes from "./src/routes/authRoute.js";
import termsRoutes from "./src/routes/termsRoute.js";

const app = express();
const PORT = process.env.PORT || 8000;

app.use(securityHeaders);
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());
app.use(logger);
app.use("/api", apiLimiter);

app.get("/", (req, res) => {
  res.json({
    message: "Disaster Alert and Community Notification System API",
    sprint: "Sprint 2 - Backend Middleware & Frontend Foundation",
    version: "2.0.0",
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    message: "Server is healthy",
    timestamp: new Date().toISOString(),
  });
});

app.get("/api/about", (req, res) => {
  res.json({
    project: "Disaster Alert and Community Notification System",
    author: "Ritesh Chand",
    module: "ST5007CEM Web Development",
    sprint: "Sprint 2",
    version: "v2.0.0",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/terms", termsRoutes);

app.use(notFound);
app.use(errorHandler);

async function start() {
  try {
    await initDb();
    app.listen(PORT, () => {
      console.log(`Server started on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Error starting server:", error);
    process.exit(1);
  }
}

start();
