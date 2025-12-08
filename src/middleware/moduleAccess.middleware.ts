import { Request, Response, NextFunction } from "express";
import { sendError } from "@utils/response";
import { SocietyModel } from "@modules/society/society.model";

export const checkModuleAccess = (moduleName: string) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const societyId = (req as any).societyId;

      if (!societyId) {
        return sendError(res, 400, "Missing x-society-id header");
      }

      const society = await SocietyModel.findById(societyId).lean();

      if (!society) {
        return sendError(res, 404, "Society not found");
      }

      const enabledModules = society.modules || [];

      const isEnabled = enabledModules.includes(moduleName);

      if (!isEnabled) {
        return sendError(
          res,
          403,
          `Module '${moduleName}' is disabled for this society`
        );
      }

      return next();
    } catch (err) {
      return sendError(res, 500, "Failed to verify module access", err);
    }
  };
};
