"use client";

import { useMemo } from "react";

import { experiences as experiencesSeed } from "@/data/experiences";
import type { Experience } from "@/types/experience";

type UseExperiencesOptions = {
  searchTerm?: string;
  categoryId?: string;
  destination?: string;
};

export function useExperiences(options?: UseExperiencesOptions) {
  const searchTerm = options?.searchTerm?.trim() ?? "";
  const categoryId = options?.categoryId ?? "all";
  const destination = options?.destination ?? "all";

  const experiences = useMemo<Experience[]>(() => {
    return experiencesSeed.filter((experience) => {
      const titleMatches = (() => {
        if (!searchTerm) {
          return true;
        }

        try {
          return new RegExp(searchTerm, "i").test(experience.title);
        } catch {
          return false;
        }
      })();

      const categoryMatches =
        categoryId === "all" || experience.categoryId === categoryId;
      const destinationMatches =
        destination === "all" ||
        experience.destination
          .toLowerCase()
          .includes(destination.trim().toLowerCase());

      return titleMatches && categoryMatches && destinationMatches;
    });
  }, [searchTerm, categoryId, destination]);

  const destinations = useMemo<string[]>(() => {
    return Array.from(new Set(experiencesSeed.map((item) => item.destination))).sort(
      (a, b) => a.localeCompare(b),
    );
  }, []);

  return {
    experiences,
    destinations,
    isLoading: false,
  };
}
