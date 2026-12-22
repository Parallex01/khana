import { notFound } from "next/navigation";
import MenuPage from "@/sections/menu/MenuPage";
import { categories } from "@/data/categories";

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    { category: "biryani" },
    { category: "north-indian" },
    { category: "asian" },
    { category: "burgers" },
    { category: "wraps" },
  ];
}

export default async function Page({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;

  if (!categories.some((item) => item.slug === category)) {
    notFound();
  }

  return <MenuPage category={category} />;
}
