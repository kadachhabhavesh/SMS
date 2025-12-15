import { registerSchema, loginSchema, sendOtpMailSchema, verifyOtpSchema, resetPasswordSchema } from "./auth.dto";

export const AuthValidator = {
  register: registerSchema,
  login: loginSchema,
  sendOtpMail: sendOtpMailSchema,
  verifyOtp: verifyOtpSchema,
  resetPassword: resetPasswordSchema
};
