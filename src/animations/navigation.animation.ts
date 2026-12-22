import gsap from "gsap";
export function animateNavigation(element: Element, open: boolean) { return gsap.to(element, { autoAlpha: open ? 1 : 0, y: open ? 0 : -12, duration: .25, paused: true }); }
