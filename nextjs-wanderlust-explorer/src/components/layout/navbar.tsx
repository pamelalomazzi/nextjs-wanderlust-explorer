"use client";

import Link from "next/link";

import { WanderlustLogo } from "@/components/brand/wanderlust-logo";
import { SearchBar } from "@/components/search/search-bar";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/explorer", label: "Explorer" },
  { href: "/favorites", label: "Favorites" },
  { href: "/profile", label: "Profile" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-stone-200/80 bg-white/90 backdrop-blur-lg">
      <div className="mx-auto flex w-full max-w-7xl items-center gap-3 px-4 py-3 sm:px-6 lg:px-10">
        <Link href="/" className="flex items-center gap-2.5">
          <WanderlustLogo className="flex items-center gap-2.5" />
        </Link>

        <div className="hidden min-w-0 flex-1 md:block">
          <SearchBar placeholder="Buscar experiencias" />
        </div>

        <nav className="ml-auto flex items-center gap-3">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-1.5 text-sm font-medium text-stone-700 transition hover:bg-teal-50 hover:text-teal-800"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
