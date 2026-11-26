import { Router } from "express";
import { authenticateToken } from "../middleware/auth.middleware.js";
import { getDashboardStats } from "../controllers/dashboard.controller.js";

const router = Router();

router.get("/stats", authenticateToken, getDashboardStats);

export default router;