import { Router } from "express";
import type { SystemStateService } from "../../services/SystemStateService.js";

export function createDashboardRouter(systemState: SystemStateService) {
  const router = Router();

  router.get("/bootstrap", async (_req, res) => {
    res.json(await systemState.getBootstrap());
  });

  return router;
}

