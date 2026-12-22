
"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";

import { ingredients } from "@/data/ingredients";
import { seasonings } from "@/data/seasonings";

import { useCartStore } from "@/store/cart.store";
import { useMealBuilderStore } from "@/store/meal-builder.store";

import styles from "./kitchen.module.css";

/* =========================================
   CLIENT-SIDE 3D CANVAS
========================================= */

const KitchenCanvas = dynamic(
  () =>
    import(
      "@/components/three/KitchenCanvas"
    ),
  {
    ssr: false,

    loading: () => (
      <div className={styles.loading}>
        Preparing the kitchen...
      </div>
    ),
  }
);

/* =========================================
   MEAL BUILDER PAGE
========================================= */

export default function MealBuilderPage() {
  const {
    selectedIds,
    addIngredient,
    removeIngredient,
    reset,
  } = useMealBuilderStore();

  const addItem = useCartStore(
    (state) => state.addItem
  );

  const [seasoning, setSeasoning] =
    useState<string | null>(null);

  const [large, setLarge] =
    useState(false);

  const [added, setAdded] =
    useState(false);

  /* SELECTED INGREDIENTS */

  const selected = selectedIds.flatMap(
    (id) =>
      ingredients.filter(
        (ingredient) =>
          ingredient.id === id
      )
  );

  const spice = seasonings.find(
    (item) => item.id === seasoning
  );

  /* TOTAL PRICE */

  const total =
    selected.reduce(
      (sum, item) => sum + item.price,
      0
    ) + (spice?.price ?? 0);

  /* ADD INGREDIENT */

  function add(id: string) {
    if (
      ingredients.some(
        (ingredient) =>
          ingredient.id === id
      )
    ) {
      addIngredient(id);
      setAdded(false);
    }
  }

  /* RESET KITCHEN */

  function resetKitchen() {
    reset();
    setSeasoning(null);
    setLarge(false);
    setAdded(false);
  }

  /* ADD TO CART */

  function checkout() {
    if (!selected.length || added) {
      return;
    }

    addItem({
      id: `meal-${[...selectedIds]
        .sort()
        .join("-")}-${
        seasoning ?? "plain"
      }-${large ? "large" : "classic"}`,

      name: "Your KHANA bowl",

      price: total,

      meta: [
        large
          ? "Large bowl"
          : "Classic bowl",

        ...selected.map(
          (item) => item.shortName
        ),

        ...(spice ? [spice.name] : []),
      ].join(" / "),
    });

    setAdded(true);
  }

  return (
    <main className={styles.page}>
      {/* PAGE HEADER */}

      <header className={styles.header}>
        <div>
          <span className={styles.eyebrow}>
            THE KHANA KITCHEN / 01
          </span>

          <h1>BUILD YOUR BOWL.</h1>

          <p>
            Your ingredients. Your flavours.
            Your rules.
          </p>
        </div>

        <button
          type="button"
          onClick={resetKitchen}
        >
          RESET KITCHEN
        </button>
      </header>

      {/* MAIN WORKSPACE */}

      <div className={styles.layout}>
        <section className={styles.station}>
          {/* BOWL SELECTION */}

          <div className={styles.tools}>
            <span>CHOOSE YOUR BOWL</span>

            <button
              type="button"
              aria-pressed={!large}
              onClick={() => {
                setLarge(false);
                setAdded(false);
              }}
            >
              CLASSIC
            </button>

            <button
              type="button"
              aria-pressed={large}
              onClick={() => {
                setLarge(true);
                setAdded(false);
              }}
            >
              LARGE
            </button>
          </div>

          {/* 3D KITCHEN */}

          <div
            className={styles.canvas}
            onDragOver={(event) => {
              event.preventDefault();
            }}
            onDrop={(event) => {
              event.preventDefault();

              add(
                event.dataTransfer.getData(
                  "text/plain"
                )
              );
            }}
          >
            <KitchenCanvas
              ingredients={ingredients}
              selected={selected}
              seasoning={seasoning}
              large={large}
              onAdd={add}
            />

            <div
              className={styles.liveIndicator}
            >
              <span />
              LIVE KITCHEN
            </div>

            <div
              className={styles.instruction}
            >
              Pick ingredients from the
              trays or drag them into
              your workspace.
            </div>
          </div>

          {/* INGREDIENT CONTROLS */}

          <div
            className={styles.ingredients}
          >
            {ingredients.map((item) => (
              <button
                type="button"
                key={item.id}
                draggable
                onDragStart={(event) => {
                  event.dataTransfer.setData(
                    "text/plain",
                    item.id
                  );
                }}
                onClick={() => add(item.id)}
                aria-pressed={
                  selectedIds.includes(
                    item.id
                  )
                }
              >
                <strong>{item.name}</strong>

                <span>₹{item.price}</span>
              </button>
            ))}
          </div>
        </section>

        {/* ORDER RECEIPT */}

        <aside className={styles.receipt}>
          <span
            className={styles.receiptBrand}
          >
            KHANA / KITCHEN TICKET
          </span>

          <h2>YOUR ORDER</h2>

          <div className={styles.lines}>
            {!selected.length && (
              <p>
                Your bowl is empty.
                Start adding ingredients.
              </p>
            )}

            {selected.map((item) => (
              <div key={item.id}>
                <span>{item.name}</span>

                <span>
                  ₹{item.price}

                  <button
                    type="button"
                    aria-label={`Remove ${item.name}`}
                    onClick={() => {
                      removeIngredient(
                        item.id
                      );

                      setAdded(false);
                    }}
                  >
                    ×
                  </button>
                </span>
              </div>
            ))}
          </div>

          {/* SEASONINGS */}

          <h3>FINISH WITH SEASONING</h3>

          {seasonings.map((item) => (
            <button
              type="button"
              className={styles.season}
              key={item.id}
              aria-pressed={
                seasoning === item.id
              }
              onClick={() => {
                setSeasoning(
                  seasoning === item.id
                    ? null
                    : item.id
                );

                setAdded(false);
              }}
            >
              {item.name}

              <span>₹{item.price}</span>
            </button>
          ))}

          {/* TOTAL */}

          <div className={styles.total}>
            <span>TOTAL</span>

            <strong>₹{total}</strong>
          </div>

          {/* ADD TO CART */}

          <button
            type="button"
            className={styles.order}
            disabled={
              !selected.length || added
            }
            onClick={checkout}
          >
            {added
              ? "ADDED TO BAG"
              : "ADD THIS BOWL"}
          </button>

          {added && (
            <Link href="/cart">
              VIEW YOUR BAG
            </Link>
          )}

          <p className={styles.receiptNote}>
            Made fresh. Packed with care.
            Delivered with love.
          </p>
        </aside>
      </div>
    </main>
  );
}
