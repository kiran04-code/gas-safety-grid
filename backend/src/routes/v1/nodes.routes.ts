import { Router } from "express";
import type { SystemStateService } from "../../services/SystemStateService.js";

export function createNodesRouter(systemState: SystemStateService) {
  const router = Router();

  router.get("/", async (_req, res) => {
    res.json(await systemState.getNodes());
  });

  router.get("/zones", async (_req, res) => {
    res.json(await systemState.getZones());
  });

  return router;
}

