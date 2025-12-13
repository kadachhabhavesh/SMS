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

router.get("/me", authMiddleware, AuthController.me);

export default router;
