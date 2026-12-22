import type { SignatureDish } from "@/data/signature-dishes";
export default function DishDetails({ dish }: { dish: SignatureDish }) { return <div className="khana-detail-description"><p>{dish.description}</p><div className="khana-ingredient-list">{dish.ingredients.map((item) => <span key={item}>{item}</span>)}</div></div>; }
