import { Router } from "express";
import { authRouter } from "./auth.routes.js";
import { createAnalyticsRouter } from "./analytics.routes.js";
import { createCommandsRouter } from "./commands.routes.js";
import { createDashboardRouter } from "./dashboard.routes.js";
import { createEventsRouter } from "./events.routes.js";
import { createHealthRouter } from "./health.routes.js";
import { createNodesRouter } from "./nodes.routes.js";
import type { CommandService } from "../../services/CommandService.js";
import type { SystemStateService } from "../../services/SystemStateService.js";

export function createV1Router(
  systemState: SystemStateService,
  commandService: CommandService
) {
  const router = Router();

  router.use("/auth", authRouter);
  router.use("/health", createHealthRouter(systemState));
  router.use("/dashboard", createDashboardRouter(systemState));
  router.use("/nodes", createNodesRouter(systemState));
  router.use("/events", createEventsRouter(systemState));
  router.use("/analytics", createAnalyticsRouter(systemState));
  router.use("/commands", createCommandsRouter(commandService));

  return router;
}

