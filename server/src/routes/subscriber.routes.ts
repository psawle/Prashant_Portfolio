import { Router } from "express";
import { createSubscriber } from "../controllers/subscriber.controller";

export const subscriberRouter = Router();

subscriberRouter.post("/subscribe", createSubscriber);
