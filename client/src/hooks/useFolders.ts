// src/hooks/useFolders.ts
import { useEffect, useState } from "react";
import type { Folder } from "@app/shared/folders";
import { fetchFolders } from "../services/folder/folderOperations.client";

/**
 * Custom hook to fetch all folders for a given user.
 */
export function useFolders(userId: number) {
  const [folders, setFolders] = useState<Folder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!userId) return;

    setLoading(true);
    fetchFolders(userId)
      .then(setFolders)
      .catch((err) => {
        console.error("Error fetching folders:", err);
        setError(err);
      })
      .finally(() => setLoading(false));
  }, [userId]);

  return { folders, loading, error };
}
