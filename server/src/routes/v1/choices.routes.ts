import { Router } from "express";
import * as ChoicesController from "../../controllers/choices.controller.js";

const router: Router = Router();

// /api/v1/choices
// Optional query: ?questionId=123 for scoping to one question
router.get("/", ChoicesController.listChoices);
router.post("/", ChoicesController.createChoice);
router.patch("/:id", ChoicesController.updateChoice);
router.delete("/:id", ChoicesController.deleteChoice);

export default router;
