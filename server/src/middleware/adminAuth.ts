import type { NextFunction, Request, Response } from "express";
import { env } from "../config/env";

export const adminAuth = (req: Request, res: Response, next: NextFunction): void => {
  const token = req.header("x-admin-token");
  if (token !== env.ADMIN_TOKEN) {
    res.status(401).json({ success: false, message: "Unauthorized" });
    return;
  }
  next();
};
