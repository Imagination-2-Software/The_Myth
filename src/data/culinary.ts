export interface CuisineCategory {
  id: string;
  name: string;
  description: string;
  image: string;
  placeholderLabel: string;
}

export const CULINARY_CONTENT = {
  eyebrow: "THE CULINARY EXPERIENCE",
  headlineLine1: "A FEAST FOR",
  headlineLine2: "THE SENSES.",
  introCopy:
    "Discover a world of flavour, where culinary craft meets the atmosphere of The Myth.",
  marqueeText: "INDIAN — CHINESE — TANDOOR — CONTINENTAL",
  fullMenuCta: "DISCOVER THE FULL MENU",
  categories: [
    {
      id: "indian",
      name: "Indian",
      description:
        "Regional depth and aromatic spice, composed for late-night dining.",
      image: "/images/menu/indian.jpg",
      placeholderLabel: "Indian Cuisine",
    },
    {
      id: "chinese",
      name: "Chinese",
      description:
        "Wok-fired precision and bold nocturnal flavours.",
      image: "/images/menu/chinese.jpg",
      placeholderLabel: "Chinese Cuisine",
    },
    {
      id: "tandoor",
      name: "Tandoor",
      description:
        "Charcoal-kissed preparations straight from the clay oven.",
      image: "/images/menu/tandoor.jpg",
      placeholderLabel: "Tandoor",
    },
    {
      id: "continental",
      name: "Continental",
      description:
        "Contemporary plates crafted for effortless evening pairing.",
      image: "/images/menu/continental.jpg",
      placeholderLabel: "Continental",
    },
  ] satisfies CuisineCategory[],
} as const;

export const BAR_CONTENT = {
  eyebrow: "THE BAR EXPERIENCE",
  headlineLine1: "Beyond",
  headlineLine2: "the Glass.",
  copy: "Anchored by the illuminated central bar at The Myth Sky Lounge, every pour is framed by warm golden light and nocturnal rhythm.",
  ctaLabel: "EXPLORE BEVERAGES",
  image: {
    src: "/images/menu/bar-cocktail.jpg",
    alt: "Craft cocktail at The Myth Sky Lounge bar, Sigra, Varanasi",
  },
} as const;
