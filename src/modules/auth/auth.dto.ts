import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  role: z.enum(["SUPER_ADMIN", "SOCIETY_ADMIN", "RESIDENT"]).optional(),
  societyId: z.string().optional()
});

export type RegisterDto = z.infer<typeof registerSchema>;

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6)
});

export type LoginDto = z.infer<typeof loginSchema>;
