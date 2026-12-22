import gsap from "gsap";
export function animateTypography(elements: Element[]) { return gsap.fromTo(elements, { yPercent: 110, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, stagger: .04, duration: .75, ease: "power3.out" }); }
