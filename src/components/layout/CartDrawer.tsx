"use client";
import Link from "next/link";
import { useCartStore, cartSubtotal } from "@/store/cart.store";
export default function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) { const items = useCartStore((state) => state.items); if (!open) return null; return <aside className="cart-drawer" aria-label="Your bag"><button type="button" onClick={onClose}>CLOSE</button><h2>YOUR BAG</h2>{items.length ? <><p>{items.length} item{items.length === 1 ? "" : "s"}</p><strong>₹{cartSubtotal(items)}</strong><Link href="/cart" onClick={onClose}>VIEW BAG →</Link></> : <p>Your bag is empty.</p>}</aside>; }
