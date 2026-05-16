import express from "express";
import cors from "cors";
import pinoHttp from "pino-http";
import { logger } from "./lib/logger.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { notFoundHandler } from "./middleware/notFound.js";
import { createV1Router } from "./routes/v1/index.js";
import type { CommandService } from "./services/CommandService.js";
import type { SystemStateService } from "./services/SystemStateService.js";

export function createApp(
  systemState: SystemStateService,
  commandService: CommandService
) {
  const app = express();

  app.use(cors());
  app.use(express.json());
  app.use(pinoHttp({ logger }));

  app.get("/", (_req, res) => {
    res.json({
      name: "ACTC Gas Safety Grid API",
      version: "0.1.0"
    });
  });

  app.use("/api/v1", createV1Router(systemState, commandService));
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

