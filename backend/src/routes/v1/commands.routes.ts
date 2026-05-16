import { Router } from "express";
import { z } from "zod";
import { authenticate, requireRole } from "../../middleware/auth.js";
import type { AuthenticatedRequest } from "../../types.js";
import type { CommandService } from "../../services/CommandService.js";

const commandSchema = z.object({
  siteId: z.string(),
  zoneId: z.string(),
  nodeId: z.string(),
  action: z.enum(["trigger_alarm", "shutdown_solenoid", "reset_device", "override_emergency"]),
  reason: z.string().optional()
});

export function createCommandsRouter(commandService: CommandService) {
  const router = Router();

  router.post("/", authenticate, requireRole(["operator", "admin"]), async (req: AuthenticatedRequest, res) => {
    const parsed = commandSchema.safeParse(req.body);
    if (!parsed.success || !req.auth) {
      return res.status(400).json(parsed.success ? { message: "Auth required" } : parsed.error.flatten());
    }

    const command = await commandService.issueCommand({
      ...parsed.data,
      issuedBy: req.auth.userId
    });

    return res.status(202).json(command);
  });

  return router;
}

