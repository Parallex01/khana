"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

import { mainNavigation } from "@/data/navigation";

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

  const links = [
    { label: "Home", href: "/" },
    ...mainNavigation,
    { label: "Contact", href: "/contact/" },
  ];

  useEffect(() => {
    if (!open) return;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow =
        previousOverflow;
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="khana-mobile-menu"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{
            duration: reducedMotion ? 0 : 0.22,
          }}
        >
          <div className="khana-mobile-menu-content">
            <div className="khana-mobile-links">
              {links.map((item) => {
                const href =
                  item.href.replace(/\/$/, "") || "/";

                const current =
                  pathname.replace(/\/$/, "") || "/";

                const active =
                  current === href ||
                  (href !== "/" &&
                    current.startsWith(`${href}/`));

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    aria-current={
                      active ? "page" : undefined
                    }
                    className={
                      `khana-mobile-nav-link ${
                        active ? "is-active" : ""
                      }`
                    }
                  >
                    <span>{item.label}</span>

                    <ArrowUpRight
                      size={19}
                      strokeWidth={1.5}
                    />
                  </Link>
                );
              })}
            </div>

            <Link
              href="/menu/"
              onClick={onClose}
              className="khana-mobile-order"
            >
              Order now
              <ArrowUpRight size={19} />
            </Link>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}