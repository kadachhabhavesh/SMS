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
