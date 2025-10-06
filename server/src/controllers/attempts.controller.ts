import type { Request, Response } from "express";
import * as AttemptsService from "../services/attempts.service.js";

export async function listAttempts(req: Request, res: Response) {
  // Optional filters: questionId, after, before
  res.json({ message: "listAttempts placeholder" });
}

export async function createAttempt(req: Request, res: Response) {
  // userId should come from auth middleware later
  res.status(201).json({ message: "createAttempt placeholder" });
}
