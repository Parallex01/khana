"use client";

import { useState } from "react";
import Link from "next/link";
import { useCartStore } from "@/store/cart.store";

export default function DishActions({ id, name, price, image }: { id: string; name: string; price: number; image: string }) {
  const addItem = useCartStore((state) => state.addItem);
  const [added, setAdded] = useState(false);
  return added ? <div className="dish-added"><span>ADDED TO YOUR BAG ✓</span><Link href="/cart">VIEW BAG →</Link></div> : <button className="khana-button khana-button-primary" type="button" onClick={() => { addItem({ id, name, price, image }); setAdded(true); }}>ADD TO ORDER</button>;
}

