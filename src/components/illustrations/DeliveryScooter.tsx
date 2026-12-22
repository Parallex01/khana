import type { SVGProps } from "react";

export default function DeliveryScooter(
  props: SVGProps<SVGSVGElement>
) {
  return (
    <svg
      viewBox="0 0 360 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...props}
    >
      <g
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* REAR WHEEL */}

        <g data-scooter-wheel>
          <circle cx="85" cy="190" r="32" />
          <circle cx="85" cy="190" r="23" />
          <circle cx="85" cy="190" r="7" />

          <path d="M85 167V183" />
          <path d="M85 197V213" />

          <path d="M62 190H78" />
          <path d="M92 190H108" />

          <path d="M69 174L80 185" />
          <path d="M90 195L101 206" />

          <path d="M69 206L80 195" />
          <path d="M90 185L101 174" />
        </g>

        {/* FRONT WHEEL */}

        <g data-scooter-wheel>
          <circle cx="286" cy="190" r="32" />
          <circle cx="286" cy="190" r="23" />
          <circle cx="286" cy="190" r="7" />

          <path d="M286 167V183" />
          <path d="M286 197V213" />

          <path d="M263 190H279" />
          <path d="M293 190H309" />

          <path d="M270 174L281 185" />
          <path d="M291 195L302 206" />

          <path d="M270 206L281 195" />
          <path d="M291 185L302 174" />
        </g>

        {/* SCOOTER BODY */}

        <g data-scooter-body>
          {/* Rear mudguard */}

          <path
            d="M45 180C45 125 133 125 133 180"
          />

          {/* Main body */}

          <path
            d="
              M47 161
              L40 124
              Q43 102 76 102
              H151
              Q183 102 183 134
              V168
              H228
              L244 116
              L267 124
              L251 181
              H135
            "
          />

          {/* Front mudguard */}

          <path
            d="
              M245 179
              C245 133 325 133 325 179
            "
          />

          {/* Suspension */}

          <path d="M258 112L286 190" />

          {/* Steering */}

          <path
            d="
              M244 116
              L229 51
              L248 47
              L267 124
            "
          />

          {/* Handlebar */}

          <path d="M229 51L205 40H188" />

          <path d="M248 47H272" />

          {/* Mirror */}

          <path d="M238 47L248 20" />

          <ellipse
            cx="253"
            cy="14"
            rx="13"
            ry="7"
          />

          {/* Headlight */}

          <path
            d="
              M246 62
              Q281 54 277 78
              L250 83
            "
          />

          {/* Seat */}

          <path
            d="
              M92 88
              H171
              Q187 88 187 100
              H92
              Z
            "
          />

          {/* Delivery box */}

          <rect
            x="27"
            y="28"
            width="94"
            height="57"
            rx="2"
          />

          <path d="M27 42H121" />

          <path d="M45 85V102" />

          <path d="M105 85V102" />

          {/* Body details */}

          <path d="M65 119H139" />

          <path d="M72 130H127" />

          {/* Brand name */}

          <text
            x="74"
            y="69"
            fill="currentColor"
            stroke="none"
            textAnchor="middle"
            fontFamily="var(--font-anton), Impact, sans-serif"
            fontSize="24"
          >
            KHANA
          </text>
        </g>
      </g>
    </svg>
  );
}