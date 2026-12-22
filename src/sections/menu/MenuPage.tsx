
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

import {
  Search,
  ArrowUpRight,
  X,
  Flame,
} from "lucide-react";

import { categories } from "@/data/categories";
import { signatureDishes } from "@/data/signature-dishes";

import MenuCard from "./MenuCard";
import styles from "./menu.module.css";

interface MenuPageProps {
  category?: string;
}

export default function MenuPage({
  category,
}: MenuPageProps) {
  const [activeCategory, setActiveCategory] =
    useState(category ?? "all");

  const [search, setSearch] = useState("");

  const filteredDishes = useMemo(() => {
    const currentCategory = categories.find(
      (item) => item.slug === activeCategory
    );

    const query = search.trim().toLowerCase();

    return signatureDishes.filter((dish) => {
      const matchesCategory =
        activeCategory === "all" ||
        dish.category.toLowerCase() ===
          currentCategory?.name.toLowerCase();

      const matchesSearch =
        !query ||
        [
          dish.name,
          dish.category,
          dish.description,
          ...dish.ingredients,
        ]
          .join(" ")
          .toLowerCase()
          .includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  return (
    <main className={styles.page}>
      {/* ============================
          MENU HEADER
      ============================ */}

      <header className={styles.header}>
        <div className={styles.container}>
          <div className={styles.headerLayout}>
            <div>
              <div className={styles.eyebrow}>
                <span className={styles.redDot} />
                THE KHANA MENU
                <span className={styles.eyebrowLine} />
                01
              </div>

              <h1 className={styles.heading}>
                GOOD FOOD.
                <span>NO NONSENSE.</span>
              </h1>

              <p className={styles.intro}>
                Comfort food. Bold flavours.
                Straight from our kitchen to yours.
              </p>
            </div>

            <div className={styles.headerAside}>
              <div className={styles.freshStamp}>
                <Flame size={24} strokeWidth={1.5} />

                <div>
                  <strong>MADE FRESH.</strong>
                  <small>PACKED WITH FLAVOUR.</small>
                </div>
              </div>

              <Link
                href="/build-your-meal"
                className={styles.builderLink}
              >
                CREATE YOUR OWN MEAL
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* ============================
          STICKY CATEGORY BAR
      ============================ */}

      <div className={styles.toolbar}>
        <div
          className={`${styles.container} ${styles.toolbarInner}`}
        >
          <nav
            className={styles.categories}
            aria-label="Menu categories"
          >
            <button
              type="button"
              aria-pressed={activeCategory === "all"}
              className={
                activeCategory === "all"
                  ? styles.categoryActive
                  : styles.categoryButton
              }
              onClick={() => setActiveCategory("all")}
            >
              ALL DISHES
            </button>

            {categories.map((item) => (
              <button
                type="button"
                key={item.id}
                aria-pressed={
                  activeCategory === item.slug
                }
                className={
                  activeCategory === item.slug
                    ? styles.categoryActive
                    : styles.categoryButton
                }
                onClick={() =>
                  setActiveCategory(item.slug)
                }
              >
                {item.name}
              </button>
            ))}
          </nav>

          <div className={styles.search}>
            <Search size={18} strokeWidth={1.7} />

            <input
              type="search"
              aria-label="Search dishes"
              placeholder="Find your favourite..."
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
            />

            {search && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setSearch("")}
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ============================
          DISH COLLECTION
      ============================ */}

      <section className={styles.collection}>
        <div className={styles.container}>
          <div className={styles.collectionHeader}>
            <div>
              <p className={styles.collectionEyebrow}>
                EXPLORE THE MENU
              </p>

              <h2>
                {activeCategory === "all"
                  ? "THE GOOD STUFF."
                  : categories.find(
                      (item) =>
                        item.slug === activeCategory
                    )?.name ?? "OUR DISHES"}
              </h2>
            </div>

            <span
              className={styles.dishCount}
              aria-live="polite"
            >
              {String(filteredDishes.length).padStart(
                2,
                "0"
              )}{" "}
              DISHES
            </span>
          </div>

          {filteredDishes.length > 0 ? (
            <div className={styles.grid}>
              {filteredDishes.map((dish, index) => (
                <MenuCard
                  key={dish.id}
                  dish={dish}
                  index={index}
                />
              ))}
            </div>
          ) : (
            <div className={styles.empty}>
              <Search size={42} strokeWidth={1} />

              <h2>NOTHING ON THE MENU?</h2>

              <p>
                Try another category or search for
                something different.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setActiveCategory("all");
                }}
              >
                EXPLORE ALL DISHES
              </button>
            </div>
          )}

          {/* CUSTOM MEAL CTA */}

          <div className={styles.customMeal}>
            <div>
              <p>YOUR FOOD. YOUR RULES.</p>

              <h2>NOT QUITE WHAT YOU CRAVE?</h2>

              <span>
                Step inside our interactive kitchen
                and build your own meal.
              </span>
            </div>

            <Link href="/build-your-meal">
              BUILD YOUR MEAL
              <ArrowUpRight size={22} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
