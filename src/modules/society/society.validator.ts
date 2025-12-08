import { z } from "zod";

export const createSocietyDto = z.object({
  name: z.string(),
  code: z.string(),
  address: z
    .object({
      line1: z.string(),
      line2: z.string().optional(),
      city: z.string(),
      state: z.string(),
      pincode: z.string(),
      country: z.string()
    }),
  modules: z.array(z.string()).optional()
});

export const updateMaintenanceConfigDto = z.object({
  billingCycle: z.enum(["MONTHLY", "QUARTERLY", "YEARLY"]),
  billingDayOfMonth: z.number(),
  lateFeeType: z.enum(["NONE", "FIXED", "PERCENTAGE"]),
  lateFeeValue: z.number()
});

export const updateModulesDto = z.object({
  modules: z.array(z.string())
});

export const SocietyValidator = {
  createSociety: createSocietyDto,
  updateMaintenanceConfig: updateMaintenanceConfigDto,
  updateModules: updateModulesDto
};
