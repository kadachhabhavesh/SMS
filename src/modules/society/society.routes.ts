import { Router } from "express";
import { SocietyController } from "./society.controller";
import { validate } from "@middleware/validate.middleware";
import { checkRole } from "@middleware/role.middleware";
import { SocietyValidator } from "./society.validator";

const router = Router();

// SUPER_ADMIN ONLY
router.post(
  "/",
  checkRole({ globalRoles: ["SUPER_ADMIN"] }),
  validate(SocietyValidator.createSociety),
  SocietyController.create
);

// Anyone (SUPER_ADMIN or Society Admin)
router.get("/", checkRole({ globalRoles: ["SUPER_ADMIN"] }), SocietyController.getAll);

router.get("/:id", SocietyController.getById);

// Update configs
router.put(
  "/:id/maintenance",
  checkRole({ globalRoles: ["SUPER_ADMIN"] }),
  validate(SocietyValidator.updateMaintenanceConfig),
  SocietyController.updateMaintenance
);

router.put(
  "/:id/modules",
  checkRole({ globalRoles: ["SUPER_ADMIN"] }),
  validate(SocietyValidator.updateModules),
  SocietyController.updateModules
);

router.put(
  "/:id/primary-admin",
  checkRole({ globalRoles: ["SUPER_ADMIN"] }),
  SocietyController.assignPrimaryAdmin
);

export default router;
