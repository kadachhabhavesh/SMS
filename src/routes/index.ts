import { Router } from "express";
import authRoutes from "@modules/auth/auth.routes";
// later: import societyRoutes from "@modules/society/society.routes"; etc.

const router = Router();

router.use("/auth", authRoutes);
// router.use("/societies", societyRoutes);
// router.use("/payments", paymentRoutes);
// ...

export default router;
