import { NextFunction, Request, Response } from "express";
import { sendError } from "@utils/response";

export const errorMiddleware = (
  err: any,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  console.error(err);

  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal Server Error";

  return sendError(res, statusCode, message, err.errors || undefined);
};
