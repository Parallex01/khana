import type { SVGProps } from "react";

export default function ServingCloche(
  props: SVGProps<SVGSVGElement>
) {
  return (
    <svg
      viewBox="0 0 280 200"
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
        {/* Handle */}

        <path d="M127 44C127 26 153 26 153 44" />

        <path d="M140 44V56" />

        {/* Dome */}

        <path d="M37 139C37 91 80 56 140 56C200 56 243 91 243 139" />

        {/* Reflection */}

        <path d="M66 111C78 87 99 76 119 73" />

        <path d="M60 123L62 120" />

        {/* Serving plate */}

        <path d="M20 139H260" />

        <path d="M27 139L43 154H237L253 139" />

        <path d="M55 154H225" />

        {/* Continuous line connections */}

        <path d="M0 154H43" />

        <path d="M237 154H280" />
      </g>
    </svg>
  );
}