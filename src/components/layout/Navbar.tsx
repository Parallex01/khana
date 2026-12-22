"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  ShoppingBag,
  Menu,
  X,
} from "lucide-react";

import MobileMenu from "./MobileMenu";

import { mainNavigation } from "@/data/navigation";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/store/cart.store";

export default function Navbar() {
  const pathname = usePathname();

  const [menuOpen, setMenuOpen] =
    useState(false);
  const itemCount = useCartStore((state) =>
    state.items.reduce((total, item) => total + item.quantity, 0)
  );

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, []);

  return (
    <header className="khana-navbar">
      <div className="khana-navbar-inner">

        {/* BRAND */}

        <Link
          href="/"
          className="khana-navbar-logo"
          aria-label="KHANA Home"
          onClick={() => setMenuOpen(false)}
        >
          KHANA
        </Link>

        {/* DESKTOP NAVIGATION */}

        <nav
          className="khana-desktop-navigation"
          aria-label="Main navigation"
        >
          {mainNavigation.map((item) => {
            const active =
              pathname === item.href ||
              pathname.startsWith(
                `${item.href}/`
              );

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={
                  active ? "page" : undefined
                }
                className={cn(
                  "khana-nav-link",
                  active && "is-active"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* NAVIGATION ACTIONS */}

        <div className="khana-navbar-actions">

          <Link
            href="/cart"
            className="khana-cart-link"
            aria-label="Shopping bag"
            onClick={() => setMenuOpen(false)}
          >
            <ShoppingBag
              size={24}
              strokeWidth={1.8}
            />
            {itemCount > 0 && (
              <span className="khana-cart-count" aria-label={`${itemCount} items in bag`}>
                {itemCount}
              </span>
            )}
          </Link>

          <Link
            href="/menu"
            className="khana-navbar-order"
            onClick={() => setMenuOpen(false)}
          >
            Order Now
          </Link>

          <button
            type="button"
            className="khana-mobile-toggle"
            aria-label={
              menuOpen
                ? "Close navigation"
                : "Open navigation"
            }
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() =>
              setMenuOpen((previous) => !previous)
            }
          >
            {menuOpen ? (
              <X size={28} strokeWidth={1.8} />
            ) : (
              <Menu size={28} strokeWidth={1.8} />
            )}
          </button>

        </div>
      </div>

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
      />
    </header>
  );
}
