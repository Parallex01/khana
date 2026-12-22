import type { SVGProps } from "react";

interface TornEdgeProps
  extends SVGProps<SVGSVGElement> {
  position?: "top" | "bottom";
}

export default function TornEdge({
  position = "top",
  className = "",
  ...props
}: TornEdgeProps) {
  return (
    <svg
      viewBox="0 0 1440 24"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={[
        "khana-torn-edge",
        `khana-torn-edge--${position}`,
        className,
      ].join(" ")}
      {...props}
    >
      <path
        fill="currentColor"
        d="
          M0 14
          L18 9
          L34 12
          L53 4
          L76 10
          L91 7
          L112 14
          L136 8
          L157 11
          L178 3
          L196 9
          L221 6
          L245 13
          L269 8
          L291 12
          L315 4
          L339 10
          L361 6
          L382 14
          L409 8
          L431 12
          L453 5
          L476 10
          L499 3
          L521 9
          L547 6
          L571 14
          L596 8
          L618 11
          L643 4
          L667 10
          L690 6
          L716 13
          L739 8
          L761 11
          L786 3
          L809 9
          L832 5
          L858 12
          L882 8
          L905 14
          L929 5
          L952 10
          L977 6
          L1001 13
          L1026 8
          L1048 11
          L1073 4
          L1097 10
          L1121 6
          L1145 14
          L1168 8
          L1192 12
          L1217 4
          L1240 10
          L1265 6
          L1289 13
          L1312 8
          L1337 11
          L1361 3
          L1384 10
          L1407 6
          L1425 12
          L1440 8
          V24
          H0
          Z
        "
      />
    </svg>
  );
}