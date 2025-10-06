import { z } from "zod";

export const FolderSchema = z.object({
  id: z.number().int(),
  owner_user_id: z.number().int(),
  name: z.string(),
  parent_id: z.number().int().nullable(), // root = null
  created_at: z.iso.datetime(),
  updated_at: z.iso.datetime(),
});

export const FolderInsertSchema = z.object({
  owner_user_id: z.number().int(),
  name: z.string(),
  parent_id: z.number().int().nullable().optional(),
});

export type Folder = z.infer<typeof FolderSchema>;
export type NewFolder = z.infer<typeof FolderInsertSchema>;
