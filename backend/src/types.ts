import type { Request } from "express";
import type { UserRole } from "@actc/shared";

export interface AuthenticatedRequest extends Request {
  auth?: {
    userId: string;
    role: UserRole;
  };
}

