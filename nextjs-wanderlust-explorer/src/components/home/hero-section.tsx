import { SearchBar } from "@/components/search/search-bar";

export function HeroSection() {
  return (
    <section className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-stone-200 sm:p-8">
      <p className="text-sm font-medium text-teal-700">Wanderlust Explorer</p>
      <h1 className="mt-2 text-2xl font-semibold text-stone-900 sm:text-3xl">
        Discover your next unforgettable trip
      </h1>
      <p className="mt-2 max-w-2xl text-sm text-stone-600 sm:text-base">
        Estructura base del home para discovery visual, busqueda y filtros.
      </p>
      <div className="mt-5">
        <SearchBar placeholder="Search by city, country or experience" />
      </div>
    </section>
  );
}
