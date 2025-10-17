import express from "express";
import authRoutes from "./auth.js";
import adminRoutes from "./admin.js";
import eventRoutes from "./events.js";

const router = express.Router();

router.use("/auth", authRoutes);
router.use("/admin", adminRoutes);
router.use("/events", eventRoutes);

export default router;
