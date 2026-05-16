import { Router } from "express";
import type { SystemStateService } from "../../services/SystemStateService.js";

export function createHealthRouter(systemState: SystemStateService) {
  const router = Router();

  router.get("/", async (_req, res) => {
    const systemStatus = await systemState.getSystemStatus();
    res.json({
      status: "ok",
      systemStatus,
      timestamp: new Date().toISOString()
    });
  });

  return router;
}

