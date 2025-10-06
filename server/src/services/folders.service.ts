import { FolderInsertSchema } from "@app/shared/folders";
import { supabase } from "../lib/supabase/supabase.js";
import { logger } from "src/lib/logger/logger.js";

/**
 * List folders for a user, optionally filtered by parentId (or null for root).
 */
/**
 * List folders for a user.
 * If parentId is provided, filter by it.
 * If omitted, return ALL folders for the user.
 */
export async function list({
  userId,
  parentId,
}: {
  userId: number;
  parentId?: number | null;
}) {
  let query = supabase
    .from("folders")
    .select("*")
    .eq("owner_user_id", userId)
    .order("name", { ascending: true });

  const { data, error } = await query;
  if (error) throw error;
  return data ?? [];
}

/**
 * Create a new folder for a user.
 */
export async function create({
  userId,
  name,
  parentId = null,
}: {
  userId: number;
  name: string;
  parentId?: number | null;
}) {
  logger.info(
    `Creating folder: ${name} for user ${userId} with parent ${parentId}`
  );
  const parsed = FolderInsertSchema.parse({
    owner_user_id: userId,
    name,
    parent_id: parentId,
  });

  const { data, error } = await supabase
    .from("folders")
    .insert(parsed)
    .select("*")
    .single();

  logger.info(`Creating folder: ${name} for user ${userId}`);

  if (error) {
    logger.error(`Failed to create folder: ${error.message}`);
    throw error;
  }
  return data;
}

/**
 * Get a folder by ID for a user.
 */
export async function get({
  userId,
  folderId,
}: {
  userId: number;
  folderId: number;
}) {
  const { data, error } = await supabase
    .from("folders")
    .select("*")
    .eq("owner_user_id", userId)
    .eq("id", folderId)
    .maybeSingle();

  if (error) throw error;
  return data;
}

/**
 * Update folder fields (name or parent) for a user.
 */
export async function update({
  userId,
  folderId,
  name,
  parentId,
}: {
  userId: number;
  folderId: number;
  name?: string;
  parentId?: number | null;
}) {
  const patch: any = { updated_at: new Date().toISOString() };
  if (name !== undefined) patch.name = name;
  if (parentId !== undefined) patch.parent_id = parentId;

  const { data, error } = await supabase
    .from("folders")
    .update(patch)
    .eq("owner_user_id", userId)
    .eq("id", folderId)
    .select("*")
    .maybeSingle();

  if (error) throw error;
  return data;
}

/**
 * Delete a folder by ID for a user.
 * Will cascade delete any related questions (per FK).
 */
export async function remove({
  userId,
  folderId,
}: {
  userId: number;
  folderId: number;
}) {
  const { error } = await supabase
    .from("folders")
    .delete()
    .eq("owner_user_id", userId)
    .eq("id", folderId);

  if (error) throw error;
  return true;
}

/**
 * List direct child folders of a given folder for a user.
 */
export async function listChildren({
  userId,
  folderId,
}: {
  userId: number;
  folderId: number;
}) {
  const { data, error } = await supabase
    .from("folders")
    .select("*")
    .eq("owner_user_id", userId)
    .eq("parent_id", folderId)
    .order("name", { ascending: true });

  if (error) throw error;
  return data ?? [];
}

/**
 * List all questions inside a given folder for a user.
 */
export async function listQuestionsInFolder({
  userId,
  folderId,
}: {
  userId: number;
  folderId: number;
}) {
  const { data, error } = await supabase
    .from("questions")
    .select("*")
    .eq("owner_user_id", userId)
    .eq("folder_id", folderId)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data ?? [];
}
