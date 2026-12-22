import type { SVGProps } from "react";

export default function AnimatedSteam(
  props: SVGProps<SVGSVGElement>
) {
  return (
    <svg
      viewBox="0 0 160 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...props}
    >
      <g
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      >
        <path
          data-steam
          d="
            M45 140
            C15 115 75 95 45 70
            C15 45 70 25 45 5
          "
        />

        <path
          data-steam
          d="
            M80 140
            C50 115 110 95 80 70
            C50 45 105 25 80 5
          "
        />

        <path
          data-steam
          d="
            M115 140
            C85 115 145 95 115 70
            C85 45 140 25 115 5
          "
        />
      </g>
    </svg>
  );
}