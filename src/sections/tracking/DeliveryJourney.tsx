"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

import styles from "./TrackingPage.module.css";

interface DeliveryJourneyProps {
  stage: number;
  preview?: boolean;
}

const START_X = 245;
const DELIVERY_X = 690;
const END_X = 825;

const ROAD_Y = 280;

const WHEEL_RADIUS = 16;

export default function DeliveryJourney({
  stage,
  preview = false,
}: DeliveryJourneyProps) {
  const scooterRef = useRef<SVGGElement>(null);

  const rearWheelRef = useRef<SVGGElement>(null);
  const frontWheelRef = useRef<SVGGElement>(null);

  const steamRef = useRef<SVGGElement>(null);
  const roadRef = useRef<SVGPathElement>(null);

  const motionRef = useRef({
    x: START_X,
    rotation: 0,
  });

  useEffect(() => {
    const scooter = scooterRef.current;

    const rearWheel = rearWheelRef.current;
    const frontWheel = frontWheelRef.current;

    const road = roadRef.current;

    const steam =
      steamRef.current?.querySelectorAll("path");

    if (!scooter || !rearWheel || !frontWheel) {
      return;
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const motion = motionRef.current;

    const roadLength =
      road?.getTotalLength() ?? 1;

    let destination = START_X;

    if (stage === 2) {
      destination = DELIVERY_X;
    }

    if (stage >= 3) {
      destination = END_X;
    }

    const distance = destination - motion.x;

    const targetRotation =
      motion.rotation +
      (distance / WHEEL_RADIUS) *
        (180 / Math.PI);

    const duration = reducedMotion
      ? 0
      : stage === 2
        ? 4.8
        : stage >= 3
          ? 1.6
          : 0;

    /*
      Render the scooter using native SVG transforms.

      GSAP animates numerical values only.
      It does not directly transform the SVG groups.
    */

    function renderScooter() {
      scooter?.setAttribute(
        "transform",
        `translate(${motion.x} ${ROAD_Y})`
      );

      rearWheel?.setAttribute(
        "transform",
        `rotate(${motion.rotation} 25 -16)`
      );

      frontWheel?.setAttribute(
        "transform",
        `rotate(${motion.rotation} 125 -16)`
      );

      const progress = Math.max(
        0,
        Math.min(
          1,
          (motion.x - START_X) /
            (END_X - START_X)
        )
      );

      if (road) {
        road.setAttribute(
          "stroke-dasharray",
          `${roadLength} ${roadLength}`
        );

        road.setAttribute(
          "stroke-dashoffset",
          String(roadLength * (1 - progress))
        );
      }
    }

    renderScooter();

    /*
      CONTINUOUS MOVEMENT

      motionRef retains the current position when
      the delivery stage changes.
    */

    const movement = gsap.to(motion, {
      x: destination,

      rotation: targetRotation,

      duration,

      ease:
        stage >= 3
          ? "power2.out"
          : "none",

      overwrite: true,

      onUpdate: renderScooter,

      onComplete: renderScooter,
    });

    /*
      KITCHEN STEAM
    */

    let steamAnimation: gsap.core.Tween | null =
      null;

    if (steam?.length) {
      gsap.set(steam, {
        opacity: 0,
        y: 0,
      });

      if (stage === 1) {
        if (reducedMotion) {
          gsap.set(steam, {
            opacity: 0.6,
          });
        } else {
          steamAnimation = gsap.fromTo(
            steam,
            {
              y: 6,
              opacity: 0,
            },
            {
              y: -22,
              opacity: 0.75,

              duration: 1.5,

              stagger: 0.25,

              repeat: -1,

              yoyo: true,

              ease: "sine.inOut",
            }
          );
        }
      }
    }

    /*
      IMPORTANT:

      Kill animations without reverting their values.

      The scooter retains its current position
      and wheel rotation.
    */

    return () => {
      movement.kill();
      steamAnimation?.kill();
    };
  }, [stage, preview]);

  return (
    <div className={styles.journey}>
      <svg
        viewBox="0 0 1100 330"
        className={styles.journeySvg}
        role="img"
        aria-label="KHANA delivery journey from the kitchen to your doorstep"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* ==================================
            BACKGROUND
        ================================== */}

        <rect
          width="1100"
          height="330"
          fill="#efede8"
        />

        {/* Ground */}

        <path
          d="M0 266H1100"
          stroke="#c9c7c2"
          strokeWidth="1"
        />

        {/* ==================================
            BACKGROUND BUILDINGS
        ================================== */}

        <g
          stroke="#cecbc4"
          strokeWidth="1.5"
          fill="none"
        >
          {/* Building 1 */}

          <path d="M300 266V155H390V266" />

          <rect
            x="318"
            y="174"
            width="22"
            height="21"
          />

          <rect
            x="353"
            y="174"
            width="22"
            height="21"
          />

          <rect
            x="318"
            y="211"
            width="22"
            height="21"
          />

          <rect
            x="353"
            y="211"
            width="22"
            height="21"
          />

          {/* Building 2 */}

          <path d="M420 266V118H525V266" />

          <rect
            x="440"
            y="139"
            width="21"
            height="22"
          />

          <rect
            x="484"
            y="139"
            width="21"
            height="22"
          />

          <rect
            x="440"
            y="179"
            width="21"
            height="22"
          />

          <rect
            x="484"
            y="179"
            width="21"
            height="22"
          />

          {/* Building 3 */}

          <path d="M565 266V175H650V266" />

          <rect
            x="582"
            y="194"
            width="22"
            height="21"
          />

          <rect
            x="615"
            y="194"
            width="22"
            height="21"
          />

          {/* Building 4 */}

          <path d="M690 266V145H772V266" />

          <rect
            x="708"
            y="165"
            width="22"
            height="22"
          />

          <rect
            x="738"
            y="165"
            width="22"
            height="22"
          />
        </g>

        {/* ==================================
            STREET LIGHTS
        ================================== */}

        {[280, 795].map((x) => (
          <g
            key={x}
            transform={`translate(${x} 0)`}
            stroke="#aaa79f"
            strokeWidth="2"
            fill="none"
            strokeLinejoin="round"
          >
            <path
              d="
                M0 266
                V145
                Q0 128 17 128
                H25
              "
            />

            <path
              d="
                M15 128
                H35
                L40 138
                H10
                Z
              "
              fill="#d9d6ce"
            />
          </g>
        ))}

        {/* ==================================
            KHANA KITCHEN
        ================================== */}

        <g
          transform="translate(35 77)"
          stroke="#202020"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Main building */}

          <rect
            x="10"
            y="32"
            width="180"
            height="156"
            fill="#f7f6f2"
          />

          {/* Chimney */}

          <rect
            x="145"
            y="-3"
            width="22"
            height="35"
            fill="#d6d3cc"
          />

          {/* Signboard */}

          <rect
            x="0"
            y="18"
            width="200"
            height="43"
            fill="#101010"
            stroke="#101010"
          />

          <text
            x="100"
            y="47"
            textAnchor="middle"
            fontSize="28"
            fontWeight="800"
            fontFamily="Arial, sans-serif"
            fill="#ffffff"
            stroke="none"
          >
            KHANA
          </text>

          {/* Awning */}

          <path
            d="M10 61H190L202 87H-2Z"
            fill="#d10d14"
            stroke="#d10d14"
          />

          <path
            d="
              M35 61L28 87
              M75 61L72 87
              M115 61L118 87
              M155 61L162 87
            "
            stroke="#ffffff"
            strokeWidth="10"
          />

          {/* Window */}

          <rect
            x="25"
            y="103"
            width="95"
            height="61"
            fill="#dedbd4"
          />

          <path d="M72 103V164" />

          <path d="M25 134H120" />

          {/* Door */}

          <rect
            x="136"
            y="103"
            width="38"
            height="85"
            fill="#202020"
          />

          <circle
            cx="145"
            cy="149"
            r="2"
            fill="#ffffff"
            stroke="none"
          />

          {/* Window counter */}

          <path
            d="M19 168H126"
            strokeWidth="5"
          />
        </g>

        {/* ==================================
            ANIMATED KITCHEN STEAM
        ================================== */}

        <g
          ref={steamRef}
          fill="none"
          stroke="#99958e"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <path
            d="M188 65C171 53 203 40 188 25"
            opacity="0"
          />

          <path
            d="M201 63C187 49 216 37 201 19"
            opacity="0"
          />

          <path
            d="M177 61C163 49 187 39 175 27"
            opacity="0"
          />
        </g>

        {/* ==================================
            CUSTOMER'S HOUSE
        ================================== */}

        <g
          transform="translate(900 100)"
          stroke="#202020"
          strokeWidth="2.5"
          strokeLinejoin="round"
        >
          {/* House structure */}

          <path
            d="
              M15 60
              L80 12
              L145 60
              V165
              H15
              Z
            "
            fill="#f7f6f2"
          />

          {/* Roof */}

          <path
            d="M0 60L80 0L160 60"
            fill="none"
            stroke="#d10d14"
            strokeWidth="10"
          />

          {/* Window */}

          <rect
            x="29"
            y="77"
            width="39"
            height="40"
            fill="#dedbd4"
          />

          <path d="M48 77V117" />

          <path d="M29 97H68" />

          {/* Door */}

          <rect
            x="87"
            y="83"
            width="38"
            height="82"
            fill="#202020"
          />

          <circle
            cx="96"
            cy="126"
            r="2"
            fill="#ffffff"
            stroke="none"
          />

          {/* Entrance step */}

          <path
            d="
              M80 165
              H132
              L142 175
              H70
              Z
            "
            fill="#d2cfc7"
          />
        </g>

        {/* ==================================
            ROAD
        ================================== */}

        <rect
          x="0"
          y="266"
          width="1100"
          height="44"
          fill="#e0ddd6"
        />

        <path
          d="M0 266H1100"
          stroke="#c7c4bc"
          strokeWidth="1"
        />

        {/* Road markings */}

        <path
          d="M0 294H1100"
          stroke="#ffffff"
          strokeWidth="2"
          strokeDasharray="26 20"
        />

        {/* Animated route progress */}

        <path
          ref={roadRef}
          d="M245 285H825"
          stroke="#d10d14"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeDasharray="580 580"
          strokeDashoffset="580"
          opacity="0.5"
          fill="none"
        />

        {/* ==================================
            SCOOTER
        ================================== */}

        <g
          ref={scooterRef}
          transform={`translate(${START_X} ${ROAD_Y})`}
          stroke="#d10d14"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        >
          {/* Scooter shadow */}

          <ellipse
            cx="75"
            cy="1"
            rx="72"
            ry="3"
            fill="#101010"
            opacity="0.08"
            stroke="none"
          />

          {/* ================================
              REAR WHEEL
          ================================ */}

          <g ref={rearWheelRef}>
            {/* Outer tyre */}

            <circle
              cx="25"
              cy="-16"
              r="16"
              fill="#efede8"
            />

            {/* Inner rim */}

            <circle
              cx="25"
              cy="-16"
              r="11.5"
            />

            {/* Wheel spokes */}

            {Array.from(
              { length: 8 },
              (_, index) => (
                <line
                  key={index}
                  x1="25"
                  y1="-16"
                  x2="25"
                  y2="-27"
                  strokeWidth="1.5"
                  transform={`rotate(
                    ${index * 45}
                    25
                    -16
                  )`}
                />
              )
            )}

            {/* Wheel hub */}

            <circle
              cx="25"
              cy="-16"
              r="3.5"
              fill="#d10d14"
            />
          </g>

          {/* ================================
              FRONT WHEEL
          ================================ */}

          <g ref={frontWheelRef}>
            {/* Outer tyre */}

            <circle
              cx="125"
              cy="-16"
              r="16"
              fill="#efede8"
            />

            {/* Inner rim */}

            <circle
              cx="125"
              cy="-16"
              r="11.5"
            />

            {/* Wheel spokes */}

            {Array.from(
              { length: 8 },
              (_, index) => (
                <line
                  key={index}
                  x1="125"
                  y1="-16"
                  x2="125"
                  y2="-27"
                  strokeWidth="1.5"
                  transform={`rotate(
                    ${index * 45}
                    125
                    -16
                  )`}
                />
              )
            )}

            {/* Wheel hub */}

            <circle
              cx="125"
              cy="-16"
              r="3.5"
              fill="#d10d14"
            />
          </g>

          {/* ================================
              SCOOTER BODY
          ================================ */}

          <path
            d="
              M9 -31

              C5 -44 10 -61 29 -65

              L57 -65

              C70 -65 77 -57 77 -45

              L77 -28

              H95

              L105 -62

              L117 -58

              L108 -23

              H43

              C40 -34 33 -39 25 -39

              C17 -39 11 -36 9 -31

              Z
            "
            fill="#efede8"
          />

          {/* Side panel */}

          <path
            d="
              M16 -47
              C19 -55 29 -57 42 -57
              H59
            "
          />

          <path
            d="M21 -49H51"
            strokeWidth="1.5"
          />

          <path
            d="M25 -43H44"
            strokeWidth="1.5"
          />

          {/* Footboard */}

          <path
            d="M77 -28H95"
            strokeWidth="3"
          />

          {/* Rear mudguard */}

          <path
            d="
              M5 -23
              C6 -35 14 -40 25 -40
              C36 -40 44 -34 45 -23
            "
          />

          {/* Front mudguard */}

          <path
            d="
              M106 -24
              C109 -35 116 -39 125 -39
              C135 -39 143 -33 145 -24
            "
          />

          {/* Front suspension */}

          <path
            d="
              M111 -57
              L125 -16
            "
            strokeWidth="2.5"
          />

          {/* Steering column */}

          <path
            d="
              M105 -62
              L98 -91

              L110 -94

              L117 -58
            "
            fill="#efede8"
          />

          {/* Headlight */}

          <path
            d="
              M109 -86

              H118

              Q123 -82 119 -77

              H111
            "
            fill="#efede8"
          />

          {/* Handlebar */}

          <path
            d="
              M103 -92
              L91 -99
              H78
            "
            strokeWidth="2.5"
          />

          {/* Mirror stem */}

          <path
            d="
              M103 -95
              L111 -113
            "
          />

          {/* Rearview mirror */}

          <ellipse
            cx="114"
            cy="-116"
            rx="7"
            ry="3.5"
            fill="#efede8"
          />

          {/* Seat */}

          <path
            d="
              M31 -72

              H65

              Q75 -72 77 -65

              H31

              Z
            "
            fill="#d10d14"
          />

          {/* Delivery box support */}

          <path
            d="M12 -72H35"
            strokeWidth="3"
          />

          <path d="M17 -72V-78" />

          {/* ================================
              KHANA DELIVERY BOX
          ================================ */}

          <rect
            x="0"
            y="-111"
            width="43"
            height="33"
            rx="1"
            fill="#efede8"
          />

          <path d="M0 -103H43" />

          <path d="M0 -108H43" />

          <text
            x="21.5"
            y="-88"
            textAnchor="middle"
            fontFamily="Arial, sans-serif"
            fontSize="9"
            fontWeight="700"
            fill="#d10d14"
            stroke="none"
          >
            KHANA
          </text>
        </g>
      </svg>

      <div className={styles.journeyLocations}>
        <span>KHANA Kitchen</span>

        <span>Your doorstep</span>
      </div>
    </div>
  );
}