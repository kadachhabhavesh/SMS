import { registerSchema, loginSchema, sendOtpMailSchema, verifyOtpSchema } from "./auth.dto";

export const AuthValidator = {
  register: registerSchema,
  login: loginSchema,
  sendOtpMail: sendOtpMailSchema,
  verifyOtp: verifyOtpSchema
};
