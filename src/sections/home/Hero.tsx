"use client";

import { useRef } from "react";

import Button from "@/components/ui/Button";

import HeroTypography from "./HeroTypography";
import KitchenToDoor from "./KitchenToDoor";

import { useGSAP } from "@/lib/gsap";

import {
  createHeroAnimation,
} from "@/animations/hero.animation";

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!heroRef.current) return;

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reducedMotion) return;

      createHeroAnimation(heroRef.current);
    },
    {
      scope: heroRef,
    }
  );

  return (
    <section
      ref={heroRef}
      className="khana-hero"
    >

      <div className="khana-hero-inner">

        {/* Main brand typography */}

        <HeroTypography />

        {/* Handwritten message */}

        <div
          className="khana-hero-message"
          data-hero-annotation
        >
          Your favourite food,
          <br />
          from our kitchen
          <br />
          to your door.
        </div>

        {/* Brand descriptor */}

        <div
          className="khana-hero-description"
          data-hero-annotation
        >
          <span>KHANA</span>
          <span>CLOUD KITCHEN</span>
        </div>

        {/* Illustrated kitchen journey */}

        <KitchenToDoor />

        {/* Main CTA */}

        <div
          className="khana-hero-action"
          data-hero-button
        >
          <Button href="/menu">
            Order Now
          </Button>
        </div>

      </div>

    </section>
  );
}