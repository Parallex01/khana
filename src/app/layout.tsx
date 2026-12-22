import type { Metadata } from "next";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "KHANA — Cloud Kitchen",
    template: "%s | KHANA",
  },

  description:
    "Your favourite food, from our kitchen to your door. Explore the KHANA menu and create your own meal.",

  applicationName: "KHANA",

  keywords: [
    "KHANA",
    "Cloud Kitchen",
    "Food Delivery",
    "Indian Food",
    "Build Your Meal",
  ],

  icons: {
    icon: "/branding/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">

        <Navbar />

        {children}

        <Footer />

      </body>
    </html>
  );
}
