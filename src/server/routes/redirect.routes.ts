import { Router } from "express";
import { RedirectController } from "../controllers/redirect.controller.ts";

const router = Router();

// Root route redirects immediately to the external app
router.get("/", RedirectController.redirect);

// Health check and service metadata API
router.get("/api/status", RedirectController.getStatus);

export default router;
