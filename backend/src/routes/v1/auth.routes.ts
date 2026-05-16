import { Router } from "express";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { env } from "../../config/env.js";

const loginSchema = z.object({
  username: z.string(),
  password: z.string()
});

export const authRouter = Router();

authRouter.post("/login", (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json(parsed.error.flatten());
  }

  const role = parsed.data.username === "admin" ? "admin" : "operator";
  const token = jwt.sign(
    {
      role
    },
    env.JWT_SECRET,
    {
      subject: parsed.data.username,
      expiresIn: "8h"
    }
  );

  return res.json({
    token,
    user: {
      id: parsed.data.username,
      role
    }
  });
});

