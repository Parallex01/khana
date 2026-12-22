import { signatureDishes } from "@/data/signature-dishes";
export default function DishList() { return <div className="khana-dish-grid">{signatureDishes.map((dish) => <article className="khana-dish-card" key={dish.id}><h2>{dish.name}</h2><strong>₹{dish.price}</strong></article>)}</div>; }
