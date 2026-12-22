"use client";
import { useMealBuilderStore } from "@/store/meal-builder.store";
import { ingredients } from "@/data/ingredients";
export function useMealBuilder() { const state = useMealBuilderStore(); const selected = state.selectedIds.map((id) => ingredients.find((ingredient) => ingredient.id === id)).filter(Boolean); return { ...state, selected, price: selected.reduce((sum, ingredient) => sum + (ingredient?.price ?? 0), 0) }; }
