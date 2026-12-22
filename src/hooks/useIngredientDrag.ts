"use client";
import { useCallback } from "react";
export function useIngredientDrag(onAdd: (id: string) => void) { const onDrop = useCallback((event: React.DragEvent) => { event.preventDefault(); const id = event.dataTransfer.getData("text/plain"); if (id) onAdd(id); }, [onAdd]); return { onDragOver: (event: React.DragEvent) => event.preventDefault(), onDrop }; }
