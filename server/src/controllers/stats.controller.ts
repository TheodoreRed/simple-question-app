import type { Request, Response } from "express";
import * as StatsService from "../services/stats.service.js";

export async function getOverview(req: Request, res: Response) {
  // aggregate for current user
  res.json({ message: "getOverview placeholder" });
}

export async function getQuestionStats(req: Request, res: Response) {
  // const { id } = req.params;
  res.json({ message: "getQuestionStats placeholder" });
}
