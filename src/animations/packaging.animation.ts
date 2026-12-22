import gsap from "gsap";
export function animatePackagingLid(element: Element, open: boolean) { return gsap.to(element, { rotationX: open ? -112 : 0, duration: .75, ease: "power3.inOut" }); }
