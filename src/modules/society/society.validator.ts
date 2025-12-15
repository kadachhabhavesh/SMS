import { boolean, number, z } from "zod";

export const createSocietyDto = z.object({
  name: z.string(),
  code: z.string(),
  address: z.object({
    line1: z.string(),
    line2: z.string().optional(),
    city: z.string(),
    state: z.string(),
    pincode: z.string(),
    country: z.string(),
  }),
  status: z.enum(["TRIAL", "SUBSCRIPTION"]).optional(),
  logoUrl: z.string().url().optional(),
  modules: z.array(z.string()).optional(),
});

export const updateMaintenanceConfigDto = z.object({
  billingCycle: z.enum(["MONTHLY", "QUARTERLY", "YEARLY"]),
  billingDayOfMonth: z.number(),
  lateFeeType: z.enum(["NONE", "FIXED", "PERCENTAGE"]),
  lateFeeValue: z.number(),
});

export const updateModulesDto = z.object({
  modules: z.array(z.string()),
});

export const updatePrimaryAdminDto = z.object({
  userId: z.string(),
});

export const createWingsDto = z.object({
  wings: z.array(z.object({
    name: z.string().min(1),
    floors: number(),
    flats: number(),
    isActive: boolean().optional()
  })),
});

export const createFlatDto = z.object({
  wingId: z.string().length(24),
  flatNumber: z.string().min(1),
  floor: z.number().int().nonnegative(),
  type: z.string().optional(),
  areaSqFt: z.number().optional(),
  maintenanceAmount: z.number().optional()
});

export const SocietyValidator = {
  createSociety: createSocietyDto,
  updateMaintenanceConfig: updateMaintenanceConfigDto,
  updateModules: updateModulesDto,
  updatePrimaryAdmin: updatePrimaryAdminDto,
  createWings: createWingsDto,
  createFlat: createFlatDto
};
