import { Request, Response, NextFunction } from "express";
import { AuthService } from "./auth.service";
import { sendSuccess } from "@utils/response";
import { OTPFor } from "@constants/common";
import { logger } from "@config/logger";

export class AuthController {
  static async register(req: Request, res: Response, next: NextFunction) {
    try {
      const { name, phone, email, password, role } = req.body;
      const data = await AuthService.register(
        name,
        phone,
        email,
        password,
        role
      );
      return sendSuccess(res, data, "User registered");
    } catch (err) {
      logger.error(err);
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
      await AuthService.sendEmailOtp(email, OTPFor.EMAIL_VERIFICATION);
      return sendSuccess(res, {}, "If the email exists, an OTP has been sent.");
    } catch (err) {
      next(err);
    }
  }

  static async verifyEmailOtp(req: Request, res: Response, next: NextFunction) {
    try {
      const { email, otp } = req.body;
      const data = await AuthService.verifyEmailOtp(
        email,
        otp,
        OTPFor.EMAIL_VERIFICATION
      );
      return sendSuccess(res, data, "Email verified successfully");
    } catch (err) {
      next(err);
    }
  }

  static async forgotPasswordOtp(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const { email } = req.body;
      await AuthService.sendEmailOtp(email, OTPFor.FORGOT_PASSWORD);
      return sendSuccess(res, {}, "If the email exists, an OTP has been sent.");
    } catch (err) {
      next(err);
    }
  }

  static async verifyForgotPasswordOtp(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const { email, otp } = req.body;
      const data = await AuthService.verifyEmailOtp(
        email,
        otp,
        OTPFor.FORGOT_PASSWORD
      );
      return sendSuccess(res, data, "OTP verified");
    } catch (err) {
      next(err);
    }
  }

  static async resetForgotPassword(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const { resetToken, newPassword } = req.body;
      const data = await AuthService.forgotPasswordReset(
        resetToken,
        newPassword
      );
      return sendSuccess(res, data, "Password changed successfully");
    } catch (err) {
      next(err);
    }
  }

  static async me(req: Request, res: Response) {
    return sendSuccess(res, req.user);
  }
}
