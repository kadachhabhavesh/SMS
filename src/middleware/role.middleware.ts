import { Request, Response, NextFunction } from "express";
import { sendError } from "@utils/response";

interface RoleOptions {
  globalRoles?: string[];
  societyRoles?: string[];
}

export const checkRole = (options: RoleOptions) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = req.user; 
    const societyRole = (req as any).societyRole;

    if (!user) {
      return sendError(res, 401, "Unauthorized");
    }

    // Global admin check
    if (["SUPER_ADMIN"]?.includes(user.globalRole)) {
      return next();
    }

    // Society role check
    if (options.societyRoles?.includes(societyRole)) {
      return next();
    }

    return sendError(res, 403, "Access denied");
  };
};
