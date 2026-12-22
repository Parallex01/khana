import { signatureDishes } from "@/data/signature-dishes";
export const dishes = signatureDishes;
export function getDishBySlug(slug: string) { return dishes.find((dish) => dish.id === slug); }
