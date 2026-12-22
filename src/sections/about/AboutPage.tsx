
import Link from "next/link";

import {
  ArrowUpRight,
  ArrowDown,
  Asterisk,
} from "lucide-react";

import AnimatedSteam from "@/components/illustrations/AnimatedSteam";

import KitchenJourney from "./KitchenJourney";
import styles from "./about.module.css";

const principles = [
  {
    number: "01",
    title: "FLAVOUR FIRST.",
    description:
      "Layered spices, proper seasoning and sauces worth finishing. Every ingredient has a reason to be there.",
  },
  {
    number: "02",
    title: "MADE TO ORDER.",
    description:
      "Food prepared with intention, cooked in small batches and packed with care.",
  },
  {
    number: "03",
    title: "ZERO FUSS.",
    description:
      "Clear menus, easy ordering and comforting food without unnecessary complications.",
  },
];

const marqueeWords = [
  "FLAVOUR FIRST",
  "MADE TO ORDER",
  "GOOD FOOD",
  "ZERO BORING BITES",
  "PACKED WITH CARE",
];

export default function AboutPage() {
  return (
    <main className={styles.page}>
      {/* ============================
          ABOUT HERO
      ============================ */}

      <section className={styles.hero}>
        <div className={styles.container}>
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}>
                <span className={styles.dot} />
                01 / BEHIND THE FOOD
              </p>

              <h1 className={styles.heroTitle}>
                GOOD FOOD.
                <span>GOOD MOOD.</span>
                ZERO FUSS.
              </h1>

              <p className={styles.heroDescription}>
                KHANA is a cloud kitchen built around
                generous portions, bold flavours and
                the simple joy of eating something
                made well.
              </p>

              <div className={styles.heroActions}>
                <Link
                  href="/menu"
                  className={styles.primaryButton}
                >
                  EXPLORE THE MENU
                  <ArrowUpRight size={20} />
                </Link>

                <a
                  href="#our-story"
                  className={styles.storyLink}
                >
                  OUR STORY
                  <ArrowDown size={17} />
                </a>
              </div>
            </div>

            {/* ANIMATED WOK ILLUSTRATION */}

            <div className={styles.heroArtwork}>
              <div className={styles.artworkTop}>
                <span>THE KHANA KITCHEN</span>
                <span>FIG. 01</span>
              </div>

              <div className={styles.artworkCenter}>
                <div className={styles.orbitOuter} />
                <div className={styles.orbitInner} />

                <AnimatedSteam
                  className={styles.heroSteam}
                />

                <svg
                  viewBox="0 0 420 300"
                  fill="none"
                  className={styles.wok}
                  aria-hidden="true"
                >
                  {/* Food inside the wok */}

                  <g
                    className={styles.wokFood}
                    stroke="#D10D14"
                    strokeWidth="3"
                    strokeLinecap="round"
                  >
                    <path d="M110 143Q130 105 150 140" />
                    <path d="M145 137Q170 98 192 139" />
                    <path d="M185 137Q210 110 230 142" />
                    <path d="M220 143Q245 100 270 142" />

                    <rect
                      x="135"
                      y="113"
                      width="20"
                      height="20"
                      rx="3"
                      transform="rotate(-15 135 113)"
                    />

                    <rect
                      x="230"
                      y="115"
                      width="22"
                      height="22"
                      rx="3"
                      transform="rotate(18 230 115)"
                    />

                    <path d="M170 121L180 108" />
                    <path d="M207 120L215 105" />
                  </g>

                  {/* Wok body */}

                  <g
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path
                      d="
                        M45 150
                        Q75 240 190 240
                        Q305 240 335 150
                      "
                    />

                    <ellipse
                      cx="190"
                      cy="150"
                      rx="145"
                      ry="26"
                    />

                    <path d="M65 175Q190 220 315 175" />

                    {/* Handle */}

                    <path
                      d="
                        M332 145
                        L390 115
                        Q405 110 407 122
                        L345 165
                      "
                    />

                    {/* Reflection */}

                    <path d="M87 186Q110 210 145 215" />

                    <path d="M110 252H270" />
                  </g>

                  {/* Brand */}

                  <text
                    x="190"
                    y="201"
                    textAnchor="middle"
                    fill="currentColor"
                    fontSize="32"
                    fontWeight="900"
                    fontFamily="Arial, sans-serif"
                  >
                    KHANA
                  </text>

                  {/* Flame */}

                  <g
                    className={styles.flames}
                    stroke="#D10D14"
                    strokeWidth="3"
                    strokeLinecap="round"
                  >
                    <path d="M145 282Q130 266 151 251Q146 270 160 282" />
                    <path d="M178 282Q160 260 190 244Q180 268 198 282" />
                    <path d="M215 282Q205 265 225 250Q218 271 235 282" />
                  </g>
                </svg>

                <span className={styles.artworkNote}>
                  A little heat.
                  <br />
                  A lot of heart.
                </span>

                <Asterisk
                  className={styles.artworkStar}
                  size={48}
                  strokeWidth={1.5}
                />
              </div>

              <div className={styles.artworkBottom}>
                <span>COOKED WITH INTENTION</span>
                <span>EST. FOR THE HUNGRY</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================
          BRAND MARQUEE
      ============================ */}

      <div
        className={styles.marquee}
        aria-hidden="true"
      >
        <div className={styles.marqueeTrack}>
          {[0, 1].map((group) => (
            <div
              className={styles.marqueeGroup}
              key={group}
            >
              {marqueeWords.map((word) => (
                <div
                  className={styles.marqueeItem}
                  key={word}
                >
                  <span>{word}</span>
                  <Asterisk size={27} />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ============================
          OUR STORY
      ============================ */}

      <section
        id="our-story"
        className={styles.story}
      >
        <div className={styles.container}>
          <div className={styles.storyGrid}>
            <div>
              <p className={styles.eyebrow}>
                02 / THE IDEA
              </p>

              <h2 className={styles.sectionTitle}>
                FOOD THAT
                <br />
                FEELS LIKE
                <br />
                <span>HOME.</span>
              </h2>
            </div>

            <div className={styles.storyCopy}>
              <p className={styles.storyLead}>
                Familiar enough to feel like home.
                Bold enough to make an ordinary
                Tuesday memorable.
              </p>

              <p>
                We cook the food we crave. From
                comforting bowls and generous
                biryanis to burgers, wraps and
                wok-tossed noodles, KHANA is about
                making everyday meals worth looking
                forward to.
              </p>

              <p>
                Our kitchen brings together familiar
                flavours, thoughtful preparation and
                the freedom to eat exactly what
                you feel like.
              </p>

              <span className={styles.handwritten}>
                Made for your cravings.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE COOKING JOURNEY */}

      <KitchenJourney />

      {/* ============================
          BRAND PHILOSOPHY
      ============================ */}

      <section className={styles.philosophy}>
        <div className={styles.container}>
          <div className={styles.philosophyGrid}>
            <div className={styles.philosophyHeading}>
              <p className={styles.eyebrow}>
                04 / WHAT WE BELIEVE
              </p>

              <h2>
                NO
                <br />
                SHORTCUTS.
                <br />
                <span>
                  NO BORING
                  <br />
                  BITES.
                </span>
              </h2>

              <p className={styles.philosophyNote}>
                Because good food should never
                be an afterthought.
              </p>
            </div>

            <div className={styles.principles}>
              {principles.map((principle) => (
                <article
                  key={principle.number}
                  className={styles.principle}
                >
                  <span
                    className={styles.principleNumber}
                  >
                    {principle.number}
                  </span>

                  <div>
                    <h3>{principle.title}</h3>

                    <p>{principle.description}</p>
                  </div>

                  <ArrowUpRight
                    className={styles.principleArrow}
                    size={24}
                  />
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================
          FINAL CTA
      ============================ */}

      <section className={styles.cta}>
        <div className={styles.container}>
          <div className={styles.ctaInner}>
            <div>
              <p>05 / YOUR TURN</p>

              <h2>HUNGRY YET?</h2>

              <span>
                Pick your favourite or make
                something entirely your own.
              </span>
            </div>

            <div className={styles.ctaActions}>
              <Link
                href="/menu"
                className={styles.whiteButton}
              >
                EXPLORE MENU
                <ArrowUpRight size={21} />
              </Link>

              <Link
                href="/build-your-meal"
                className={styles.outlineButton}
              >
                BUILD YOUR MEAL
                <ArrowUpRight size={21} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
