import Link from "next/link";

import { FavoriteButton } from "@/components/experiences/favorite-button";
import type { Experience } from "@/types/experience";

type ExperienceCardProps = {
  experience: Experience;
  categoryLabel: string;
  isFavorite?: boolean;
  onToggleFavorite?: (experienceId: number) => void;
};

export function ExperienceCard({
  experience,
  categoryLabel,
  isFavorite = false,
  onToggleFavorite,
}: ExperienceCardProps) {
  return (
    <article className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative h-52 w-full overflow-hidden bg-stone-200">
        <img
          src={experience.imageUrl}
          alt={experience.title}
          className="h-full w-full object-cover"
          loading="lazy"
        />
        <div className="absolute left-3 top-3 rounded-full border border-white/30 bg-gradient-to-r from-teal-600/90 to-orange-500/90 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
          {categoryLabel}
        </div>
      </div>

      <div className="flex items-start justify-between gap-3 p-4 pb-3">
        <div>
          <h3 className="text-base font-semibold text-stone-900">{experience.title}</h3>
          <p className="mt-1 text-sm text-stone-600">{experience.destination}</p>
        </div>

        <FavoriteButton
          active={isFavorite}
          onToggle={() => onToggleFavorite?.(experience.id)}
        />
      </div>

      <div className="flex items-center justify-between px-4 pb-4 text-sm">
        <div className="font-medium text-stone-700">⭐ {experience.rating.toFixed(1)}</div>
        <div className="font-semibold text-stone-900">${experience.price}</div>
      </div>

      <div className="px-4 pb-4 -mt-1">
        <Link
          href={`/experience/${experience.id}`}
          className="brand-gradient-text text-sm font-semibold"
        >
          View details
        </Link>
      </div>
    </article>
  );
}
