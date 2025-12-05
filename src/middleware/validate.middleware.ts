import { NextFunction, Request, Response } from "express";
import { ZodSchema } from "zod";
import { sendError } from "@utils/response";

type ValidationTarget = "body" | "query" | "params";

export const validate =
  (schema: ZodSchema, target: ValidationTarget = "body") =>
  (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = schema.parse(req[target]);
      (req as any)[target] = result; // parsed + typed
      return next();
    } catch (err: any) {
      return sendError(res, 400, "Validation error", err.errors || err);
    }
  };
