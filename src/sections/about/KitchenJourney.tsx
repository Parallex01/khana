
"use client";

import { useState } from "react";

import {
  ArrowLeft,
  ArrowRight,
  Check,
} from "lucide-react";

import ServingCloche from "@/components/illustrations/ServingCloche";
import TakeawayBag from "@/components/illustrations/TakeawayBag";
import DeliveryScooter from "@/components/illustrations/DeliveryScooter";
import AnimatedSteam from "@/components/illustrations/AnimatedSteam";

import styles from "./about.module.css";

const stages = [
  {
    number: "01",
    label: "PREPARATION",
    title: "IT STARTS WITH THE GOOD STUFF.",
    description:
      "Every great meal begins with its ingredients. Thoughtful combinations, balanced seasoning and preparation that brings out the best in every bite.",
    details: [
      "Thoughtful ingredient combinations",
      "Balanced seasoning",
      "Prepared with intention",
    ],
    note: "Good food begins here.",
  },
  {
    number: "02",
    label: "COOKING",
    title: "TURN UP THE HEAT.",
    description:
      "This is where everything comes together. Bold spices, comforting flavours and the unmistakable warmth of food made with care.",
    details: [
      "Layered flavours",
      "Small-batch preparation",
      "Cooked to order",
    ],
    note: "A little heat never hurt.",
  },
  {
    number: "03",
    label: "PACKAGING",
    title: "GOOD FOOD. GOOD PACKAGING.",
    description:
      "A meal should be just as enjoyable when you open the box as it was when it left the kitchen. We pack with the journey in mind.",
    details: [
      "Thoughtfully packed",
      "Designed for convenience",
      "Ready for the journey",
    ],
    note: "Packed with a little love.",
  },
  {
    number: "04",
    label: "DELIVERY",
    title: "FROM OUR KITCHEN TO YOUR DOOR.",
    description:
      "Your favourite food, without the unnecessary fuss. From the kitchen to your doorstep, the experience is designed to be simple.",
    details: [
      "Convenient ordering",
      "Ready to travel",
      "Comfort at your doorstep",
    ],
    note: "See you at the door!",
  },
];

function PreparationIllustration() {
  return (
    <svg
      viewBox="0 0 420 300"
      fill="none"
      aria-hidden="true"
      className={styles.preparationArt}
    >
      <g
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Chopping board */}

        <rect
          x="55"
          y="75"
          width="310"
          height="190"
          rx="15"
        />

        <rect
          x="68"
          y="88"
          width="284"
          height="164"
          rx="9"
          strokeOpacity=".2"
        />

        <circle cx="335" cy="104" r="7" />

        {/* Tomato slices */}

        <g className={styles.prepTomatoes}>
          {[0, 1, 2].map((index) => (
            <g
              key={index}
              transform={`translate(${95 + index * 45} 205)`}
              stroke="#D10D14"
            >
              <circle r="20" />
              <circle r="14" />

              <path d="M-9 0H9M0-9V9" />

              <path d="M-7-7L7 7M7-7L-7 7" />
            </g>
          ))}
        </g>

        {/* Paneer cubes */}

        <g stroke="#D10D14">
          <path d="M245 190L265 180L285 190L265 200Z" />
          <path d="M245 190V215L265 225L285 215V190" />
          <path d="M265 200V225" />

          <path d="M290 205L308 196L326 205L308 214Z" />
          <path d="M290 205V225L308 234L326 225V205" />
          <path d="M308 214V234" />
        </g>

        {/* Animated knife */}

        <g className={styles.prepKnife}>
          <path
            d="
              M90 120
              L235 95
              L247 130
              L100 155
              Q83 150 90 120Z
            "
            fill="#F5F5F5"
          />

          <path
            d="
              M235 95
              L310 81
              Q326 80 330 94
              Q334 109 320 114
              L247 130Z
            "
            fill="#101010"
          />

          <circle
            cx="275"
            cy="105"
            r="3"
            fill="#F5F5F5"
            stroke="none"
          />

          <circle
            cx="309"
            cy="98"
            r="3"
            fill="#F5F5F5"
            stroke="none"
          />
        </g>

        {/* Board detail */}

        <path
          d="M80 240H125M285 240H335"
          strokeOpacity=".3"
        />
      </g>
    </svg>
  );
}

export default function KitchenJourney() {
  const [activeStage, setActiveStage] =
    useState(0);

  const stage = stages[activeStage];

  function previousStage() {
    setActiveStage(
      (previous) =>
        (previous - 1 + stages.length) %
        stages.length
    );
  }

  function nextStage() {
    setActiveStage(
      (previous) =>
        (previous + 1) % stages.length
    );
  }

  return (
    <section className={styles.journey}>
      <div className={styles.container}>
        <div className={styles.journeyHeader}>
          <div>
            <p className={styles.eyebrow}>
              03 / THE KHANA JOURNEY
            </p>

            <h2 className={styles.sectionTitle}>
              FROM FIRE TO
              <span> YOUR DOOR.</span>
            </h2>
          </div>

          <p>
            Four simple stages.
            <br />
            One very good meal.
          </p>
        </div>

        {/* STAGE SELECTOR */}

        <div
          className={styles.stageNavigation}
          aria-label="Kitchen preparation stages"
        >
          {stages.map((item, index) => (
            <button
              type="button"
              key={item.number}
              aria-pressed={activeStage === index}
              className={
                activeStage === index
                  ? styles.stageActive
                  : styles.stageButton
              }
              onClick={() =>
                setActiveStage(index)
              }
            >
              <span>{item.number}</span>
              <strong>{item.label}</strong>
            </button>
          ))}
        </div>

        {/* INTERACTIVE WORKSPACE */}

        <div className={styles.journeyWorkspace}>
          <div className={styles.journeyVisual}>
            <div className={styles.visualTop}>
              <span>
                KITCHEN STAGE / {stage.number}
              </span>

              <span className={styles.live}>
                <i />
                IN THE KITCHEN
              </span>
            </div>

            <div
              className={styles.visualCenter}
              key={activeStage}
            >
              <span
                className={styles.visualNumber}
                aria-hidden="true"
              >
                {stage.number}
              </span>

              <div className={styles.visualOrbit} />

              {activeStage === 0 && (
                <PreparationIllustration />
              )}

              {activeStage === 1 && (
                <div className={styles.cookingArt}>
                  <AnimatedSteam
                    className={styles.cookingSteam}
                  />

                  <ServingCloche
                    className={styles.cloche}
                  />
                </div>
              )}

              {activeStage === 2 && (
                <TakeawayBag
                  className={styles.packagingArt}
                />
              )}

              {activeStage === 3 && (
                <div className={styles.deliveryArt}>
                  <div className={styles.speedLines}>
                    <i />
                    <i />
                    <i />
                  </div>

                  <DeliveryScooter
                    className={styles.scooter}
                  />

                  <div className={styles.road} />
                </div>
              )}
            </div>

            <span className={styles.visualNote}>
              {stage.note}
            </span>
          </div>

          {/* STAGE CONTENT */}

          <div className={styles.journeyContent}>
            <div
              key={activeStage}
              className={styles.stageContent}
              aria-live="polite"
            >
              <span className={styles.stageIndex}>
                STAGE {stage.number} / 04
              </span>

              <h3>{stage.title}</h3>

              <p>{stage.description}</p>

              <div className={styles.stageDetails}>
                {stage.details.map((detail) => (
                  <div key={detail}>
                    <Check
                      size={17}
                      strokeWidth={2}
                    />

                    <span>{detail}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.journeyControls}>
              <div className={styles.progress}>
                {stages.map((item, index) => (
                  <span
                    key={item.number}
                    className={
                      index <= activeStage
                        ? styles.progressActive
                        : styles.progressInactive
                    }
                  />
                ))}
              </div>

              <div className={styles.arrowButtons}>
                <button
                  type="button"
                  aria-label="Previous stage"
                  onClick={previousStage}
                >
                  <ArrowLeft size={22} />
                </button>

                <button
                  type="button"
                  aria-label="Next stage"
                  onClick={nextStage}
                >
                  <ArrowRight size={22} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
