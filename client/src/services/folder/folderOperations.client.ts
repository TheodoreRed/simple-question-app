// src/services/foldersClient.ts
import type { Folder } from "@app/shared/folders";

const API_BASE = "/api/v1/folders"; // adjust if your backend prefix differs

/**
 * Fetch all folders for a user, optionally by parentId.
 */
export async function fetchFolders(
  userId: number,
  parentId: number | null = null
): Promise<Folder[]> {
  try {
    const url = new URL(API_BASE, window.location.origin);
    url.searchParams.set("userId", userId.toString());
    if (parentId !== null) {
      url.searchParams.set("parentId", parentId.toString());
    }
    const res = await fetch(url.toString());
    if (!res.ok) throw new Error(`Failed to fetch folders: ${res.statusText}`);

    return (await res.json()) as Folder[];
  } catch (err) {
    console.error("Error fetching folders:", err);
    throw err;
  }
}

/**
 * Create a new folder for a user.
 */
export async function createFolder({
  userId,
  name,
  parentId = null,
}: {
  userId: number;
  name: string;
  parentId?: number | null;
}): Promise<Folder> {
  const res = await fetch("/api/v1/folders", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId, name, parentId }), // ✅ matches controller
  });
  if (!res.ok) throw new Error(`Failed: ${res.statusText}`);
  return (await res.json()) as Folder;
}
