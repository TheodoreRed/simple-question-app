import type { Request, Response } from "express";
import * as FoldersService from "../services/folders.service.js";
import { logger } from "../../src/lib/logger/logger.js";

export async function listFolders(req: Request, res: Response) {
  try {
    const { userId, parentId } = req.query;
    const folders = await FoldersService.list({
      userId: Number(userId),
      parentId: parentId ? Number(parentId) : null,
    });
    logger.info(`Listed folders for user ${userId} with parent ${parentId}`);
    logger.debug(`Folders: ${JSON.stringify(folders, null, 4)}`);
    res.json(folders);
  } catch (err: any) {
    console.error(err);
    res.status(400).json({ error: err.message });
  }
}

export async function createFolder(req: Request, res: Response) {
  logger.info("Received request to create folder");
  try {
    const { userId, name, parentId } = req.body;
    const folder = await FoldersService.create({ userId, name, parentId });
    res.status(201).json(folder);
  } catch (err: any) {
    console.error(err);
    res.status(400).json({ error: err.message });
  }
}

export async function getFolder(req: Request, res: Response) {
  res.json({ message: "getFolder placeholder" });
}

export async function updateFolder(req: Request, res: Response) {
  res.json({ message: "updateFolder placeholder" });
}

export async function deleteFolder(req: Request, res: Response) {
  res.json({ message: "deleteFolder placeholder" });
}

export async function listChildren(req: Request, res: Response) {
  res.json({ message: "listChildren placeholder" });
}

export async function listQuestionsInFolder(req: Request, res: Response) {
  res.json({ message: "listQuestionsInFolder placeholder" });
}
