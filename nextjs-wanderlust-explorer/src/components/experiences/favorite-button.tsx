"use client";

type FavoriteButtonProps = {
  active: boolean;
  onToggle: () => void;
};

export function FavoriteButton({ active, onToggle }: FavoriteButtonProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={`inline-flex h-9 w-9 items-center justify-center rounded-full border text-sm transition ${
        active
          ? "border-transparent brand-gradient-bg text-white shadow-[0_8px_18px_-12px_rgba(14,124,134,0.85)]"
          : "border-stone-200 bg-white text-stone-600 hover:bg-stone-100"
      }`}
      aria-pressed={active}
      aria-label={active ? "Remove from favorites" : "Add to favorites"}
    >
      {active ? "♥" : "♡"}
    </button>
  );
}
