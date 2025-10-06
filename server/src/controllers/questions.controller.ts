import type { Request, Response } from "express";
import * as QuestionsService from "../services/questions.service.js";

export async function listQuestions(req: Request, res: Response) {
  // TODO: pagination, folder filter (?folderId=)
  res.json({ message: "listQuestions placeholder" });
}

export async function createQuestion(req: Request, res: Response) {
  // TODO: validate body, call service
  res.status(201).json({ message: "createQuestion placeholder" });
}

export async function getQuestion(req: Request, res: Response) {
  // const { id } = req.params;
  res.json({ message: "getQuestion placeholder" });
}

export async function updateQuestion(req: Request, res: Response) {
  res.json({ message: "updateQuestion placeholder" });
}

export async function deleteQuestion(req: Request, res: Response) {
  res.status(204).send();
}
