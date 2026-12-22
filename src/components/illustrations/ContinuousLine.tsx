import type { SVGProps } from "react";

export default function ContinuousLine(
  props: SVGProps<SVGSVGElement>
) {
  return (
    <svg
      viewBox="0 0 1440 4"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...props}
    >
      <path
        data-continuous-line
        d="M0 2H1440"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="butt"
      />
    </svg>
  );
}