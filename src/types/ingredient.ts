export type IngredientKind = "base" | "protein" | "topping" | "sauce";

export interface Ingredient {
  id: string;
  name: string;
  shortName: string;
  kind: IngredientKind;
  price: number;
  color: string;
  emoji: string;
  description: string;
}

