export const siteConfig = {
  name: "KHANA",

  tagline:
    "Your favourite food, from our kitchen to your door.",

  description:
    "A contemporary cloud kitchen built around flavour, convenience and customizable meals.",

  branding: {
    logo: "/branding/logo.svg",
    logoWhite: "/branding/logo-white.svg",
    wordmark: "/branding/wordmark.svg",
    favicon: "/branding/favicon.svg",
  },

  colors: {
    red: "#D10D14",
    black: "#101010",
    white: "#F5F5F5",
    surface: "#202020",
  },

  currency: {
    code: "INR",
    locale: "en-IN",
    symbol: "₹",
  },

  contact: {
    phone: "",
    email: "",
    address: "",
  },

  social: {
    instagram: "",
    facebook: "",
    whatsapp: "",
  },

  routes: {
    home: "/",
    menu: "/menu",
    buildMeal: "/build-your-meal",
    about: "/about",
    cart: "/cart",
    checkout: "/checkout",
    trackOrder: "/track-order",
    contact: "/contact",
    faq: "/faq",
  },
} as const;