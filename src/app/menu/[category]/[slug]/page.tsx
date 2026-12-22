import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";

import { signatureDishes } from "@/data/signature-dishes";
import DishActions from "@/components/interactive/DishActions";

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    {
      category: "biryani",
      slug: "dum-biryani",
    },
    {
      category: "north-indian",
      slug: "paneer-makhani",
    },
    {
      category: "asian",
      slug: "chilli-garlic-noodles",
    },
    {
      category: "burgers",
      slug: "khana-burger",
    },
    {
      category: "wraps",
      slug: "tandoori-paneer-roll",
    },
  ];
}

export default async function Page({
  params,
}: {
  params: Promise<{
    category: string;
    slug: string;
  }>;
}) {
  const { category, slug } = await params;

  const dish = signatureDishes.find(
    (item) =>
      item.href.replace(/\/$/, "") ===
      `/menu/${category}/${slug}`
  );

  if (!dish) {
    notFound();
  }

  return (
    <main className="khana-detail khana-container">
      <Link
        className="khana-text-link"
        href="/menu/"
      >
        Back to menu
      </Link>

      <div className="khana-detail-grid">
        <Image
          src={dish.image}
          alt={dish.name}
          width={900}
          height={900}
          priority
        />

        <div>
          <h1 className="display-heading">
            {dish.name}
          </h1>

          <p className="khana-detail-description">
            {dish.description}
          </p>

          <h2
            style={{
              fontSize: "18px",
              fontWeight: 700,
              marginTop: "24px",
            }}
          >
            Ingredients
          </h2>

          <div className="khana-ingredient-list">
            {dish.ingredients.map((ingredient) => (
              <span key={ingredient}>
                {ingredient}
              </span>
            ))}
          </div>

          <strong className="khana-detail-price">
            ₹{dish.price}
          </strong>

          <DishActions
            id={dish.id}
            name={dish.name}
            price={dish.price}
            image={dish.image}
          />
        </div>
      </div>
    </main>
  );
}
