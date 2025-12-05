import { Request, Response, NextFunction } from "express";
import { AuthService } from "./auth.service";
import { sendSuccess } from "@utils/response";

export class AuthController {
  static async register(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await AuthService.register(req.body);
      return sendSuccess(res, result, "User registered successfully");
    } catch (err) {
      next(err);
    }
  }

  static async login(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await AuthService.login(req.body);
      return sendSuccess(res, result, "Login successful");
    } catch (err) {
      next(err);
    }
  }

  static async me(req: Request, res: Response, next: NextFunction) {
    try {
      if (!req.user) {
        const error: any = new Error("Unauthorized");
        error.statusCode = 401;
        throw error;
      }
      // In real code, fetch user from DB if needed
      return sendSuccess(res, { user: req.user }, "Current user");
    } catch (err) {
      next(err);
    }
  }
}
