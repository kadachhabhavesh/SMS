import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(2),
  phone: z.string().length(10),
  email: z.string().email(),
  password: z.string().min(6),
  role: z.enum(["SUPER_ADMIN", "USER"]).optional(),
  societyId: z.string().optional()
});
export type RegisterDto = z.infer<typeof registerSchema>;


export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6)
});
export type LoginDto = z.infer<typeof loginSchema>;


export const sendOtpMailSchema = z.object({
  email: z.string().email()
});
export type SendOtpMailDto = z.infer<typeof sendOtpMailSchema>;


export const verifyOtpSchema = z.object({
  email: z.string().email(),
  otp: z.string(),
});

export type verifyOtpDto = z.infer<typeof verifyOtpSchema>;

export const resetPasswordSchema = z.object({
  newPassword: z.string().min(8).max(50),
  resetToken: z.string()
});
export type resetPasswordSchemaDto = z.infer<typeof resetPasswordSchema>;