import { experiences as experiencesSeed } from "../../experiences";

import type { Experience } from "@/types/experience";

const categoryLabelToId: Record<string, Experience["categoryId"]> = {
  Adventure: "adventure",
  Culture: "culture",
  Food: "food",
  Wellness: "wellness",
  Nature: "nature",
};

export const experiences: Experience[] = experiencesSeed.map((experience) => ({
  id: experience.id,
  title: experience.title,
  destination: experience.destination,
  categoryId: categoryLabelToId[experience.category] ?? "culture",
  rating: experience.rating,
  price: experience.price,
  imageUrl: experience.imageUrl,
}));
