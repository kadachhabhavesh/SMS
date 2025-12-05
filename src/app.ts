import express, { Application } from "express";
import cors from "cors";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import routes from "./routes";
import { errorMiddleware } from "./middleware/error.middleware";

export const createApp = (): Application => {
  const app = express();

  app.use(cors({ origin: true, credentials: true }));
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use(cookieParser());
  app.use(morgan("dev"));

  // --- API routes --- 
  app.use("/api", routes);

  // --- Health check --- 
  app.get("/health", (_req, res) => {
    res.json({ status: "ok" });
  });

  // --- Global error handler --- 
  app.use(errorMiddleware);

  return app;
};
