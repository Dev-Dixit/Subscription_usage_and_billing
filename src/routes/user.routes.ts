import { Router } from "express";
import {
  getCurrentUsage,
  getBillingSummary,
} from "../controllers/user.controller.js";

const router = Router();

router.get("/:id/current-usage", getCurrentUsage);
router.get("/:id/billing-summary", getBillingSummary);

export default router;