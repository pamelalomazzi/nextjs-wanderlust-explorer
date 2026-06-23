"use client";

import { useCallback, useMemo } from "react";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

import type { Category } from "@/types/category";

type UseExperiencesQueryFiltersOptions = {
  categories: Category[];
};

const normalize = (value: string) => value.trim().toLowerCase();

export function useExperiencesQueryFilters({
  categories,
}: UseExperiencesQueryFiltersOptions) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const searchTerm = searchParams.get("search") ?? "";

  const activeCategoryId = useMemo(() => {
    const rawCategory = searchParams.get("category");

    if (!rawCategory) {
      return "all";
    }

    const normalized = normalize(rawCategory);
    const category = categories.find(
      (item) =>
        normalize(item.id) === normalized || normalize(item.label) === normalized,
    );

    return category?.id ?? "all";
  }, [categories, searchParams]);

  const activeDestination = searchParams.get("destination") ?? "all";

  const updateParams = useCallback(
    (updates: { search?: string; category?: string; destination?: string }) => {
      const params = new URLSearchParams(searchParams.toString());

      const setOrDelete = (key: "search" | "category" | "destination", value?: string) => {
        const normalized = value?.trim();
        if (!normalized || normalized.toLowerCase() === "all") {
          params.delete(key);
          return;
        }

        params.set(key, normalized);
      };

      setOrDelete("search", updates.search);
      setOrDelete("category", updates.category);
      setOrDelete("destination", updates.destination);

      const queryString = params.toString();
      const nextUrl = queryString ? `${pathname}?${queryString}` : pathname;

      router.replace(nextUrl, { scroll: false });
    },
    [pathname, router, searchParams],
  );

  const setSearchTerm = useCallback(
    (nextValue: string) => {
      updateParams({
        search: nextValue,
        category: searchParams.get("category") ?? "",
        destination: searchParams.get("destination") ?? "",
      });
    },
    [searchParams, updateParams],
  );

  const setCategoryId = useCallback(
    (nextCategoryId: string) => {
      const category = categories.find((item) => item.id === nextCategoryId);

      updateParams({
        search: searchParams.get("search") ?? "",
        category: category?.label ?? "all",
        destination: searchParams.get("destination") ?? "",
      });
    },
    [categories, searchParams, updateParams],
  );

  const setDestination = useCallback(
    (nextDestination: string) => {
      updateParams({
        search: searchParams.get("search") ?? "",
        category: searchParams.get("category") ?? "",
        destination: nextDestination,
      });
    },
    [searchParams, updateParams],
  );

  return {
    searchTerm,
    activeCategoryId,
    activeDestination,
    setSearchTerm,
    setCategoryId,
    setDestination,
  };
}
