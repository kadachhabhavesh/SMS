import { Request, Response, NextFunction } from "express";
import { AuthService } from "./auth.service";
import { sendSuccess } from "@utils/response";

export class AuthController {
  static async register(req: Request, res: Response, next: NextFunction) {
    try {
      const { name, phone, email, password } = req.body;
      const data = await AuthService.register(name, phone, email, password);
      return sendSuccess(res, data, "User registered");
    } catch (err) {
      next(err);
    }
  }

  static async login(req: Request, res: Response, next: NextFunction) {
    try {
      const { email, password } = req.body;
      const data = await AuthService.login(email, password);
      return sendSuccess(res, data, "Login successful");
    } catch (err) {
      next(err);
    }
  }

  static async me(req: Request, res: Response) {
    return sendSuccess(res, req.user);
  }
}
