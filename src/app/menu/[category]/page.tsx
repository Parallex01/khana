import MenuPage from "@/sections/menu/MenuPage";
import { categories } from "@/data/categories";

export function generateStaticParams() {
  return categories.map((category) => ({ category: category.slug }));
}

export default async function Page({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  return <MenuPage category={category} />;
}
