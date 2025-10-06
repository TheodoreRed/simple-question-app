import { Router } from "express";
import * as StatsController from "../../controllers/stats.controller.js";

const router: Router = Router();

// /api/v1/stats
router.get("/overview", StatsController.getOverview);
router.get("/questions/:id", StatsController.getQuestionStats);

export default router;
