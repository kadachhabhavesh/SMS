import { z } from "zod";

export const addSocietyDto = z.object({
  societyId: z.string(),
  role: z.enum(["SOCIETY_ADMIN", "RESIDENT"]),
});

export const assignFlatDto = z.object({
  societyId: z.string(),
  flatId: z.string(),
});

export const updateProfileDto = z.object({
  name: z.string().optional(),
  email: z.string().email().optional(),
});

export const UserValidator = {
  addSociety: addSocietyDto,
  assignFlat: assignFlatDto,
  updateProfile: updateProfileDto,
};
