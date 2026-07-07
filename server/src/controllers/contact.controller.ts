import type { Request, Response } from "express";
import { z } from "zod";
import { Contact } from "../models/contact.model";

const contactPayloadSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  company: z.string().max(100).optional().default(""),
  message: z.string().min(10).max(5000),
});

export const createContact = async (req: Request, res: Response): Promise<void> => {
  const payload = contactPayloadSchema.parse(req.body);
  const contact = await Contact.create(payload);

  res.status(201).json({
    success: true,
    message: "Message submitted successfully.",
    data: {
      id: contact.id,
      createdAt: contact.createdAt,
    },
  });
};

export const getContacts = async (_req: Request, res: Response): Promise<void> => {
  const contacts = await Contact.find().sort({ createdAt: -1 }).lean();
  res.json({ success: true, data: contacts });
};

export const deleteContact = async (req: Request, res: Response): Promise<void> => {
  await Contact.findByIdAndDelete(req.params.id);
  res.json({ success: true, message: "Lead deleted." });
};

export const toggleContactReadState = async (req: Request, res: Response): Promise<void> => {
  const parsed = z.object({ read: z.boolean() }).parse(req.body);
  const updated = await Contact.findByIdAndUpdate(
    req.params.id,
    { read: parsed.read },
    { new: true }
  ).lean();
  res.json({ success: true, data: updated });
};
