import { Request, Response, NextFunction } from "express";
import { sendError } from "@utils/response";
import { GLOBAL_ROLES, SOCIETY_ROLES } from "@constants/roles";

interface RoleOptions {
  allowGlobal?: (keyof typeof GLOBAL_ROLES)[];
  allowSociety?: (keyof typeof SOCIETY_ROLES)[];
}

export const checkRole = (options: RoleOptions) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = (req as any).user;
    const societyRole = (req as any).societyId || req.headers["x-society-id"];

    if (!user) {
      return sendError(res, 401, "Unauthorized");
    }

    if (options.allowGlobal && options.allowGlobal.includes(user.role)) {
      return next();
    }

    if (
      user.role === GLOBAL_ROLES.USER &&
      options.allowSociety &&
      societyRole &&
      options.allowSociety.includes(societyRole)
    ) {
      return next();
    }

    return sendError(res, 403, "Access denied");
  };
};
