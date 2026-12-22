export interface NavigationItem {
  label: string;
  href: string;
}

export const mainNavigation: NavigationItem[] = [
  {
    label: "Menu",
    href: "/menu",
  },
  {
    label: "Build Your Meal",
    href: "/build-your-meal",
  },
  {
    label: "About",
    href: "/about",
  },
  {
    label: "Track Order",
    href: "/track-order",
  },
];

export const footerNavigation = {
  explore: [
    { label: "Home", href: "/" },
    { label: "Menu", href: "/menu" },
    {
      label: "Build Your Meal",
      href: "/build-your-meal",
    },
    { label: "About KHANA", href: "/about" },
  ],

  support: [
    {
      label: "Track Order",
      href: "/track-order",
    },
    { label: "Contact", href: "/contact" },
    { label: "FAQs", href: "/faq" },
  ],

  legal: [
    {
      label: "Privacy Policy",
      href: "/privacy",
    },
    {
      label: "Terms & Conditions",
      href: "/terms",
    },
  ],
};