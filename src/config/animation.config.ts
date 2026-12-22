export const animationConfig = {
  duration: {
    fast: 0.2,
    normal: 0.5,
    slow: 0.9,
    lineDrawing: 2.4,
    steam: 3.5,
  },

  ease: {
    standard: "power2.out",
    entrance: "power3.out",
    exit: "power2.in",
    movement: "power2.inOut",
    linear: "none",
  },

  breakpoints: {
    mobile: 768,
    tablet: 1024,
    desktop: 1440,
  },

  scroll: {
    start: "top 80%",
    end: "bottom top",
  },
} as const;