"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { ExperienceGrid } from "@/components/experiences/experience-grid";
import { categories } from "@/data/categories";
import { Navbar } from "@/components/layout/navbar";
import { useExperiences } from "@/hooks/use-experiences";
import { useFavorites } from "@/hooks/use-favorites";

export default function FavoritesPage() {
  const { experiences } = useExperiences();
  const { favoriteIds, toggleFavorite } = useFavorites();
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategoryId, setActiveCategoryId] = useState("all");
  const [activeDestination, setActiveDestination] = useState("all");
  const [sortBy, setSortBy] = useState<"recent" | "rating" | "price-low">(
    "recent",
  );

  const favoriteExperiences = useMemo(
    () => experiences.filter((experience) => favoriteIds.includes(experience.id)),
    [experiences, favoriteIds],
  );

  const destinationOptions = useMemo(
    () =>
      Array.from(new Set(favoriteExperiences.map((item) => item.destination))).sort(
        (a, b) => a.localeCompare(b),
      ),
    [favoriteExperiences],
  );

  const filteredFavorites = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    const filtered = favoriteExperiences.filter((experience) => {
      const searchMatches =
        !normalizedSearch ||
        experience.title.toLowerCase().includes(normalizedSearch) ||
        experience.destination.toLowerCase().includes(normalizedSearch);

      const categoryMatches =
        activeCategoryId === "all" || experience.categoryId === activeCategoryId;

      const destinationMatches =
        activeDestination === "all" || experience.destination === activeDestination;

      return searchMatches && categoryMatches && destinationMatches;
    });

    if (sortBy === "rating") {
      return [...filtered].sort((a, b) => b.rating - a.rating);
    }

    if (sortBy === "price-low") {
      return [...filtered].sort((a, b) => a.price - b.price);
    }

    return [...filtered].sort((a, b) => b.id - a.id);
  }, [
    searchTerm,
    activeCategoryId,
    activeDestination,
    sortBy,
    favoriteExperiences,
  ]);

  const avgRating = useMemo(() => {
    if (favoriteExperiences.length === 0) {
      return 0;
    }

    const total = favoriteExperiences.reduce((sum, item) => sum + item.rating, 0);
    return Number((total / favoriteExperiences.length).toFixed(1));
  }, [favoriteExperiences]);

  const avgPrice = useMemo(() => {
    if (favoriteExperiences.length === 0) {
      return 0;
    }

    const total = favoriteExperiences.reduce((sum, item) => sum + item.price, 0);
    return Math.round(total / favoriteExperiences.length);
  }, [favoriteExperiences]);

  return (
    <div className="flex min-h-screen flex-col bg-[#f6f7f5]">
      <Navbar />

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-6 sm:px-6 lg:px-10">
        <section className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-7">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] text-stone-500 uppercase">
                Favorites Hub
              </p>
              <h1 className="brand-gradient-text mt-1 text-2xl font-semibold sm:text-3xl">
                Your saved experiences
              </h1>
              <p className="mt-2 text-sm text-stone-600">
                Pinterest-style inspiration boards with Spotify-like taste filters and
                Airbnb-grade clarity.
              </p>
            </div>

            <Link
              href="/experiences"
              className="brand-gradient-bg inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-semibold text-white shadow-[0_10px_24px_-14px_rgba(14,124,134,0.9)] hover:brightness-105"
            >
              Explore more
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <article className="rounded-2xl border border-stone-200 bg-stone-50 p-4">
              <p className="text-sm text-stone-600">Saved now</p>
              <p className="mt-1 text-2xl font-semibold text-stone-900">
                {favoriteExperiences.length}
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

        <section className="rounded-3xl border border-stone-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-[1fr_220px_180px]">
            <label className="flex items-center gap-2 rounded-full border border-stone-200 bg-white px-3 py-2 text-sm text-stone-700">
              <span aria-hidden>⌕</span>
              <input
                type="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search in favorites"
                className="w-full bg-transparent text-sm text-stone-900 placeholder:text-stone-500 focus:outline-none"
              />
            </label>

            <select
              value={activeDestination}
              onChange={(event) => setActiveDestination(event.target.value)}
              className="rounded-full border border-stone-200 bg-white px-3 py-2 text-sm text-stone-800"
            >
              <option value="all">All destinations</option>
              {destinationOptions.map((destination) => (
                <option key={destination} value={destination}>
                  {destination}
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(event) =>
                setSortBy(event.target.value as "recent" | "rating" | "price-low")
              }
              className="rounded-full border border-stone-200 bg-white px-3 py-2 text-sm text-stone-800"
            >
              <option value="recent">Most recent</option>
              <option value="rating">Top rated</option>
              <option value="price-low">Price low-high</option>
            </select>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveCategoryId("all")}
              className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                activeCategoryId === "all"
                  ? "border-transparent brand-gradient-bg text-white"
                  : "border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100"
              }`}
            >
              All categories
            </button>
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveCategoryId(category.id)}
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                  activeCategoryId === category.id
                    ? "border-transparent brand-gradient-bg text-white"
                    : "border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </section>

        {favoriteExperiences.length === 0 ? (
          <section className="rounded-3xl border border-dashed border-stone-300 bg-white p-8 text-center shadow-sm">
            <p className="text-sm font-medium tracking-[0.12em] text-stone-500 uppercase">
              No favorites yet
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-stone-900">
              Start building your travel board
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-stone-600">
              Save destinations and experiences you love to compare ideas,
              organize plans and book faster.
            </p>
            <Link
              href="/experiences"
              className="brand-gradient-bg mt-5 inline-flex rounded-full px-4 py-2 text-sm font-semibold text-white shadow-[0_10px_24px_-14px_rgba(14,124,134,0.9)] hover:brightness-105"
            >
              Discover experiences
            </Link>
          </section>
        ) : (
          <ExperienceGrid
            experiences={filteredFavorites}
            favoriteIds={favoriteIds}
            onToggleFavorite={toggleFavorite}
          />
        )}
      </main>
    </div>
  );
}
