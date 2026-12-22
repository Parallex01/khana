"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

import { mainNavigation } from "@/data/navigation";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export default function MobileMenu({
  open,
  onClose,
}: MobileMenuProps) {
  const pathname = usePathname();
  const reducedMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {open && (
        <motion.nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="khana-mobile-menu"

          initial={{
            clipPath: "inset(0 0 100% 0)",
          }}

          animate={{
            clipPath: "inset(0 0 0% 0)",
          }}

          exit={{
            clipPath: "inset(0 0 100% 0)",
          }}

          transition={{
            duration: reducedMotion ? 0 : 0.4,
            ease: [0.76, 0, 0.24, 1],
          }}
        >
          <div className="khana-mobile-menu-content">

            <Link
              href="/"
              onClick={onClose}
              className="khana-mobile-nav-link"
            >
              Home
            </Link>

            {mainNavigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={cn(
                  "khana-mobile-nav-link",
                  pathname === item.href &&
                    "is-active"
                )}
              >
                {item.label}
              </Link>
            ))}

            <Link
              href="/contact"
              onClick={onClose}
              className="khana-mobile-nav-link"
            >
              Contact
            </Link>

            <Link
              href="/menu"
              onClick={onClose}
              className="khana-mobile-order"
            >
              Order Now
            </Link>

          </div>

          <div
            className="khana-mobile-wordmark"
            aria-hidden="true"
          >
            KHANA
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
