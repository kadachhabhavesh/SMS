import { NextFunction, Request, Response } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import { env } from "@config/env";
import { sendError } from "@utils/response";
import { UserModel } from "@modules/user/user.model";

export const authMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith("Bearer ")) {
    return sendError(res, 401, "Unauthorized");
  }

  const token = authHeader.split(" ")[1];

  try {
    const payload = jwt.verify(token, env.JWT_SECRET) as JwtPayload;

    if (!payload?.userId) {
      return sendError(res, 401, "Invalid token payload");
    }

    const user = await UserModel.findById(payload.userId).lean();

    if (!user) {
      return sendError(res, 401, "User not found");
    }

    (req as any).user = user;
    return next();
  } catch (err) {
    return sendError(res, 401, "Invalid or expired token");
  }
};
