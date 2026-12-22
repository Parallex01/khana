"use client";

import { useLayoutEffect, useRef } from "react";

import Link from "next/link";

import gsap from "gsap";

import MealBowl from
  "@/components/illustrations/MealBowl";

import { createIngredientAnimation } from
  "@/animations/ingredient.animation";

export default function BuildMealPreview() {
  const sectionRef =
    useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const context = gsap.context(() => {
      createIngredientAnimation(section);
    }, section);

    return () => {
      context.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="khana-build-preview"
      id="build-your-meal"
      aria-labelledby="build-meal-heading"
    >
      {/* =====================================
          LEFT PAPER PANEL
      ===================================== */}

      <div className="khana-build-paper">

        <div className="khana-build-content">

          <h2
            id="build-meal-heading"
            className="khana-build-heading"
          >
            <span>BUILD</span>

            <span>YOUR</span>

            <span className="khana-build-red">
              MEAL.
            </span>
          </h2>

          <p className="khana-build-handwritten">
            Choose. Add. Make it yours.
          </p>

          <p className="khana-build-description">
            Start with your favourite base, load it
            with ingredients you love, and finish
            it with your choice of seasoning.
            Your bowl, your rules.
          </p>

          <Link
            href="/build-your-meal"
            className="khana-build-button"
          >
            CREATE NOW
          </Link>

        </div>

        {/* Torn vertical paper edge */}

        <svg
          className="khana-build-torn-edge"
          viewBox="0 0 36 600"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            fill="currentColor"
            d="
              M0 0
              H22
              L17 19
              L29 39
              L20 61
              L31 83
              L16 106
              L26 128
              L19 151
              L34 176
              L21 198
              L27 221
              L14 246
              L29 270
              L20 294
              L33 316
              L18 341
              L28 366
              L17 389
              L31 414
              L20 438
              L27 461
              L15 486
              L30 510
              L21 535
              L33 559
              L19 580
              L25 600
              H0
              Z
            "
          />
        </svg>

      </div>

      {/* =====================================
          RIGHT ANIMATION PANEL
      ===================================== */}

      <div className="khana-build-visual">

        <div className="khana-build-bowl">

          <MealBowl
            className="khana-meal-bowl-svg"
          />

        </div>

        <div
          className="khana-build-visual-caption"
          aria-hidden="true"
        >
          Made the way you like it.
        </div>

      </div>
    </section>
  );
}