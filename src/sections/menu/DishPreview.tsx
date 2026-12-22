import type { SignatureDish } from "@/data/signature-dishes";
export default function DishPreview({ dish }: { dish: SignatureDish }) { return <article className="khana-dish-card"><h2>{dish.name}</h2><p>{dish.description}</p><strong>₹{dish.price}</strong></article>; }
