"use client";

import { ExperienceGrid } from "@/components/experiences/experience-grid";
import { FilterBar } from "@/components/filters/filter-bar";
import { Navbar } from "@/components/layout/navbar";
import { SearchBar } from "@/components/search/search-bar";
import { categories } from "@/data/categories";
import { useExperiences } from "@/hooks/use-experiences";
import { useFavorites } from "@/hooks/use-favorites";
import { useExperiencesQueryFilters } from "@/hooks/use-experiences-query-filters";

export default function ExperiencesPage() {
  const {
    searchTerm,
    activeCategoryId,
    activeDestination,
    setSearchTerm,
    setCategoryId,
    setDestination,
  } = useExperiencesQueryFilters({ categories });

  const { experiences, destinations } = useExperiences({
    searchTerm,
    categoryId: activeCategoryId,
    destination: activeDestination,
  });
  const { favoriteIds, toggleFavorite } = useFavorites();

  return (
    <div className="flex min-h-screen flex-col bg-[#f6f7f5]">
      <Navbar />

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-6 sm:px-6 lg:px-10">
        <section className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6">
          <h1 className="brand-gradient-text text-2xl font-semibold sm:text-3xl">
            Explore Experiences
          </h1>
          <p className="mt-2 max-w-3xl text-sm text-stone-600 sm:text-base">
            Discover 100 curated adventures inspired by Pinterest discovery,
            Spotify-like categories, and Airbnb style filters.
          </p>
        </section>

        <section className="sticky top-[68px] z-10 rounded-2xl border border-stone-200 bg-white/95 p-3 shadow-sm backdrop-blur sm:p-4">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-[1fr_260px]">
            <SearchBar
              placeholder="Search by title"
              value={searchTerm}
              onChange={setSearchTerm}
            />

            <label className="flex items-center gap-2 rounded-full border border-stone-200 bg-white px-3 py-2 text-sm text-stone-700">
              <span className="font-medium">Destination</span>
              <select
                value={activeDestination}
                onChange={(event) => setDestination(event.target.value)}
                className="w-full bg-transparent text-sm text-stone-900 focus:outline-none"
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
            </label>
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
          experiences={experiences}
          favoriteIds={favoriteIds}
          onToggleFavorite={toggleFavorite}
        />
      </main>
    </div>
  );
}
