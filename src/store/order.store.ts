"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { LocalOrder } from "@/types/order";

interface OrderState { order: LocalOrder | null; createOrder: (order: Omit<LocalOrder, "id" | "createdAt" | "status">) => LocalOrder; clearOrder: () => void; }

export const useOrderStore = create<OrderState>()(persist((set) => ({
  order: null,
  createOrder: (details) => {
    const order: LocalOrder = { ...details, id: `KH-${Math.floor(1000 + Math.random() * 9000)}`, createdAt: new Date().toISOString(), status: "received" };
    set({ order });
    return order;
  },
  clearOrder: () => set({ order: null }),
}), { name: "khana-last-order" }));

