import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { signatureDishes } from "@/data/signature-dishes";
import DishActions from "@/components/interactive/DishActions";

export function generateStaticParams() {
  return signatureDishes.map((dish) => ({ category: dish.category.toLowerCase().replace(/\s+/g, "-"), slug: dish.id }));
}

export default async function Page({ params }: { params: Promise<{ category: string; slug: string }> }) {
  const { slug } = await params;
  const dish = signatureDishes.find((item) => item.id === slug);
  if (!dish) notFound();
  return <main className="khana-detail khana-container"><Link className="khana-text-link" href="/menu">← BACK TO MENU</Link><div className="khana-detail-grid"><Image src={dish.image} alt={dish.name} width={900} height={900} priority /><div><p className="khana-page-eyebrow">{dish.category}</p><h1 className="display-heading">{dish.name}</h1><p className="khana-detail-description">{dish.description}</p><div className="khana-ingredient-list">{dish.ingredients.map((item) => <span key={item}>{item}</span>)}</div><strong className="khana-detail-price">₹{dish.price}</strong><DishActions id={dish.id} name={dish.name} price={dish.price} image={dish.image} /></div></div></main>;
}
