import { Router } from "express";
import { UserController } from "./user.controller";
import { validate } from "@middleware/validate.middleware";
import { UserValidator } from "./user.validator";
import { authMiddleware } from "@middleware/auth.middleware";
import { checkRole } from "@middleware/role.middleware";

const router = Router();

// Logged-in user info
router.get("/me", authMiddleware, UserController.getProfile);

// Update profile
router.put(
  "/me",
  authMiddleware,
  validate(UserValidator.updateProfile),
  UserController.updateProfile
);

// Admin adds society to user
router.put(
  "/:userId/add-society",
  authMiddleware,
  checkRole({ societyRoles: ["SOCIETY_ADMIN"] }),
  validate(UserValidator.addSociety),
  UserController.addSociety
);

// Assign flat to user inside a society
router.put(
  "/:userId/assign-flat",
  authMiddleware,
  checkRole({ societyRoles: ["SOCIETY_ADMIN"] }),
  validate(UserValidator.assignFlat),
  UserController.assignFlat
);

// Get residents of a society
router.get(
  "/society/:societyId/residents",
  authMiddleware,
  checkRole({ societyRoles: ["SOCIETY_ADMIN"] }),
  UserController.getSocietyMembers
);

export default router;
