import { Router } from "express";
import { AuthController } from "./auth.controller";
import { validate } from "@middleware/validate.middleware";
import { AuthValidator } from "./auth.validator";
import { authMiddleware } from "@middleware/auth.middleware";

const router = Router();

router.post("/register", validate(AuthValidator.register), AuthController.register);
router.post("/login", validate(AuthValidator.login), AuthController.login);

router.post("/send-email-otp", validate(AuthValidator.sendOtpMail), AuthController.sendEmailOtp);
router.post("/verify-email-otp", validate(AuthValidator.verifyOtp),AuthController.verifyEmailOtp);

router.post("/forgot-password", validate(AuthValidator.sendOtpMail), AuthController.forgotPasswordOtp);
router.post("/forgot-password/verify-otp", validate(AuthValidator.verifyOtp),AuthController.verifyForgotPasswordOtp);
router.post("/forgot-password/reset", validate(AuthValidator.resetPassword), AuthController.resetForgotPassword);

router.get("/me", authMiddleware, AuthController.me);

export default router;
