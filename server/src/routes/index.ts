import { Router } from "express";
import foldersRoutes from "./v1/folders.routes.js";
import questionsRoutes from "./v1/questions.routes.js";
import choicesRoutes from "./v1/choices.routes.js";
import attemptsRoutes from "./v1/attempts.routes.js";
import statsRoutes from "./v1/stats.routes.js";

const router: Router = Router();

router.use("/folders", foldersRoutes);
router.use("/questions", questionsRoutes);
router.use("/choices", choicesRoutes);
router.use("/attempts", attemptsRoutes);
router.use("/stats", statsRoutes);

export default router;
