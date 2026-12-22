"use client";

import {
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import Link from "next/link";

import Image from "next/image";

import gsap from "gsap";

import { signatureDishes } from
  "@/data/signature-dishes";

import { animateSignatureDish } from
  "@/animations/signature.animation";

export default function SignatureDishes() {
  const [activeIndex, setActiveIndex] =
    useState(0);

  const previousIndex = useRef(0);

  const sectionRef =
    useRef<HTMLElement>(null);

  const detailsRef =
    useRef<HTMLDivElement>(null);

  const plateRefs =
    useRef<(HTMLDivElement | null)[]>([]);

  const timelineRef =
    useRef<gsap.core.Timeline | null>(null);

  const activeDish =
    signatureDishes[activeIndex];

  /* =====================================
     INITIAL PLATE SETUP
  ===================================== */

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      const plates = plateRefs.current;

      plates.forEach((plate, index) => {
        if (!plate) return;

        gsap.set(plate, {
          autoAlpha: index === 0 ? 1 : 0,

          x: 0,

          y: 0,

          rotation: 0,

          scale: 1,

          zIndex: index === 0 ? 2 : 0,
        });
      });
    }, sectionRef);

    return () => {
      context.revert();
    };
  }, []);

  /* =====================================
     DISH TRANSITION
  ===================================== */

  useLayoutEffect(() => {
    if (
      previousIndex.current === activeIndex
    ) {
      return;
    }

    timelineRef.current?.kill();

    const plates =
      plateRefs.current.filter(
        (
          plate
        ): plate is HTMLDivElement =>
          plate !== null
      );

    timelineRef.current =
      animateSignatureDish(
        plates,
        activeIndex,
        previousIndex.current,
        detailsRef.current
      );

    previousIndex.current = activeIndex;

    return () => {
      timelineRef.current?.kill();
    };
  }, [activeIndex]);

  /* =====================================
     SELECT DISH
  ===================================== */

  function selectDish(index: number) {
    setActiveIndex(index);
  }

  function nextDish() {
    setActiveIndex(
      (current) =>
        (current + 1) %
        signatureDishes.length
    );
  }

  function previousDish() {
    setActiveIndex(
      (current) =>
        (
          current -
          1 +
          signatureDishes.length
        ) % signatureDishes.length
    );
  }

  return (
    <section
      ref={sectionRef}
      className="khana-signature"
      aria-labelledby="signature-heading"
    >
      {/* =================================
          SECTION HEADING
      ================================= */}

      <header className="khana-signature-header">

        <h2
          id="signature-heading"
          className="khana-signature-heading"
        >
          HOUSE FAVOURITES.
        </h2>

        <svg
          viewBox="0 0 800 35"
          className="khana-signature-underline"
          aria-hidden="true"
        >
          <path
            d="
              M5 25
              Q400 -12 795 20
              Q400 2 5 32
              Z
            "
            fill="#D10D14"
          />
        </svg>

      </header>

      {/* =================================
          MAIN MENU LAYOUT
      ================================= */}

      <div className="khana-signature-layout">

        {/* DISH SELECTION */}

        <div
          className="khana-signature-menu"
          aria-label="Select a signature dish"
        >

          {signatureDishes.map(
            (dish, index) => (
              <button
                key={dish.id}
                type="button"
                onPointerEnter={(event) => {
                  if (
                    event.pointerType === "mouse"
                  ) {
                    selectDish(index);
                  }
                }}
                onClick={() =>
                  selectDish(index)
                }
                aria-pressed={
                  activeIndex === index
                }
                className={`
                  khana-signature-menu-item

                  ${
                    activeIndex === index
                      ? "is-active"
                      : ""
                  }
                `}
              >
                <span>
                  {dish.displayName}
                </span>

                <span
                  className="
                    khana-signature-menu-price
                  "
                >
                  ₹{dish.price}
                </span>

              </button>
            )
          )}

          <Link
            href="/menu"
            className="khana-signature-full-menu"
          >
            VIEW FULL MENU
          </Link>

        </div>

        {/* =================================
            FOOD TURNTABLE
        ================================= */}

        <div className="khana-signature-stage">

          <div
            className="khana-turntable"
            aria-hidden="true"
          >
            <div className="khana-turntable-ring" />

            <div className="khana-turntable-inner" />

            <svg
              viewBox="0 0 500 500"
              className="khana-turntable-marks"
            >
              {Array.from(
                { length: 36 },
                (_, index) => (
                  <line
                    key={index}
                    x1="250"
                    y1="7"
                    x2="250"
                    y2={
                      index % 3 === 0
                        ? "23"
                        : "15"
                    }
                    transform={`
                      rotate(
                        ${index * 10}
                        250
                        250
                      )
                    `}
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                )
              )}
            </svg>

          </div>

          {/* ALL DISH PHOTOGRAPHS */}

          <div className="khana-signature-plates">

            {signatureDishes.map(
              (dish, index) => (
                <div
                  key={dish.id}
                  ref={(element) => {
                    plateRefs.current[index] =
                      element;
                  }}
                  className="
                    khana-signature-plate
                  "
                  aria-hidden={
                    activeIndex !== index
                  }
                  style={{
                    visibility:
                      index === 0
                        ? "visible"
                        : "hidden",
                  }}
                >
                  <Image
                    src={dish.image}
                    alt={dish.name}
                    width={900}
                    height={900}
                    sizes="
                      (max-width: 650px) 90vw,
                      (max-width: 1024px) 60vw,
                      42vw
                    "
                    className="
                      khana-signature-food-image
                    "
                    loading="eager"
                    draggable={false}
                  />
                </div>
              )
            )}

          </div>

        </div>

        {/* =================================
            ACTIVE DISH INFORMATION
        ================================= */}

        <div
          ref={detailsRef}
          className="khana-signature-details"
        >

          <p
            className="
              khana-signature-handwritten
            "
          >
            Straight from our kitchen.
          </p>

          <h3
            className="
              khana-signature-dish-name
            "
          >
            {activeDish.name}
          </h3>

          <p
            className="
              khana-signature-description
            "
          >
            {activeDish.description}
          </p>

          <div
            className="
              khana-signature-ingredients
            "
          >
            {activeDish.ingredients.map(
              (ingredient) => (
                <span key={ingredient}>
                  {ingredient}
                </span>
              )
            )}
          </div>

          <div
            className="
              khana-signature-order-price
            "
          >
            ₹{activeDish.price}
          </div>

          <Link
            href={activeDish.href}
            className="
              khana-signature-order-button
            "
          >
            ORDER NOW
          </Link>

          {/* MOBILE CONTROLS */}

          <div
            className="
              khana-signature-mobile-controls
            "
          >
            <button
              type="button"
              onClick={previousDish}
            >
              PREVIOUS
            </button>

            <button
              type="button"
              onClick={nextDish}
            >
              NEXT DISH
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}