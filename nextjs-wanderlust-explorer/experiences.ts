export interface Experience {
  id: number;
  title: string;
  description: string;
  category: "Adventure" | "Culture" | "Food" | "Wellness" | "Nature";
  destination: string;
  price: number;
  rating: number;
  imageUrl: string;
}

type Destination = {
  city: string;
  country: string;
};

const destinations: Destination[] = [
  { city: "Lisbon", country: "Portugal" },
  { city: "Barcelona", country: "Spain" },
  { city: "Kyoto", country: "Japan" },
  { city: "Reykjavik", country: "Iceland" },
  { city: "Bali", country: "Indonesia" },
  { city: "Cape Town", country: "South Africa" },
  { city: "Marrakech", country: "Morocco" },
  { city: "Mexico City", country: "Mexico" },
  { city: "Seoul", country: "South Korea" },
  { city: "Queenstown", country: "New Zealand" },
  { city: "Dubrovnik", country: "Croatia" },
  { city: "Bangkok", country: "Thailand" },
  { city: "Florence", country: "Italy" },
  { city: "Cusco", country: "Peru" },
  { city: "Istanbul", country: "Turkey" },
  { city: "Santorini", country: "Greece" },
  { city: "Prague", country: "Czech Republic" },
  { city: "Vancouver", country: "Canada" },
  { city: "Buenos Aires", country: "Argentina" },
  { city: "Hanoi", country: "Vietnam" },
  { city: "Copenhagen", country: "Denmark" },
  { city: "Auckland", country: "New Zealand" },
  { city: "Cartagena", country: "Colombia" },
  { city: "Edinburgh", country: "United Kingdom" },
  { city: "Petra", country: "Jordan" },
];

const categories: Experience["category"][] = [
  "Adventure",
  "Culture",
  "Food",
  "Wellness",
  "Nature",
];

const titlesByCategory: Record<Experience["category"], string[]> = {
  Adventure: [
    "Sunrise Canyon Trek",
    "Coastal Cliff Kayak",
    "Volcanic Trail Expedition",
    "Hidden Caves Discovery",
    "Mountain Ridge Hike",
  ],
  Culture: [
    "Old Town Heritage Walk",
    "Artisan Neighborhood Tour",
    "Historic Landmarks Journey",
    "Local Traditions Experience",
    "Museum and Stories Route",
  ],
  Food: [
    "Street Food Night Tour",
    "Chef-Led Market Experience",
    "Regional Flavors Tasting",
    "Traditional Cooking Session",
    "Sunset Tapas Crawl",
  ],
  Wellness: [
    "Oceanfront Yoga Retreat",
    "Thermal Spa Escape",
    "Mindful Morning Ritual",
    "Forest Breathwork Session",
    "Holistic Balance Day",
  ],
  Nature: [
    "Waterfall and Forest Escape",
    "Lakeside Scenic Walk",
    "Wildlife Observation Tour",
    "Countryside Slow Journey",
    "Golden Hour Valley Trail",
  ],
};

const descriptionsByCategory: Record<Experience["category"], string[]> = {
  Adventure: [
    "Push your limits with a guided route designed for explorers seeking adrenaline and unforgettable views.",
    "A dynamic outdoor experience mixing challenge, safety, and panoramic landscapes.",
    "Perfect for active travelers wanting a high-energy itinerary with local expert guidance.",
  ],
  Culture: [
    "Dive into local history, architecture, and stories that shape the identity of the destination.",
    "An immersive cultural journey featuring authentic neighborhoods and meaningful encounters.",
    "Discover traditions and heritage through curated stops and expert storytelling.",
  ],
  Food: [
    "Taste iconic dishes and hidden gems while learning the culinary roots of the city.",
    "A flavorful route through markets, family-run spots, and signature regional specialties.",
    "Designed for food lovers who want authentic bites and local recommendations.",
  ],
  Wellness: [
    "Recharge body and mind with calming rituals in serene locations away from crowds.",
    "A restorative experience focused on balance, mindfulness, and conscious movement.",
    "Ideal for travelers seeking slow-paced moments and premium self-care.",
  ],
  Nature: [
    "Reconnect with nature through scenic trails, open landscapes, and peaceful surroundings.",
    "A refreshing outdoor plan that highlights biodiversity and natural beauty.",
    "Great for travelers who prefer quiet routes, fresh air, and immersive scenery.",
  ],
};

const basePriceByCategory: Record<Experience["category"], number> = {
  Adventure: 95,
  Culture: 65,
  Food: 55,
  Wellness: 85,
  Nature: 70,
};

export const experiences: Experience[] = Array.from({ length: 100 }, (_, index) => {
  const id = index + 1;
  const category = categories[index % categories.length];
  const destination = destinations[index % destinations.length];

  const titlePool = titlesByCategory[category];
  const descriptionPool = descriptionsByCategory[category];

  const title = `${titlePool[index % titlePool.length]} in ${destination.city}`;
  const description = `${descriptionPool[index % descriptionPool.length]} Hosted in ${destination.city}, ${destination.country}.`;

  const basePrice = basePriceByCategory[category];
  const price = basePrice + ((index * 7) % 90);
  const rating = Number((4.1 + ((index * 3) % 10) * 0.09).toFixed(1));

  return {
    id,
    title,
    description,
    category,
    destination: `${destination.city}, ${destination.country}`,
    price,
    rating,
    imageUrl: `https://picsum.photos/seed/wanderlust-${id}/900/700`,
  };
});
