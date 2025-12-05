import { Response } from "express";

export interface ApiResponse<T = unknown> {
  success: boolean;
  message?: string;
  data?: T;
  errors?: unknown;
}

export const sendSuccess = <T>(res: Response, data: T, message = "success") => {
  const payload: ApiResponse<T> = {
    success: true,
    message,
    data
  };
  return res.status(200).json(payload);
};

export const sendError = (
  res: Response,
  statusCode: number,
  message: string,
  errors?: unknown
) => {
  const payload: ApiResponse = {
    success: false,
    message,
    errors
  };
  return res.status(statusCode).json(payload);
};
