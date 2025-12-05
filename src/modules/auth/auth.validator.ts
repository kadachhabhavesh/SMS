import { registerSchema, loginSchema } from "./auth.dto";

export const AuthValidator = {
  register: registerSchema,
  login: loginSchema
};
