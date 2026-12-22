import type { SVGProps } from "react";

export default function MealBowl(
  props: SVGProps<SVGSVGElement>
) {
  return (
    <svg
      viewBox="0 0 640 480"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <g
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* =====================================
            BOWL BACK EDGE
        ===================================== */}

        <path
          d="
            M120 310
            C120 246 520 246 520 310
          "
        />

        {/* =====================================
            NOODLES
        ===================================== */}

        <g className="meal-preview-noodles">
          <path
            d="
              M145 301
              C103 245 199 223 204 274
              S280 330 271 266
              S358 220 359 278
              S440 330 454 272
              S511 272 495 301
            "
          />

          <path
            d="
              M155 316
              C204 341 234 281 207 261
              S283 225 301 271
              S365 338 398 287
              S471 257 487 311
            "
          />

          <path
            d="
              M162 280
              C160 236 224 230 240 271
              S303 321 325 270
              S404 225 423 273
              S475 318 490 285
            "
          />

          <path
            d="
              M176 314
              C209 279 255 331 282 304
              S333 275 361 310
              S435 322 464 300
            "
          />

          <path
            d="
              M187 263
              Q221 210 255 263
              T325 263
              T395 263
              T465 263
            "
          />
        </g>

        {/* =====================================
            PANEER CUBE 1
        ===================================== */}

        <g transform="translate(194 246)">
          <g className="meal-preview-paneer meal-preview-paneer--one">
            <path
              fill="#101010"
              d="M0 0L35 -12L61 5L26 18Z"
            />

            <path
              fill="#101010"
              d="M0 0V35L26 54V18Z"
            />

            <path
              fill="#101010"
              d="M26 18L61 5V40L26 54Z"
            />

            <path d="M9 16L17 21" />
            <path d="M37 32L49 27" />
          </g>
        </g>

        {/* =====================================
            PANEER CUBE 2
        ===================================== */}

        <g transform="translate(348 234)">
          <g className="meal-preview-paneer meal-preview-paneer--two">
            <path
              fill="#101010"
              d="M0 0L32 -12L56 5L24 17Z"
            />

            <path
              fill="#101010"
              d="M0 0V32L24 49V17Z"
            />

            <path
              fill="#101010"
              d="M24 17L56 5V37L24 49Z"
            />
          </g>
        </g>

        {/* =====================================
            PANEER CUBE 3
        ===================================== */}

        <g transform="translate(418 273)">
          <g className="meal-preview-paneer meal-preview-paneer--three">
            <path
              fill="#101010"
              d="M0 0L26 -10L46 4L20 15Z"
            />

            <path
              fill="#101010"
              d="M0 0V26L20 41V15Z"
            />

            <path
              fill="#101010"
              d="M20 15L46 4V30L20 41Z"
            />
          </g>
        </g>

        {/* =====================================
            VEGETABLES
        ===================================== */}

        <g className="meal-preview-vegetables">

          {/* Leaf 1 */}

          <g transform="translate(150 250)">
            <path
              fill="#101010"
              d="
                M0 35
                Q-30 8 -6 -24
                Q28 -8 0 35
              "
            />

            <path d="M0 35L-6 -24" />
            <path d="M-2 13L-16 1" />
            <path d="M-4 -3L8 -12" />
          </g>

          {/* Leaf 2 */}

          <g transform="translate(315 243)">
            <path
              fill="#101010"
              d="
                M0 30
                Q-35 10 -12 -25
                Q25 -14 0 30
              "
            />

            <path d="M0 30L-12 -25" />
            <path d="M-4 9L-20 -3" />
          </g>

          {/* Leaf 3 */}

          <g transform="translate(470 252)">
            <path
              fill="#101010"
              d="
                M0 28
                Q-8 -12 25 -27
                Q40 5 0 28
              "
            />

            <path d="M0 28L25 -27" />
          </g>

          {/* Chopped vegetables */}

          <path d="M274 285L287 276L300 286L287 297Z" />

          <path d="M169 291L183 279L196 291L181 303Z" />

          <path d="M390 302L404 288L418 299L405 310Z" />

          <path d="M315 290L328 280L342 291L329 302Z" />
        </g>

        {/* =====================================
            SEASONING
        ===================================== */}

        <g
          className="meal-preview-seasoning"
          fill="#D10D14"
          stroke="none"
        >
          <circle cx="170" cy="283" r="4" />
          <circle cx="209" cy="270" r="3" />
          <circle cx="243" cy="302" r="4" />
          <circle cx="284" cy="255" r="3" />
          <circle cx="309" cy="280" r="4" />
          <circle cx="340" cy="309" r="3" />
          <circle cx="379" cy="264" r="4" />
          <circle cx="412" cy="283" r="3" />
          <circle cx="452" cy="305" r="4" />
          <circle cx="480" cy="279" r="3" />
          <circle cx="261" cy="280" r="3" />
          <circle cx="365" cy="292" r="3" />
        </g>

        {/* =====================================
            BOWL FRONT
        ===================================== */}

        <path
          fill="#101010"
          d="
            M120 310
            C120 375 520 375 520 310
            L470 405
            Q320 475 170 405
            Z
          "
        />

        <path
          d="
            M120 310
            C120 375 520 375 520 310
          "
        />

        <path
          d="
            M180 390
            Q320 450 460 390
          "
        />

        <path d="M235 444H405" />

        {/* =====================================
            STEAM
        ===================================== */}

        <g className="meal-preview-steam">
          <path
            d="
              M265 190
              Q235 165 265 140
              Q290 115 265 90
            "
          />

          <path
            d="
              M320 175
              Q290 150 320 125
              Q345 100 320 75
            "
          />

          <path
            d="
              M375 190
              Q345 165 375 140
              Q400 115 375 90
            "
          />
        </g>

        {/* Decorative connecting line */}

        <path d="M0 444H235" />

        <path d="M405 444H640" />
      </g>

      {/* KHANA branding on bowl */}

      <text
        x="320"
        y="401"
        textAnchor="middle"
        fill="currentColor"
        fontSize="46"
        fontFamily="var(--font-anton), Impact, sans-serif"
      >
        KHANA
      </text>

      <path
        d="M250 411Q320 396 390 411"
        stroke="#D10D14"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}