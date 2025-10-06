import type { Request, Response } from "express";
import * as ChoicesService from "../services/choices.service.js";

export async function listChoices(req: Request, res: Response) {
  // Optional: req.query.questionId
  res.json({ message: "listChoices placeholder" });
}

export async function createChoice(req: Request, res: Response) {
  res.status(201).json({ message: "createChoice placeholder" });
}

export async function updateChoice(req: Request, res: Response) {
  res.json({ message: "updateChoice placeholder" });
}

export async function deleteChoice(req: Request, res: Response) {
  res.status(204).send();
}
