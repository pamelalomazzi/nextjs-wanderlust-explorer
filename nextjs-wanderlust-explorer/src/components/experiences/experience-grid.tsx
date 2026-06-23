"use client";

import { ExperienceCard } from "@/components/experiences/experience-card";
import { categories } from "@/data/categories";
import { useExperiences } from "@/hooks/use-experiences";
import type { Experience } from "@/types/experience";

type ExperienceGridProps = {
  experiences?: Experience[];
  favoriteIds?: number[];
  onToggleFavorite?: (experienceId: number) => void;
};

export function ExperienceGrid({
  experiences: experiencesProp,
  favoriteIds = [],
  onToggleFavorite,
}: ExperienceGridProps) {
  const { experiences: defaultExperiences } = useExperiences();
  const experiences = experiencesProp ?? defaultExperiences;

  return (
    <section>
      <h2 className="mb-4 text-lg font-semibold text-stone-900">Experiences</h2>

      {experiences.length === 0 ? (
        <p className="rounded-2xl border border-stone-200 bg-white px-4 py-8 text-center text-stone-600">
          No experiences found
        </p>
      ) : null}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
        {experiences.map((experience) => (
          <ExperienceCard
            key={experience.id}
            experience={experience}
            isFavorite={favoriteIds.includes(experience.id)}
            onToggleFavorite={onToggleFavorite}
            categoryLabel={
              categories.find((category) => category.id === experience.categoryId)
                ?.label ?? "Other"
            }
          />
        ))}
      </div>
    </section>
  );
}
