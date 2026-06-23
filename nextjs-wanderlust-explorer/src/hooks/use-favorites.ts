"use client";

import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "wanderlust.favoriteIds";

const parseFavoriteIds = (rawValue: string | null): number[] => {
  if (!rawValue) {
    return [];
  }

  try {
    const parsed = JSON.parse(rawValue) as unknown;
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter((item): item is number => Number.isInteger(item));
  } catch {
    return [];
  }
};

export function useFavorites() {
  const [favoriteIds, setFavoriteIds] = useState<number[]>([]);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    setFavoriteIds(parseFavoriteIds(window.localStorage.getItem(STORAGE_KEY)));
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(favoriteIds));
  }, [favoriteIds]);

  const isFavorite = useCallback(
    (experienceId: number) => favoriteIds.includes(experienceId),
    [favoriteIds],
  );

  const toggleFavorite = useCallback((experienceId: number) => {
    setFavoriteIds((current) =>
      current.includes(experienceId)
        ? current.filter((id) => id !== experienceId)
        : [...current, experienceId],
    );
  }, []);

  return {
    favoriteIds,
    isFavorite,
    toggleFavorite,
  };
}
