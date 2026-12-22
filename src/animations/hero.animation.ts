import gsap from "gsap";

import { animateSteam } from "./steam.animation";

interface DrawingShape {
  element: SVGGeometryElement;
  length: number;
  start: number;
  end: number;
}

interface DrawingGroup {
  element: HTMLElement;
  shapes: DrawingShape[];
  text: SVGTextElement[];
  steam: SVGPathElement[];
}

/* ========================================
   PREPARE ILLUSTRATION
======================================== */

function prepareDrawing(
  element: HTMLElement,
  journey: HTMLElement
): DrawingGroup {
  const journeyRect =
    journey.getBoundingClientRect();

  const shapes = Array.from(
    element.querySelectorAll<SVGGeometryElement>(
      "path, circle, ellipse, rect, line, polyline, polygon"
    )
  )
    .filter(
      (shape) =>
        typeof shape.getTotalLength === "function" &&
        !shape.hasAttribute("data-steam")
    )
    .map((shape) => {
      const length = shape.getTotalLength();

      const rect = shape.getBoundingClientRect();

      const start = rect.left - journeyRect.left;

      const end = Math.max(
        start + 20,
        rect.right - journeyRect.left
      );

      gsap.set(shape, {
        strokeDasharray: length,
        strokeDashoffset: length,
        visibility: "hidden",
      });

      return {
        element: shape,
        length,
        start,
        end,
      };
    });

  const text = Array.from(
    element.querySelectorAll<SVGTextElement>("text")
  );

  const steam = Array.from(
    element.querySelectorAll<SVGPathElement>(
      "[data-steam]"
    )
  );

  gsap.set(text, {
    autoAlpha: 0,
  });

  gsap.set(steam, {
    autoAlpha: 0,
  });

  return {
    element,
    shapes,
    text,
    steam,
  };
}

/* ========================================
   DRAW BASED ON SCOOTER POSITION
======================================== */

function updateDrawing(
  group: DrawingGroup,
  drawingPosition: number,
  journey: HTMLElement
) {
  const clamp = gsap.utils.clamp(0, 1);

  group.shapes.forEach((shape) => {
    const distance = shape.end - shape.start;

    const progress = clamp(
      (drawingPosition - shape.start) / distance
    );

    gsap.set(shape.element, {
      visibility:
        progress > 0 ? "visible" : "hidden",

      strokeDashoffset:
        shape.length * (1 - progress),
    });
  });

  const journeyRect =
    journey.getBoundingClientRect();

  group.text.forEach((text) => {
    const rect = text.getBoundingClientRect();

    const start = rect.left - journeyRect.left;

    const width = Math.max(rect.width, 1);

    const progress = clamp(
      (drawingPosition - start) / width
    );

    gsap.set(text, {
      autoAlpha: progress,

      clipPath: `inset(0 ${
        (1 - progress) * 100
      }% 0 0)`,
    });
  });

  const groupRect =
    group.element.getBoundingClientRect();

  const groupEnd =
    groupRect.right - journeyRect.left;

  const steamProgress = clamp(
    (drawingPosition - groupEnd + 30) / 30
  );

  gsap.set(group.steam, {
    autoAlpha: steamProgress,
  });
}

/* ========================================
   MAIN HERO ANIMATION
======================================== */

export function createHeroAnimation(
  container: HTMLElement
) {
  const journey =
    container.querySelector<HTMLElement>(
      "[data-kitchen-journey]"
    );

  const scooter =
    container.querySelector<HTMLElement>(
      "[data-moving-scooter]"
    );

  const line =
    container.querySelector<SVGPathElement>(
      "[data-continuous-line]"
    );

  const cloche =
    container.querySelector<HTMLElement>(
      "[data-draw-cloche]"
    );

  const bag =
    container.querySelector<HTMLElement>(
      "[data-draw-bag]"
    );

  const wheels =
    container.querySelectorAll<SVGGElement>(
      "[data-scooter-wheel]"
    );

  const scooterBody =
    container.querySelector<SVGGElement>(
      "[data-scooter-body]"
    );

  const wordmark = container.querySelector(
    "[data-hero-wordmark]"
  );

  const brush = container.querySelector(
    "[data-brush-stroke]"
  );

  const annotations = container.querySelectorAll(
    "[data-hero-annotation]"
  );

  const button = container.querySelector(
    "[data-hero-button]"
  );

  const timeline = gsap.timeline();

  /* ========================================
     VALIDATE ELEMENTS
  ======================================== */

  if (!journey || !scooter || !line) {
    console.warn(
      "KHANA: Missing scooter animation elements."
    );

    return timeline;
  }

  /* ========================================
     INITIAL SCOOTER POSITION
  ======================================== */

  gsap.set(scooter, {
    left: 0,
    right: "auto",
    x: 0,
    xPercent: 0,
    y: 0,
    autoAlpha: 1,
  });

  const journeyWidth =
    journey.getBoundingClientRect().width;

  const scooterWidth =
    scooter.getBoundingClientRect().width;

  const rearWheelOffset =
    scooterWidth * (85 / 360);

  const wheelRadius =
    scooterWidth * (32 / 360);

  // Start completely outside the left edge.

  const startX = -scooterWidth;

  // Stop on the right side.

  const endX =
    journeyWidth -
    scooterWidth -
    journeyWidth * 0.045;

  const travelDistance = endX - startX;

  const duration = 6;

  gsap.set(scooter, {
    x: startX,
  });

  gsap.set(wheels, {
    rotation: 0,
    transformOrigin: "50% 50%",
  });

  /* ========================================
     PREPARE EMPTY ROAD
  ======================================== */

  const lineLength = line.getTotalLength();

  gsap.set(line, {
    strokeDasharray: lineLength,
    strokeDashoffset: lineLength,
  });

  /* ========================================
     PREPARE EMPTY ILLUSTRATIONS
  ======================================== */

  const drawingGroups: DrawingGroup[] = [];

  if (cloche) {
    drawingGroups.push(
      prepareDrawing(cloche, journey)
    );
  }

  if (bag) {
    drawingGroups.push(
      prepareDrawing(bag, journey)
    );
  }

  /* ========================================
     PREPARE STEAM ANIMATION
  ======================================== */

  const steamAnimation = animateSteam(container);

  steamAnimation.pause();

  /* ========================================
     BRAND INTRO
  ======================================== */

  if (wordmark) {
    timeline.from(
      wordmark,
      {
        y: 35,
        duration: 0.7,
        ease: "power3.out",
      },
      0
    );
  }

  if (brush) {
    timeline.from(
      brush,
      {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 0.65,
        ease: "power2.out",
      },
      0.3
    );
  }

  if (annotations.length > 0) {
    timeline.from(
      annotations,
      {
        clipPath: "inset(0 100% 0 0)",
        duration: 0.65,
        stagger: 0.1,
      },
      0.4
    );
  }

  /* ========================================
     MASTER SCOOTER PROGRESS
  ======================================== */

  const progress = {
    value: 0,
  };

  timeline.addLabel("journey", 0.8);

  timeline.to(
    progress,
    {
      value: 1,

      duration,

      ease: "none",

      onUpdate: () => {
        /* Current scooter position */

        const currentX =
          startX +
          travelDistance * progress.value;

        /* Move scooter */

        gsap.set(scooter, {
          x: currentX,
        });

        /* Rotate wheels based on actual distance */

        const travelled = currentX - startX;

        const rotation =
          wheelRadius > 0
            ? (travelled / wheelRadius) *
              (180 / Math.PI)
            : 0;

        gsap.set(wheels, {
          rotation,
        });

        /* Suspension movement */

        if (scooterBody) {
          gsap.set(scooterBody, {
            y: Math.sin(travelled / 12) * 0.8,
          });
        }

        /* Drawing point follows rear wheel */

        const drawingPosition =
          currentX + rearWheelOffset;

        /* Draw road behind scooter */

        const roadProgress = gsap.utils.clamp(
          0,
          1,
          drawingPosition / journeyWidth
        );

        gsap.set(line, {
          strokeDashoffset:
            lineLength * (1 - roadProgress),
        });

        /* Draw every illustration behind scooter */

        drawingGroups.forEach((group) => {
          updateDrawing(
            group,
            drawingPosition,
            journey
          );
        });
      },

      onComplete: () => {
        /* Stop suspension movement */

        if (scooterBody) {
          gsap.set(scooterBody, {
            y: 0,
          });
        }

        /* Start continuous steam */

        steamAnimation.play();
      },
    },
    "journey"
  );

  /* ========================================
     ORDER NOW BUTTON
  ======================================== */

  if (button) {
    timeline.from(
      button,
      {
        y: 10,
        duration: 0.4,
        ease: "power2.out",
      },
      0.5
    );
  }

  return timeline;
}