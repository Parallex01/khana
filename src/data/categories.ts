import type { Category } from "@/types/category";

export const categories: Category[] = [
  {
    id: "biryani",
    name: "Biryani",
    slug: "biryani",
    description:
      "Fragrant rice, slow-cooked spices and generous portions.",
    href: "/menu/biryani",
  },

  {
    id: "north-indian",
    name: "North Indian",
    slug: "north-indian",
    description:
      "Rich gravies, fresh breads and comforting Indian favourites.",
    href: "/menu/north-indian",
  },

  {
    id: "asian",
    name: "Asian",
    slug: "asian",
    description:
      "Wok-tossed noodles, rice bowls and bold Asian flavours.",
    href: "/menu/asian",
  },

  {
    id: "burgers",
    name: "Burgers",
    slug: "burgers",
    description:
      "Loaded burgers with juicy fillings and signature sauces.",
    href: "/menu/burgers",
  },

  {
    id: "wraps",
    name: "Rolls & Wraps",
    slug: "wraps",
    description:
      "Flavour-packed fillings wrapped and ready to go.",
    href: "/menu/wraps",
  },
];

export function getCategoryBySlug(slug: string) {
  return categories.find(
    (category) => category.slug === slug
  );
}