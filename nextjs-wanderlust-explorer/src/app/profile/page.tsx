"use client";

import { Navbar } from "@/components/layout/navbar";
import { useExperiences } from "@/hooks/use-experiences";
import { useFavorites } from "@/hooks/use-favorites";

const travelVibes = [
  "Sunset escapes",
  "Hidden food gems",
  "Slow travel",
  "Boutique stays",
  "Nature therapy",
  "Local culture",
  "Ocean mornings",
  "Weekend adventures",
];

const collections = [
  {
    title: "Mediterranean Dreams",
    cover:
      "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&w=1200&q=80",
    saved: 14,
  },
  {
    title: "Mountain Wellness",
    cover:
      "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1200&q=80",
    saved: 9,
  },
  {
    title: "Asia Food Trails",
    cover:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80",
    saved: 18,
  },
  {
    title: "Epic Weekend Plans",
    cover:
      "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1200&q=80",
    saved: 7,
  },
];

const upcomingPlans = [
  {
    title: "Street Food Night Tour",
    destination: "Bangkok, Thailand",
    date: "Jul 12 - Jul 15",
    status: "Confirmed",
  },
  {
    title: "Oceanfront Yoga Retreat",
    destination: "Bali, Indonesia",
    date: "Aug 02 - Aug 06",
    status: "Pending payment",
  },
];

const accountItems = [
  { label: "Personal info", value: "Updated 2 weeks ago" },
  { label: "Payment methods", value: "2 cards" },
  { label: "Notifications", value: "Email + Push" },
  { label: "Language & currency", value: "English / USD" },
  { label: "Privacy", value: "Standard" },
];

export default function ProfilePage() {
  const { experiences } = useExperiences();
  const { favoriteIds } = useFavorites();

  const totalSaved = favoriteIds.length;
  const plannedTrips = upcomingPlans.length;
  const countriesVisited = 12;
  const profileCompletion = 78;

  return (
    <div className="flex min-h-screen flex-col bg-[#f6f7f5]">
      <Navbar />

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-6 sm:px-6 lg:px-10">
        <section className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-7">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-600 text-xl font-semibold text-white grid place-items-center">
                PL
              </div>
              <div>
                <p className="text-xs font-medium tracking-[0.18em] text-stone-500 uppercase">
                  Wanderlust Profile
                </p>
                <h1 className="brand-gradient-text mt-1 text-2xl font-semibold sm:text-3xl">
                  Pamela Lomazzi
                </h1>
                <p className="mt-1 text-sm text-stone-600">
                  Travel Creator, foodie explorer, and curated-experience collector.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                className="rounded-full border border-stone-200 px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-100"
              >
                Share profile
              </button>
              <button
                type="button"
                className="brand-gradient-bg rounded-full px-4 py-2 text-sm font-medium text-white shadow-[0_10px_24px_-14px_rgba(14,124,134,0.9)] hover:brightness-105"
              >
                Edit profile
              </button>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <article className="rounded-2xl border border-stone-200 bg-stone-50 p-4">
              <p className="text-sm text-stone-600">Saved experiences</p>
              <p className="mt-2 text-2xl font-semibold text-stone-900">{totalSaved}</p>
            </article>

            <article className="rounded-2xl border border-stone-200 bg-stone-50 p-4">
              <p className="text-sm text-stone-600">Upcoming trips</p>
              <p className="mt-2 text-2xl font-semibold text-stone-900">{plannedTrips}</p>
            </article>

            <article className="rounded-2xl border border-stone-200 bg-stone-50 p-4">
              <p className="text-sm text-stone-600">Countries visited</p>
              <p className="mt-2 text-2xl font-semibold text-stone-900">{countriesVisited}</p>
            </article>

            <article className="rounded-2xl border border-stone-200 bg-stone-50 p-4">
              <p className="text-sm text-stone-600">Profile completion</p>
              <p className="mt-2 text-2xl font-semibold text-stone-900">
                {profileCompletion}%
              </p>
            </article>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-6 xl:grid-cols-[1.5fr_1fr]">
          <article className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-stone-900">Your collections</h2>
              <button
                type="button"
                className="rounded-full border border-stone-200 px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-100"
              >
                Create board
              </button>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {collections.map((collection) => (
                <article
                  key={collection.title}
                  className="overflow-hidden rounded-2xl border border-stone-200"
                >
                  <div className="relative h-36">
                    <img
                      src={collection.cover}
                      alt={collection.title}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                    <p className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-stone-800">
                      Pinterest style
                    </p>
                  </div>
                  <div className="p-3">
                    <h3 className="font-semibold text-stone-900">{collection.title}</h3>
                    <p className="mt-1 text-xs text-stone-600">
                      {collection.saved} saved experiences
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </article>

          <article className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-lg font-semibold text-stone-900">Travel vibes</h2>
            <p className="mt-1 text-sm text-stone-600">
              Quick taste filters inspired by Spotify categories.
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {travelVibes.map((vibe) => (
                <span
                  key={vibe}
                  className="rounded-full border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-medium text-stone-700"
                >
                  {vibe}
                </span>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-teal-100 bg-teal-50 p-4">
              <p className="text-xs font-semibold tracking-[0.15em] text-teal-700 uppercase">
                Recommendation engine
              </p>
              <p className="mt-1 text-sm text-teal-900">
                Based on your profile, you have {experiences.length} experiences
                to explore.
              </p>
              <button
                type="button"
                className="brand-gradient-bg mt-3 rounded-full px-3.5 py-2 text-xs font-semibold text-white shadow-[0_10px_24px_-14px_rgba(14,124,134,0.9)] hover:brightness-105"
              >
                Refresh suggestions
              </button>
            </div>
          </article>
        </section>

        <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          <article className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-lg font-semibold text-stone-900">Upcoming plans</h2>
            <div className="mt-4 space-y-3">
              {upcomingPlans.map((plan) => (
                <div
                  key={`${plan.title}-${plan.date}`}
                  className="rounded-2xl border border-stone-200 bg-stone-50 p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-semibold text-stone-900">{plan.title}</h3>
                      <p className="mt-1 text-sm text-stone-600">{plan.destination}</p>
                    </div>
                    <span className="rounded-full border border-stone-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-stone-700">
                      {plan.status}
                    </span>
                  </div>
                  <p className="mt-3 text-xs font-medium text-stone-500">{plan.date}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-lg font-semibold text-stone-900">Account settings</h2>
            <p className="mt-1 text-sm text-stone-600">
              Airbnb-like clean controls for your profile management.
            </p>
            <div className="mt-4 divide-y divide-stone-200 rounded-2xl border border-stone-200 bg-stone-50">
              {accountItems.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  className="flex w-full items-center justify-between px-4 py-3 text-left hover:bg-white"
                >
                  <span className="text-sm font-medium text-stone-800">{item.label}</span>
                  <span className="text-xs text-stone-500">{item.value}</span>
                </button>
              ))}
            </div>
          </article>
        </section>
      </main>
    </div>
  );
}
