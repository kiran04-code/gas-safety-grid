import { Router } from "express";
import { z } from "zod";
import type { SystemStateService } from "../../services/SystemStateService.js";

const querySchema = z.object({
  range: z.enum(["live", "1h", "24h", "7d"]).default("live"),
  nodeId: z.string().optional()
});

export function createAnalyticsRouter(systemState: SystemStateService) {
  const router = Router();

  router.get("/", async (req, res) => {
    const parsed = querySchema.safeParse(req.query);
    if (!parsed.success) {
      return res.status(400).json(parsed.error.flatten());
    }

    res.json(await systemState.getAnalytics(parsed.data.range, parsed.data.nodeId));
  });

  return router;
}

