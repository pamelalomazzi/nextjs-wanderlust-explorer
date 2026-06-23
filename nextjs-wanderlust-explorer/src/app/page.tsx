import Link from "next/link";

import { Navbar } from "@/components/layout/navbar";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#f6f7f5]">
      <Navbar />

      <main className="mx-auto flex w-full max-w-7xl flex-1 items-center px-4 py-8 sm:px-6 sm:py-10 lg:px-10 lg:py-14">
        <section
          className="relative w-full overflow-hidden rounded-3xl border border-white/40 shadow-[0_30px_100px_-35px_rgba(15,23,42,0.5)]"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=2000&q=80')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/45 to-black/30" />

          <div className="relative z-10 mx-auto max-w-3xl px-6 py-20 sm:px-10 sm:py-24 lg:ml-0 lg:px-14 lg:py-28">
            <p className="inline-flex rounded-full border border-white/30 bg-white/15 px-4 py-1 text-xs font-medium tracking-[0.18em] text-white/90 uppercase backdrop-blur-sm">
              Wanderlust Explorer
            </p>

            <h1 className="mt-6 text-3xl font-semibold leading-tight text-white sm:text-5xl sm:leading-tight lg:text-6xl lg:leading-[1.05]">
              Discover unforgettable experiences around the world
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-lg sm:leading-relaxed">
              Curated adventures, local gems, and premium travel moments designed
              for explorers who value comfort, discovery, and unforgettable
              memories.
            </p>

            <div className="mt-9">
              <Link
                href="/experiences"
                className="brand-gradient-bg inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_-12px_rgba(14,124,134,0.9)] transition hover:brightness-105 sm:px-7 sm:py-3.5 sm:text-base"
              >
                Explore Experiences
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}