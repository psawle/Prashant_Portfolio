import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import { env } from "./config/env";
import { errorHandler } from "./middleware/errorHandler";
import { contactRouter } from "./routes/contact.routes";
import { subscriberRouter } from "./routes/subscriber.routes";

export const app = express();

app.use(
  cors({
    origin: env.CORS_ORIGIN,
  })
);
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "portfolio-api" });
});

app.use("/api", contactRouter);
app.use("/api", subscriberRouter);

app.use(errorHandler);
