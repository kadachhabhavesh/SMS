import { Request, Response, NextFunction } from "express";
import { SocietyService } from "./society.service";
import { sendSuccess } from "@utils/response";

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
      const data = await SocietyService.getSocietyById(req.params.id);
      return sendSuccess(res, data);
    } catch (err) {
      next(err);
    }
  }

  static async updateMaintenance(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await SocietyService.updateMaintenanceConfig(
        req.params.id,
        req.body
      );
      return sendSuccess(res, data, "Maintenance config updated");
    } catch (err) {
      next(err);
    }
  }

  static async updateModules(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await SocietyService.updateModules(req.params.id, req.body);
      return sendSuccess(res, data, "Modules updated");
    } catch (err) {
      next(err);
    }
  }

  static async assignPrimaryAdmin(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await SocietyService.updatePrimaryAdmin(
        req.params.id,
        req.body.userId
      );
      return sendSuccess(res, data, "Primary admin assigned");
    } catch (err) {
      next(err);
    }
  }
}
