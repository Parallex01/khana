import type { SVGProps } from "react";

export default function TakeawayBag(
  props: SVGProps<SVGSVGElement>
) {
  return (
    <svg
      viewBox="0 0 320 330"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <g
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Bag handles */}

        <path
          d="
            M106 88
            V52
            C106 10 214 10 214 52
            V88
          "
        />

        <path
          d="
            M122 88
            V55
            C122 30 198 30 198 55
            V88
          "
        />

        {/* Front panel */}

        <path
          d="
            M65 87
            H244
            L267 294
            H43
            Z
          "
        />

        {/* Side panel */}

        <path
          d="
            M244 87
            L283 113
            L300 276
            L267 294
          "
        />

        <path d="M283 113L267 294" />

        {/* Paper folds */}

        <path d="M65 87L83 112H225L244 87" />

        <path d="M43 294L67 272" />

        <path d="M267 294L244 272" />

        <path d="M67 272H244" />

        {/* Handle attachments */}

        <circle cx="106" cy="100" r="4" />

        <circle cx="214" cy="100" r="4" />

        {/* Continuous line */}

        <path d="M0 294H43" />

        <path d="M267 294H320" />
      </g>

      {/* Brand typography */}

      <text
        x="155"
        y="198"
        fill="currentColor"
        textAnchor="middle"
        fontFamily="var(--font-anton), Impact, sans-serif"
        fontSize="65"
        letterSpacing="-2"
      >
        KHANA
      </text>

      {/* Red brand underline */}

      <path
        d="M82 213Q157 198 229 209"
        stroke="#D10D14"
        strokeWidth="7"
        strokeLinecap="round"
      />

      <text
        x="155"
        y="241"
        textAnchor="middle"
        fill="currentColor"
        fontFamily="Arial, sans-serif"
        fontSize="8"
        letterSpacing="2"
      >
        FROM OUR KITCHEN
      </text>
    </svg>
  );
}