"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartState } from "@/types/cart";

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      addItem: (item, quantity = 1) => set((state) => {
        const existing = state.items.find((entry) => entry.id === item.id);
        if (existing) {
          return { items: state.items.map((entry) => entry.id === item.id ? { ...entry, quantity: entry.quantity + quantity } : entry) };
        }
        return { items: [...state.items, { ...item, quantity }] };
      }),
      removeItem: (id) => set((state) => ({ items: state.items.filter((item) => item.id !== id) })),
      setQuantity: (id, quantity) => set((state) => ({ items: quantity <= 0 ? state.items.filter((item) => item.id !== id) : state.items.map((item) => item.id === id ? { ...item, quantity } : item) })),
      clear: () => set({ items: [] }),
    }),
    { name: "khana-cart" },
  ),
);

export const cartSubtotal = (items: { price: number; quantity: number }[]) => items.reduce((total, item) => total + item.price * item.quantity, 0);

