import { Request, Response, NextFunction } from "express";
import { sendError } from "@utils/response";
import { SocietyModel } from "@modules/society/society.model";

export const checkModuleAccess = (moduleName: string) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const societyId =
        (req as any).societyId ||
        req.headers["x-society-id"];

      if (!societyId) {
        return sendError(res, 400, "Missing x-society-id header");
      }

      (req as any).societyId = societyId;

      const society = await SocietyModel.findById(societyId).lean();

      if (!society) {
        return sendError(res, 404, "Society not found");
      }

      if (society.isActive && society.status === "SUSPENDED") {
        return sendError(res, 403, "Society is not active");
      }

      if (!society.modules?.includes(moduleName)) {
        return sendError(
          res,
          403,
          `Module '${moduleName}' is disabled for this society`
        );
      }

      return next();
    } catch (err) {
      return sendError(res, 500, "Failed to verify module access");
    }
  };
};
