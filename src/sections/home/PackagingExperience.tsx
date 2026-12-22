
"use client";

import { useEffect, useRef, useState } from "react";
import "./packaging-premium.css";

export default function PackagingExperience() {
  const [packed, setPacked] = useState(true);

  const [rotation, setRotation] = useState({
    x: -35,
    y: -12,
  });

  const sectionRef = useRef<HTMLElement>(null);

  const dragging = useRef(false);
  const hasAnimated = useRef(false);

  const animationTimer = useRef<
    ReturnType<typeof setTimeout> | null
  >(null);

  const previousPointer = useRef({
    x: 0,
    y: 0,
  });

  /* =====================================
     AUTOMATIC PACKAGING ANIMATION
  ===================================== */

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (
          entry.isIntersecting &&
          !hasAnimated.current
        ) {
          hasAnimated.current = true;

          animationTimer.current = setTimeout(() => {
            setPacked(false);
          }, 650);

          observer.disconnect();
        }
      },
      {
        threshold: 0.25,
      }
    );

    observer.observe(section);

    return () => {
      observer.disconnect();

      if (animationTimer.current) {
        clearTimeout(animationTimer.current);
      }
    };
  }, []);

  /* =====================================
     OPEN / CLOSE PACKAGING
  ===================================== */

  function togglePackaging() {
    hasAnimated.current = true;

    if (animationTimer.current) {
      clearTimeout(animationTimer.current);
    }

    setPacked((previous) => !previous);
  }

  return (
    <section
      ref={sectionRef}
      className="khana-packaging"
    >
      {/* HEADING */}

      <header className="khana-packaging-header">
        <h2>
          PACKED WITH
          <span>GOODNESS.</span>
        </h2>
      </header>

      <div className="khana-packaging-layout">

        {/* LEFT ANNOTATIONS */}

        <div className="khana-packaging-notes khana-packaging-notes-left">

          <div className="khana-packaging-note">
            <h3>FRESHLY PREPARED</h3>

            <p>
              Prepared in our kitchen and packed
              for your journey home.
            </p>
          </div>

          <div className="khana-packaging-note">
            <h3>CAREFULLY PACKED</h3>

            <p>
              Thoughtfully arranged so every bite
              arrives as intended.
            </p>
          </div>

        </div>

        {/* INTERACTIVE 3D STAGE */}

        <div
          className="khana-packaging-stage"

          onPointerDown={(event) => {
            if (
              event.button !== 0 ||
              (event.target as HTMLElement).closest(
                "button"
              )
            ) {
              return;
            }

            dragging.current = true;

            previousPointer.current = {
              x: event.clientX,
              y: event.clientY,
            };

            event.currentTarget.setPointerCapture(
              event.pointerId
            );
          }}

          onPointerMove={(event) => {
            if (!dragging.current) return;

            const dx =
              event.clientX -
              previousPointer.current.x;

            const dy =
              event.clientY -
              previousPointer.current.y;

            setRotation((previous) => ({
              x: Math.max(
                -48,
                Math.min(
                  -28,
                  previous.x - dy * 0.4
                )
              ),

              y: Math.max(
                -35,
                Math.min(
                  35,
                  previous.y + dx * 0.5
                )
              ),
            }));

            previousPointer.current = {
              x: event.clientX,
              y: event.clientY,
            };
          }}

          onPointerUp={() => {
            dragging.current = false;
          }}

          onPointerCancel={() => {
            dragging.current = false;
          }}

          onLostPointerCapture={() => {
            dragging.current = false;
          }}
        >

          {/* ROTATABLE MODEL */}

          <div
            className="khana-package-rotation"
            style={{
              transform: `
                rotateX(${rotation.x}deg)
                rotateY(${rotation.y}deg)
              `,
            }}
          >

            <div
              className={`
                khana-package-model
                ${packed ? "is-packed" : ""}
              `}
            >

              {/* =========================
                  BOX FLOOR
              ========================== */}

              <div className="khana-package-base">

                {/* BRANDED PAPER */}

                <div className="khana-package-paper">
                  {Array.from(
                    { length: 25 },
                    (_, index) => (
                      <span key={index}>
                        KHANA
                      </span>
                    )
                  )}
                </div>

                {/* FOOD CONTENTS */}

                <div className="khana-package-food">

                  {/* BURGER */}

                  <div
                    className="khana-box-burger"
                    tabIndex={packed ? -1 : 0}
                    aria-label="Burger layers — hover or focus to explore"
                  >

                    <div className="khana-burger-bottom" />

                    <div className="khana-burger-patty" />

                    <div className="khana-burger-cheese" />

                    <div className="khana-burger-lettuce" />

                    <div className="khana-burger-tomato" />

                    <div className="khana-burger-top">

                      {Array.from(
                        { length: 24 },
                        (_, index) => (
                          <i
                            key={index}
                            style={{
                              left: `${
                                15 +
                                ((index * 23) % 70)
                              }%`,

                              top: `${
                                15 +
                                ((index * 17) % 70)
                              }%`,

                              transform: `
                                rotate(${index * 37}deg)
                              `,
                            }}
                          />
                        )
                      )}

                    </div>

                  </div>

                  {/* FRENCH FRIES */}

                  <div
                    className="khana-box-fries"
                    tabIndex={packed ? -1 : 0}
                    aria-label="Fries — hover or focus to explore"
                  >

                    <div className="khana-fries-container">
                      <strong>KHANA</strong>
                    </div>

                    {Array.from(
                      { length: 20 },
                      (_, index) => (
                        <div
                          key={index}
                          className="khana-box-fry"
                          style={{
                            left: `${
                              10 +
                              ((index * 13) % 75)
                            }%`,

                            top: `${
                              (index * 7) % 25
                            }%`,

                            transform: `
                              translateZ(${index % 5}px)
                              rotate(${
                                ((index % 7) - 3) * 8
                              }deg)
                            `,
                          }}
                        />
                      )
                    )}

                  </div>

                  {/* KETCHUP */}

                  <div className="khana-box-sauce khana-box-ketchup">
                    <div />
                  </div>

                  {/* MAYONNAISE */}

                  <div className="khana-box-sauce khana-box-mayo">
                    <div />
                  </div>

                </div>

              </div>

              {/* =========================
                  FRONT WALL
              ========================== */}

              <div className="khana-package-wall khana-package-front">

                <div className="khana-wall-exterior">
                  <strong>KHANA</strong>

                  <span>CLOUD KITCHEN</span>
                </div>

                <div className="khana-wall-interior">
                  ENJOY EVERY BITE.
                </div>

              </div>

              {/* BACK WALL */}

              <div className="khana-package-wall khana-package-back">

                <div className="khana-wall-exterior">
                  <span>
                    FROM OUR KITCHEN TO YOUR DOOR.
                  </span>
                </div>

                <div className="khana-wall-interior">
                  MADE FOR YOUR CRAVINGS.
                </div>

              </div>

              {/* LEFT WALL */}

              <div className="khana-package-wall khana-package-left">

                <div className="khana-wall-exterior">
                  <span>MADE TO SATISFY.</span>
                </div>

                <div className="khana-wall-interior" />

              </div>

              {/* RIGHT WALL */}

              <div className="khana-package-wall khana-package-right">

                <div className="khana-wall-exterior">
                  <span>GOOD FOOD. GOOD MOOD.</span>
                </div>

                <div className="khana-wall-interior" />

              </div>

              {/* =========================
                  INDEPENDENT HINGED LID
              ========================== */}

              <div className="khana-package-lid">

                {/* EXTERIOR SURFACE */}

                <div className="khana-package-lid-top">

                  <span className="khana-lid-small-text">
                    YOUR FAVOURITE CLOUD KITCHEN
                  </span>

                  <strong>KHANA</strong>

                  <div className="khana-package-logo-line" />

                  <span>FROM OUR KITCHEN</span>

                  <span>TO YOUR DOOR.</span>

                  <div className="khana-lid-corner">
                    K
                  </div>

                </div>

                {/* INTERIOR SURFACE */}

                <div className="khana-package-lid-bottom">

                  <strong>KHANA</strong>

                  <div className="khana-inner-logo-line" />

                  <span>
                    MADE FOR YOUR CRAVINGS.
                  </span>

                  <small>
                    GOOD FOOD. GOOD MOOD.
                  </small>

                </div>

                {/* INTEGRATED PULL TAB */}

                <button
                  type="button"
                  className="khana-package-pull-tab"
                  aria-label={
                    packed
                      ? "Open takeaway box"
                      : "Close takeaway box"
                  }
                  aria-expanded={!packed}

                  onPointerDown={(event) => {
                    event.stopPropagation();
                  }}

                  onClick={(event) => {
                    event.stopPropagation();

                    togglePackaging();
                  }}
                >

                  <span className="khana-tab-exterior">
                    PULL TO OPEN
                  </span>

                  <span className="khana-tab-interior">
                    CLOSE ME
                  </span>

                </button>

              </div>

            </div>

          </div>

        </div>

        {/* RIGHT ANNOTATIONS */}

        <div className="khana-packaging-notes khana-packaging-notes-right">

          <div className="khana-packaging-note">
            <h3>SEALED FOR DELIVERY</h3>

            <p>
              Closed and secured before leaving
              our kitchen.
            </p>
          </div>

          <div className="khana-packaging-note">
            <h3>READY TO ENJOY</h3>

            <p>
              Open the box, settle in and enjoy
              your favourite meal.
            </p>
          </div>

        </div>

      </div>

      {/* INTERACTION CONTROLS */}

      <div className="khana-packaging-controls">

        <button
          type="button"
          className="khana-packaging-toggle"
          onClick={togglePackaging}
          aria-expanded={!packed}
        >
          {packed ? "Open box" : "Close box"}
        </button>

        <button
          type="button"
          className="khana-packaging-reset"
          onClick={() =>
            setRotation({
              x: -35,
              y: -12,
            })
          }
        >
          Reset view
        </button>

        <p className="khana-packaging-instruction">
          {packed
            ? "Pull the tab to discover what's inside."
            : "Drag to explore. Close the box when you're ready."}
        </p>

      </div>

    </section>
  );
}
