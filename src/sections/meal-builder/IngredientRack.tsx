import { ingredients } from "@/data/ingredients";
export default function IngredientRack() { return <div className="ingredient-list">{ingredients.map((ingredient) => <span className="ingredient-tile" key={ingredient.id}>{ingredient.emoji} {ingredient.name}</span>)}</div>; }
