import type { NextFunction, Request, Response } from "express";
import { logger } from "../lib/logger.js";

export function errorHandler(
  error: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  logger.error({ error }, "Unhandled request error");
  res.status(500).json({
    message: "Internal server error"
  });
}

