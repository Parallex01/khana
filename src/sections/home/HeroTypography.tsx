export default function HeroTypography() {
  return (
    <div className="khana-hero-typography">
      <h1 className="sr-only">
        KHANA — Cloud Kitchen
      </h1>

      <svg
        className="khana-hero-wordmark"
        viewBox="0 0 1400 390"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <path
            id="khana-wordmark-curve"
            d="M75 340Q700 230 1325 340"
          />
        </defs>

        <text
          data-hero-wordmark
          fill="currentColor"
          fontFamily="var(--font-anton), Impact, sans-serif"
          fontSize="350"
          letterSpacing="-10"
          textLength="1230"
          lengthAdjust="spacingAndGlyphs"
        >
          <textPath
            href="#khana-wordmark-curve"
            startOffset="50%"
            textAnchor="middle"
          >
            KHANA
          </textPath>
        </text>
      </svg>

      <svg
        className="khana-hero-brush"
        viewBox="0 0 1200 80"
        fill="none"
        aria-hidden="true"
      >
        <g data-brush-stroke>
          <path
            d="
              M18 65
              C310 5 750 2 1180 40
              C750 25 350 30 18 65
              Z
            "
            fill="#D10D14"
          />

          <path
            d="M75 68Q620 -2 1120 43"
            stroke="#D10D14"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </div>
  );
}