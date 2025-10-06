import { Router } from "express";
import * as QuestionsController from "../../controllers/questions.controller.js";

const router: Router = Router();

// /api/v1/questions
router.get("/", QuestionsController.listQuestions);
router.post("/", QuestionsController.createQuestion);
router.get("/:id", QuestionsController.getQuestion);
router.patch("/:id", QuestionsController.updateQuestion);
router.delete("/:id", QuestionsController.deleteQuestion);

export default router;
