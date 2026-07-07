import { Router } from "express";
import {
  createContact,
  deleteContact,
  getContacts,
  toggleContactReadState,
} from "../controllers/contact.controller";
import { adminAuth } from "../middleware/adminAuth";

export const contactRouter = Router();

contactRouter.post("/contact", createContact);
contactRouter.get("/admin/contacts", adminAuth, getContacts);
contactRouter.patch("/admin/contacts/:id/read", adminAuth, toggleContactReadState);
contactRouter.delete("/admin/contacts/:id", adminAuth, deleteContact);
