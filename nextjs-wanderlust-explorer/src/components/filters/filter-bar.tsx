"use client";

import type { Category } from "@/types/category";

type FilterBarProps = {
  categories: Category[];
  activeCategoryId?: string;
  onCategoryChange?: (categoryId: string) => void;
};

export function FilterBar({
  categories,
  activeCategoryId = "all",
  onCategoryChange,
}: FilterBarProps) {
  return (
    <section className="overflow-x-auto">
      <div className="flex min-w-max items-center gap-2">
        <button
          type="button"
          onClick={() => onCategoryChange?.("all")}
          className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
            activeCategoryId === "all"
              ? "border-transparent brand-gradient-bg text-white"
              : "border-stone-200 bg-white text-stone-700 hover:bg-stone-100"
          }`}
        >
          All
        </button>

        {categories.map((category) => (
          <button
            key={category.id}
            type="button"
            onClick={() => onCategoryChange?.(category.id)}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
              activeCategoryId === category.id
                ? "border-transparent brand-gradient-bg text-white"
                : "border-stone-200 bg-white text-stone-700 hover:bg-stone-100"
            }`}
          >
            {category.label}
          </button>
        ))}
      </div>
    </section>
  );
}
