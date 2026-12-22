import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function createIngredientAnimation(
  container: HTMLElement
) {
  gsap.registerPlugin(ScrollTrigger);

  const noodles = container.querySelector(
    ".meal-preview-noodles"
  );

  const paneer = container.querySelectorAll(
    ".meal-preview-paneer"
  );

  const vegetables = container.querySelector(
    ".meal-preview-vegetables"
  );

  const seasoning = container.querySelectorAll(
    ".meal-preview-seasoning circle"
  );

  const steam = container.querySelectorAll(
    ".meal-preview-steam path"
  );

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (reducedMotion) {
    return gsap.timeline();
  }

  /* =====================================
     INITIAL STATES
  ===================================== */

  gsap.set(noodles, {
    y: -150,
    scale: 0.8,
    opacity: 0,
    transformOrigin: "center center",
  });

  gsap.set(paneer, {
    y: -220,
    opacity: 0,
    rotation: -30,
    transformOrigin: "center center",
  });

  gsap.set(vegetables, {
    y: -180,
    opacity: 0,
  });

  gsap.set(seasoning, {
    y: -220,
    opacity: 0,
  });

  gsap.set(steam, {
    opacity: 0,
    y: 10,
  });

  /* =====================================
     ASSEMBLY TIMELINE
  ===================================== */

  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: container,
      start: "top 75%",
      once: true,
    },
  });

  /* Noodles fall into bowl */

  timeline.to(noodles, {
    y: 0,
    scale: 1,
    opacity: 1,
    duration: 0.9,
    ease: "back.out(1.25)",
  });

  /* Paneer cubes drop individually */

  timeline.to(
    paneer,
    {
      y: 0,
      rotation: 0,
      opacity: 1,
      duration: 0.75,
      stagger: 0.17,
      ease: "bounce.out",
    },
    "-=0.25"
  );

  /* Vegetables */

  timeline.to(
    vegetables,
    {
      y: 0,
      opacity: 1,
      duration: 0.8,
      ease: "back.out(1.3)",
    },
    "-=0.2"
  );

  /* Seasoning falls into bowl */

  timeline.to(
    seasoning,
    {
      y: 0,
      opacity: 1,
      duration: 0.65,
      stagger: 0.045,
      ease: "power2.in",
    },
    "-=0.15"
  );

  /* Steam appears */

  timeline.to(
    steam,
    {
      y: 0,
      opacity: 1,
      duration: 0.7,
      stagger: 0.12,
      ease: "sine.out",
    },
    "-=0.1"
  );

  /* Continuous steam movement */

  timeline.to(steam, {
    y: -9,
    opacity: 0.45,
    duration: 2,
    stagger: 0.15,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
  });

  return timeline;
}