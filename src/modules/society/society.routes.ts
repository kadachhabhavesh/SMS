import { Router } from "express";
import { SocietyController } from "./society.controller";
import { validate } from "@middleware/validate.middleware";
import { checkRole } from "@middleware/role.middleware";
import { SocietyValidator } from "./society.validator";
import multer from "multer"

const router = Router();
const upload = multer({ dest: "uploads/" });

router.post(
  "/",
  checkRole({ allowGlobal: ["SUPER_ADMIN"] }),
  validate(SocietyValidator.createSociety),
  SocietyController.create
);

router.get("/", checkRole({ allowGlobal: ["SUPER_ADMIN"] }), SocietyController.getAll);

router.get("/:societyId", SocietyController.getById);

router.put(
  "/:societyId/modules",
  checkRole({ allowGlobal: ["SUPER_ADMIN"] }),
  validate(SocietyValidator.updateModules),
  SocietyController.updateModules
);

router.put(
  "/:societyId/maintenance",
  checkRole({ allowGlobal: ["SUPER_ADMIN"] }),
  validate(SocietyValidator.updateMaintenanceConfig),
  SocietyController.updateMaintenance
);

router.put(
  "/:societyId/primary-admin",
  checkRole({ allowGlobal: ["SUPER_ADMIN"] }),
  validate(SocietyValidator.updatePrimaryAdmin),
  SocietyController.assignPrimaryAdmin
);

router.post(
  "/:societyId/wings",
  checkRole({ allowGlobal: ["SUPER_ADMIN"], allowSociety:["SOCIETY_ADMIN"] }),
  validate(SocietyValidator.createWings),
  SocietyController.createWings
);

router.post(
  "/:societyId/wings/csv",
  checkRole({ allowGlobal: ["SUPER_ADMIN"], allowSociety:["SOCIETY_ADMIN"] }),
  upload.single("file"),
  SocietyController.uploadWingsCSV
);

router.post(
  "/:societyId/flats",
  checkRole({ allowGlobal: ["SUPER_ADMIN"], allowSociety:["SOCIETY_ADMIN"] }),
  validate(SocietyValidator.createFlat),
  SocietyController.createFlat
);

router.post(
  "/:societyId/flats/csv",
  checkRole({ allowGlobal: ["SUPER_ADMIN"], allowSociety:["SOCIETY_ADMIN"] }),
  upload.single("file"),
  SocietyController.uploadFlatsCSV
);

router.put(
  "/:societyId/wings/:wingId",
  checkRole({ allowGlobal: ["SUPER_ADMIN"], allowSociety:["SOCIETY_ADMIN"] }),
  validate(SocietyValidator.updateWing),
  SocietyController.updateWing
);

router.put(
  "/:societyId/flats/:flatId",
  checkRole({ allowGlobal: ["SUPER_ADMIN"], allowSociety:["SOCIETY_ADMIN"] }),
  validate(SocietyValidator.updateFlat),
  SocietyController.updateFlat
);

router.post(
  "/:societyId/flats/:flatId/owners",
  checkRole({ allowGlobal: ["SUPER_ADMIN"], allowSociety:["SOCIETY_ADMIN"] }),
  validate(SocietyValidator.addOwners),
  SocietyController.addOwners
);

router.post(
  "/:societyId/flats/:flatId/tenants",
  checkRole({ allowGlobal: ["SUPER_ADMIN"], allowSociety:["SOCIETY_ADMIN"] }),
  validate(SocietyValidator.addTenant),
  SocietyController.addTenant
);



export default router;
