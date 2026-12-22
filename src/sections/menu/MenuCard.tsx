
"use client";

import type { CSSProperties } from "react";

import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  Layers3,
} from "lucide-react";

import DishActions from "@/components/interactive/DishActions";

import type { SignatureDish } from "@/data/signature-dishes";

import styles from "./menu.module.css";

interface MenuCardProps {
  dish: SignatureDish;
  index: number;
}

export default function MenuCard({
  dish,
  index,
}: MenuCardProps) {
  return (
    <article
      className={styles.card}
      style={
        {
          "--card-delay": `${Math.min(index, 8) * 65}ms`,
        } as CSSProperties
      }
    >
      {/* ============================
          FOOD VISUAL
      ============================ */}

      <div className={styles.visual}>
        <span
          className={styles.cardNumber}
          aria-hidden="true"
        >
          {String(index + 1).padStart(2, "0")}
        </span>

        <span className={styles.categoryTag}>
          {dish.category}
        </span>

        <Link
          href={dish.href}
          className={styles.imageLink}
          aria-label={`View ${dish.name}`}
        >
          <div className={styles.foodHalo} />

          <div className={styles.foodShadow} />

          <Image
            src={dish.image}
            alt={dish.name}
            width={700}
            height={700}
            priority={index < 3}
            sizes="
              (max-width: 600px) 90vw,
              (max-width: 1000px) 45vw,
              30vw
            "
            className={styles.foodImage}
          />
        </Link>

        <div className={styles.visualHint}>
          <Layers3 size={15} />
          EXPLORE INGREDIENTS
        </div>

        {/* INGREDIENT REVEAL */}

        <div className={styles.ingredientReveal}>
          <div className={styles.ingredientHeading}>
            <Layers3 size={17} />

            <span>WHAT'S INSIDE</span>
          </div>

          <div className={styles.ingredientTags}>
            {dish.ingredients.map((ingredient) => (
              <span key={ingredient}>
                {ingredient}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ============================
          DISH INFORMATION
      ============================ */}

      <div className={styles.cardBody}>
        <div className={styles.cardHeading}>
          <Link href={dish.href}>
            <h3>{dish.name}</h3>
          </Link>

          <strong className={styles.price}>
            ₹{dish.price}
          </strong>
        </div>

        <p className={styles.description}>
          {dish.description}
        </p>

        <div className={styles.cardFooter}>
          <Link
            href={dish.href}
            className={styles.detailsLink}
          >
            VIEW DISH
            <ArrowUpRight size={17} />
          </Link>

          <div className={styles.cardActions}>
            <DishActions
              id={dish.id}
              name={dish.name}
              price={dish.price}
              image={dish.image}
            />
          </div>
        </div>
      </div>
    </article>
  );
}
