export type CategorySlug =
  | "biryani"
  | "north-indian"
  | "asian"
  | "burgers"
  | "wraps";

export interface Category {
  id: string;
  name: string;
  slug: CategorySlug;
  description: string;
  href: string;
}