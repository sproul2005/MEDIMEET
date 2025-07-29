"use client";

import { useEffect, useState } from "react";

export function useSyncUser() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function syncUser() {
      try {
        const response = await fetch("/api/sync-user", {
          method: "POST",
        });

        if (!response.ok) {
          throw new Error("Failed to sync user");
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    syncUser();
  }, []);

  return { loading, error };
}
