"use client";

import { useMemo, useState } from "react";

import { ExperienceGrid } from "@/components/experiences/experience-grid";
import { FilterBar } from "@/components/filters/filter-bar";
import { Navbar } from "@/components/layout/navbar";
import { SearchBar } from "@/components/search/search-bar";
import { categories } from "@/data/categories";
import { useExperiences } from "@/hooks/use-experiences";
import { useFavorites } from "@/hooks/use-favorites";
import { useExperiencesQueryFilters } from "@/hooks/use-experiences-query-filters";

export default function ExplorerPage() {
  const {
    searchTerm,
    activeCategoryId,
    activeDestination,
    setSearchTerm,
    setCategoryId,
    setDestination,
  } = useExperiencesQueryFilters({ categories });

  const [sortBy, setSortBy] = useState<"recommended" | "rating" | "price-low">(
    "recommended",
  );

  const { experiences, destinations } = useExperiences({
    searchTerm,
    categoryId: activeCategoryId,
    destination: activeDestination,
  });
  const { favoriteIds, toggleFavorite } = useFavorites();

  const sortedExperiences = useMemo(() => {
    if (sortBy === "rating") {
      return [...experiences].sort((a, b) => b.rating - a.rating);
    }

    if (sortBy === "price-low") {
      return [...experiences].sort((a, b) => a.price - b.price);
    }

    return [...experiences].sort((a, b) => b.rating * 2 - a.price / 100 - (a.rating * 2 - b.price / 100));
  }, [experiences, sortBy]);

  const avgRating = useMemo(() => {
    if (sortedExperiences.length === 0) {
      return 0;
    }

    const total = sortedExperiences.reduce((sum, item) => sum + item.rating, 0);
    return Number((total / sortedExperiences.length).toFixed(1));
  }, [sortedExperiences]);

  const avgPrice = useMemo(() => {
    if (sortedExperiences.length === 0) {
      return 0;
    }

    const total = sortedExperiences.reduce((sum, item) => sum + item.price, 0);
    return Math.round(total / sortedExperiences.length);
  }, [sortedExperiences]);

  return (
    <div className="flex min-h-screen flex-col bg-[#f6f7f5]">
      <Navbar />

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-6 sm:px-6 lg:px-10">
        <section className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-7">
          <p className="text-xs font-medium tracking-[0.18em] text-teal-700 uppercase">
            Explore Hub
          </p>
          <h1 className="brand-gradient-text mt-1 text-2xl font-semibold sm:text-3xl">
            Discover experiences tailored to your vibe
          </h1>
          <p className="mt-2 max-w-3xl text-sm text-stone-600 sm:text-base">
            A discovery surface inspired by Pinterest cards, Spotify category flow,
            and Airbnb-grade filtering clarity.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <article className="rounded-2xl border border-stone-200 bg-stone-50 p-4">
              <p className="text-sm text-stone-600">Results</p>
              <p className="mt-1 text-2xl font-semibold text-stone-900">
                {sortedExperiences.length}
              </p>
            </article>
            <article className="rounded-2xl border border-stone-200 bg-stone-50 p-4">
              <p className="text-sm text-stone-600">Average rating</p>
              <p className="mt-1 text-2xl font-semibold text-stone-900">{avgRating}</p>
            </article>
            <article className="rounded-2xl border border-stone-200 bg-stone-50 p-4">
              <p className="text-sm text-stone-600">Average price</p>
              <p className="mt-1 text-2xl font-semibold text-stone-900">${avgPrice}</p>
            </article>
          </div>
        </section>

        <section className="sticky top-[68px] z-10 rounded-3xl border border-stone-200 bg-white/95 p-4 shadow-sm backdrop-blur sm:p-5">
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-[1fr_240px_170px]">
            <SearchBar
              placeholder="Search by title or destination"
              value={searchTerm}
              onChange={setSearchTerm}
            />

            <select
              value={activeDestination}
              onChange={(event) => setDestination(event.target.value)}
              className="rounded-full border border-stone-200 bg-white px-3 py-2 text-sm text-stone-800 focus:border-teal-300 focus:outline-none"
            >
              {activeDestination !== "all" &&
              !destinations.includes(activeDestination) ? (
                <option value={activeDestination}>{activeDestination}</option>
              ) : null}
              <option value="all">All destinations</option>
              {destinations.map((destination) => (
                <option key={destination} value={destination}>
                  {destination}
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(event) =>
                setSortBy(event.target.value as "recommended" | "rating" | "price-low")
              }
              className="rounded-full border border-stone-200 bg-white px-3 py-2 text-sm text-stone-800 focus:border-teal-300 focus:outline-none"
            >
              <option value="recommended">Recommended</option>
              <option value="rating">Top rated</option>
              <option value="price-low">Price low-high</option>
            </select>
          </div>

          <div className="mt-3">
            <FilterBar
              categories={categories}
              activeCategoryId={activeCategoryId}
              onCategoryChange={setCategoryId}
            />
          </div>
        </section>

        <ExperienceGrid
          experiences={sortedExperiences}
          favoriteIds={favoriteIds}
          onToggleFavorite={toggleFavorite}
        />
      </main>
    </div>
  );
}