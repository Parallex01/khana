"use client";

import { create } from "zustand";

interface MealBuilderState { selectedIds: string[]; addIngredient: (id: string) => void; removeIngredient: (id: string) => void; reset: () => void; }

export const useMealBuilderStore = create<MealBuilderState>((set) => ({
  selectedIds: [],
  addIngredient: (id) => set((state) => state.selectedIds.includes(id) ? state : { selectedIds: [...state.selectedIds, id] }),
  removeIngredient: (id) => set((state) => ({ selectedIds: state.selectedIds.filter((item) => item !== id) })),
  reset: () => set({ selectedIds: [] }),
}));

