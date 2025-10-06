import { Router } from "express";
import * as AttemptsController from "../../controllers/attempts.controller.js";

const router: Router = Router();

// /api/v1/attempts
// Optional queries: ?questionId= & ?after= & ?before=
router.get("/", AttemptsController.listAttempts);
router.post("/", AttemptsController.createAttempt);

export default router;
