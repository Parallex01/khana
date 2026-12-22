import gsap from "gsap";

export function animateSteam(
  container: HTMLElement | SVGElement
) {
  const steamPaths =
    container.querySelectorAll("[data-steam]");

  return gsap.to(steamPaths, {
    y: -10,

    x: (index) =>
      index % 2 === 0 ? 4 : -4,

    opacity: 0.4,

    duration: 2.5,

    stagger: 0.35,

    repeat: -1,

    yoyo: true,

    ease: "sine.inOut",
  });
}