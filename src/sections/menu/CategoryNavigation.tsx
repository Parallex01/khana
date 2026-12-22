import Link from "next/link";
import { categories } from "@/data/categories";
export default function CategoryNavigation() { return <nav className="khana-category-pills" aria-label="Categories">{categories.map((category) => <Link href={category.href} key={category.id}>{category.name}</Link>)}</nav>; }
