import type { Ingredient } from "@/types/ingredient";

export const ingredients: Ingredient[] = [
  { id: "basmati", name: "Basmati rice", shortName: "Rice", kind: "base", price: 79, color: "#f4d9a2", emoji: "🍚", description: "Steamed, fragrant basmati" },
  { id: "noodles", name: "Wok noodles", shortName: "Noodles", kind: "base", price: 89, color: "#f2b24d", emoji: "🍜", description: "Springy noodles for a good toss" },
  { id: "paneer", name: "Tandoori paneer", shortName: "Paneer", kind: "protein", price: 119, color: "#e66b38", emoji: "🧀", description: "Smoky, charred and soft" },
  { id: "chicken", name: "Khana chicken", shortName: "Chicken", kind: "protein", price: 139, color: "#bf382f", emoji: "🍗", description: "Slow-cooked and spiced" },
  { id: "greens", name: "Crunchy greens", shortName: "Greens", kind: "topping", price: 39, color: "#6c973b", emoji: "🥬", description: "Fresh lettuce and herbs" },
  { id: "onions", name: "Crispy onions", shortName: "Onions", kind: "topping", price: 29, color: "#e3a04c", emoji: "🧅", description: "Golden and properly crisp" },
  { id: "makhani", name: "Makhani sauce", shortName: "Makhani", kind: "sauce", price: 49, color: "#d14d29", emoji: "🥣", description: "Tomato, butter and warmth" },
  { id: "chilli", name: "Chilli garlic", shortName: "Chilli", kind: "sauce", price: 39, color: "#9e1c20", emoji: "🌶️", description: "Bright heat and roasted garlic" },
];

export function getIngredient(id: string) {
  return ingredients.find((ingredient) => ingredient.id === id);
}

