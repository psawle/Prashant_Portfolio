import type { Request, Response } from "express";
import { z } from "zod";
import { Subscriber } from "../models/subscriber.model";

const subscribePayloadSchema = z.object({
  email: z.string().email(),
});

export const createSubscriber = async (req: Request, res: Response): Promise<void> => {
  const payload = subscribePayloadSchema.parse(req.body);
  const existing = await Subscriber.findOne({ email: payload.email }).lean();

  if (existing) {
    res.json({ success: true, message: "Already subscribed." });
    return;
  }

  await Subscriber.create(payload);
  res.status(201).json({ success: true, message: "Subscribed successfully." });
};
