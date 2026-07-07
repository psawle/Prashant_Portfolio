import type { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";

export const errorHandler = (
  err: unknown,
  _req: Request,
  res: Response,
  next: NextFunction
): void => {
  void next;
  if (err instanceof ZodError) {
    res.status(400).json({ success: false, errors: err.flatten() });
    return;
  }

  if (err instanceof Error) {
    res.status(500).json({ success: false, message: err.message });
    return;
  }

  res.status(500).json({ success: false, message: "Unexpected server error." });
};
