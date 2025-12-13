import { Request, Response, NextFunction } from "express";
import { AuthService } from "./auth.service";
import { sendSuccess } from "@utils/response";

export class AuthController {
  static async register(req: Request, res: Response, next: NextFunction) {
    try {
      const { name, phone, email, password, role } = req.body;
      const data = await AuthService.register(name, phone, email, password, role);
      return sendSuccess(res, data, "User registered");
    } catch (err) {
      console.log(err);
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

  static async sendEmailOtp(req: Request, res: Response, next: NextFunction) {
    try {
      const { email } = req.body;
      await AuthService.sendEmailOtp(email);
      return sendSuccess(res, {}, "If the email exists, an OTP has been sent.");
    } catch (err) {
      next(err);
    }
  }

  static async verifyEmailOtp(req: Request, res: Response, next: NextFunction) {
    try {
      const { email, otp } = req.body;
      const data = await AuthService.verifyEmailOtp(email, otp);
      return sendSuccess(res, data, "Email verified successfully");
    } catch (err) {
      next(err);
    }
  }

  static async me(req: Request, res: Response) {
    return sendSuccess(res, req.user);
  }
}
