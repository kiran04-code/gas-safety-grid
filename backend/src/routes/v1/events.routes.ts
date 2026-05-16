import { Router } from "express";
import type { SystemStateService } from "../../services/SystemStateService.js";

export function createEventsRouter(systemState: SystemStateService) {
  const router = Router();

  router.get("/", async (req, res) => {
    const limit = req.query.limit ? Number(req.query.limit) : 25;
    res.json(await systemState.getEvents(limit));
  });

  return router;
}

