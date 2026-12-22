import gsap from "gsap";

export function animateSignatureDish(
  plates: HTMLElement[],
  activeIndex: number,
  previousIndex: number,
  details: HTMLElement | null
) {
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const incoming = plates[activeIndex];

  const outgoing = plates[previousIndex];

  const inactive = plates.filter(
    (_, index) =>
      index !== activeIndex &&
      index !== previousIndex
  );

  const timeline = gsap.timeline();

  gsap.killTweensOf(plates);

  if (details) {
    gsap.killTweensOf(details);
  }

  gsap.set(inactive, {
    autoAlpha: 0,
    zIndex: 0,
  });

  if (!incoming) {
    return timeline;
  }

  if (reducedMotion) {
    gsap.set(plates, {
      autoAlpha: 0,
    });

    gsap.set(incoming, {
      autoAlpha: 1,
      x: 0,
      y: 0,
      rotation: 0,
      scale: 1,
    });

    return timeline;
  }

  const direction =
    activeIndex > previousIndex ? 1 : -1;

  if (
    outgoing &&
    previousIndex !== activeIndex
  ) {
    gsap.set(outgoing, {
      zIndex: 1,
    });

    timeline.to(
      outgoing,
      {
        x: -130 * direction,
        rotation: -45 * direction,
        scale: 0.75,
        autoAlpha: 0,
        duration: 0.55,
        ease: "power3.inOut",
      },
      0
    );
  }

  gsap.set(incoming, {
    x: 150 * direction,
    y: 15,
    rotation: 50 * direction,
    scale: 0.78,
    autoAlpha: 0,
    zIndex: 2,
    transformOrigin: "center center",
  });

  timeline.to(
    incoming,
    {
      x: 0,
      y: 0,
      rotation: 0,
      scale: 1,
      autoAlpha: 1,
      duration: 0.85,
      ease: "power3.out",
    },
    0.08
  );

  if (details) {
    timeline.fromTo(
      details,
      {
        y: 15,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 0.45,
        ease: "power2.out",
      },
      0.18
    );
  }

  return timeline;
}