import Link from "next/link";

import FoodIllustration from
  "@/components/illustrations/FoodIllustration";

import TornEdge from
  "@/components/illustrations/TornEdge";

import { categories } from "@/data/categories";

export default function FoodCategories() {
  return (
    <section
      className="khana-food-categories"
      id="food-categories"
      aria-labelledby="food-categories-title"
    >
      {/* Torn upper edge */}

      <TornEdge position="top" />

      <div className="khana-categories-inner">

        {/* Section heading */}

        <header className="khana-categories-header">
          <h2 id="food-categories-title">
            WHAT&apos;S COOKING?
          </h2>
        </header>

        {/* Food category index */}

        <div className="khana-categories-grid">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={category.href}
              className="khana-category-link"
              aria-label={`Explore ${category.name}`}
            >
              <div className="khana-category-art">
                <FoodIllustration
                  category={category.slug}
                  className="khana-category-illustration"
                />
              </div>

              <h3 className="khana-category-name">
                {category.name}
              </h3>
            </Link>
          ))}
        </div>

      </div>

      {/* Torn lower edge */}

      <TornEdge position="bottom" />
    </section>
  );
}