import gsap from "gsap";

export function animateLineDrawing(
  path: SVGPathElement,
  duration = 2
) {
  const length = path.getTotalLength();

  gsap.set(path, {
    strokeDasharray: length,
    strokeDashoffset: length,
  });

  return gsap.to(path, {
    strokeDashoffset: 0,
    duration,
    ease: "power2.inOut",
  });
}