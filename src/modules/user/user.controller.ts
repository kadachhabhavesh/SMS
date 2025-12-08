import { Request, Response, NextFunction } from "express";
import { UserService } from "./user.service";
import { sendSuccess } from "@utils/response";

export class UserController {
  
  static async getProfile(req: Request, res: Response, next: NextFunction) {
    try {
      const profile = await UserService.getProfile(req.user!.userId);
      return sendSuccess(res, profile);
    } catch (err) {
      next(err);
    }
  }

  static async updateProfile(req: Request, res: Response, next: NextFunction) {
    try {
      const updated = await UserService.updateProfile(req.user!.userId, req.body);
      return sendSuccess(res, updated);
    } catch (err) {
      next(err);
    }
  }

  static async addSociety(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = req.params.userId;
      const updated = await UserService.addSociety(userId, req.body);
      return sendSuccess(res, updated, "Society added to user");
    } catch (err) {
      next(err);
    }
  }

  static async assignFlat(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = req.params.userId;
      const updated = await UserService.assignFlat(userId, req.body);
      return sendSuccess(res, updated, "Flat assigned to user");
    } catch (err) {
      next(err);
    }
  }

  static async getSocietyMembers(req: Request, res: Response, next: NextFunction) {
    try {
      const societyId = req.params.societyId;
      const members = await UserService.getSocietyMembers(societyId);
      return sendSuccess(res, members);
    } catch (err) {
      next(err);
    }
  }
}
