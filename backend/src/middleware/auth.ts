import type { NextFunction, Response } from "express";
import jwt from "jsonwebtoken";
import type { UserRole } from "@actc/shared";
import { env } from "../config/env.js";
import type { AuthenticatedRequest } from "../types.js";

export function authenticate(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Missing bearer token" });
  }

  try {
    const token = authHeader.replace("Bearer ", "");
    const decoded = jwt.verify(token, env.JWT_SECRET) as { sub: string; role: UserRole };
    req.auth = {
      userId: decoded.sub,
      role: decoded.role
    };
    next();
  } catch {
    return res.status(401).json({ message: "Invalid token" });
  }
}

export function requireRole(roles: UserRole[]) {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (!req.auth || !roles.includes(req.auth.role)) {
      return res.status(403).json({ message: "Insufficient permissions" });
    }
    next();
  };
}

