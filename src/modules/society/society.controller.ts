import { Request, Response, NextFunction } from "express";
import { SocietyService } from "./society.service";
import { sendSuccess } from "@utils/response";
import { Types } from "mongoose";
import { AppError } from "@utils/AppError";

export class SocietyController {
  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await SocietyService.createSociety(req.body);
      return sendSuccess(res, data, "Society created");
    } catch (err) {
      next(err);
    }
  }

  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await SocietyService.getAllSocieties();
      return sendSuccess(res, data);
    } catch (err) {
      next(err);
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await SocietyService.getSocietyById(req.params.societyId);
      return sendSuccess(res, data);
    } catch (err) {
      next(err);
    }
  }

  static async updateMaintenance(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const data = await SocietyService.updateMaintenanceConfig(
        req.params.societyId,
        req.body
      );
      return sendSuccess(res, data, "Maintenance config updated");
    } catch (err) {
      next(err);
    }
  }

  static async updateModules(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await SocietyService.updateModules(
        req.params.societyId,
        req.body
      );
      return sendSuccess(res, data, "Modules enabled");
    } catch (err) {
      next(err);
    }
  }

  static async assignPrimaryAdmin(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const data = await SocietyService.updatePrimaryAdmin(
        req.params.societyId,
        req.body.userId
      );
      return sendSuccess(res, data, "Primary admin assigned");
    } catch (err) {
      next(err);
    }
  }

  static async createWings(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await SocietyService.createWings(
        req.params.societyId,
        req.body
      );
      sendSuccess(res, data);
    } catch (e) {
      next(e);
    }
  }

  static async uploadWingsCSV(req: Request, res: Response, next: NextFunction) {
    try {
      if (!Types.ObjectId.isValid(req.params.societyId)) {
        return next(new AppError("Invalid societyId", 400));
      }

      if (!req.file) {
        return next(new AppError("CSV file is required", 400));
      }

      const data = await SocietyService.uploadWingsCSV(
        req.params.societyId,
        req.file!.path
      );
      sendSuccess(res, data);
    } catch (e) {
      next(e);
    }
  }

  static async uploadFlatsCSV(req: Request, res: Response, next: NextFunction) {
    try {
      if (!Types.ObjectId.isValid(req.params.societyId)) {
        return next(new AppError("Invalid societyId", 400));
      }

      if (!req.file) {
        return next(new AppError("CSV file is required", 400));
      }

      const data = await SocietyService.uploadFlatsCSV(
        req.params.societyId,
        req.file!.path
      );
      sendSuccess(res, data);
    } catch (e) {
      next(e);
    }
  }

  static async createFlat(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await SocietyService.createFlat(
        req.params.societyId,
        req.body
      );
      sendSuccess(res, data);
    } catch (e) {
      next(e);
    }
  }

  static async updateWing(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await SocietyService.updateWing(
        req.params.societyId,
        req.params.wingId,
        req.body
      );
      sendSuccess(res, data);
    } catch (e) {
      next(e);
    }
  }

  static async updateFlat(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await SocietyService.updateFlat(
        req.params.societyId,
        req.params.flatId,
        req.body
      );
      sendSuccess(res, data);
    } catch (e) {
      next(e);
    }
  }

  static async addOwners(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await SocietyService.addOwners(
        req.params.societyId,
        req.params.flatId,
        req.body
      );
      sendSuccess(res, data);
    } catch (e) {
      next(e);
    }
  }

  static async addTenant(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await SocietyService.addTenant(
        req.params.societyId,
        req.params.flatId,
        req.body
      );
      sendSuccess(res, data);
    } catch (e) {
      next(e);
    }
  }
}
