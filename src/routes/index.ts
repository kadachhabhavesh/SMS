import { Router } from "express";
import authRoutes from "@modules/auth/auth.routes";
import societyRoutes from "@modules/society/society.routes";
import userRoutes from "@modules/user/user.routes";
import { authMiddleware } from "@middleware/auth.middleware";

const router = Router();

router.use("/auth", authRoutes);
router.use("/societies", authMiddleware, societyRoutes);
router.use("/users", authMiddleware, userRoutes);

export default router;
