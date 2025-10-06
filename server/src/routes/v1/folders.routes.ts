import { Router } from "express";
import * as FoldersController from "../../controllers/folders.controller.js";

const router: Router = Router();

// folders endpoints
router.get("/", FoldersController.listFolders);
router.post("/", FoldersController.createFolder);
router.get("/:id", FoldersController.getFolder);
router.patch("/:id", FoldersController.updateFolder);
router.delete("/:id", FoldersController.deleteFolder);
router.get("/:id/children", FoldersController.listChildren);
router.get("/:id/questions", FoldersController.listQuestionsInFolder);

export default router;
