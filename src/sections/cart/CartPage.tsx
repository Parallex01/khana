"use client";

import Link from "next/link";
import Image from "next/image";
import PageShell from "@/components/ui/PageShell";
import { cartSubtotal, useCartStore } from "@/store/cart.store";

export default function CartPage() {
  const { items, setQuantity, removeItem } = useCartStore();
  const subtotal = cartSubtotal(items);
  const delivery = subtotal > 0 ? 30 : 0;
  const total = subtotal + delivery;
  return <PageShell eyebrow="YOUR ORDER" title={items.length ? "GOOD CHOICES." : "ROOM FOR ONE MORE?"} intro={items.length ? "Check the build, adjust the portions and send it to checkout when it feels right." : "Your bag is waiting for something delicious."}>
    {!items.length ? <div className="khana-empty-state"><div className="khana-empty-mark">+</div><h2>Nothing here yet.</h2><p>Pick a house favourite or build a bowl from scratch.</p><div className="empty-actions"><Link className="khana-button khana-button-primary" href="/menu">START WITH THE MENU</Link><Link className="khana-text-link" href="/build-your-meal">BUILD A BOWL →</Link></div></div> : <div className="cart-layout"><div className="cart-lines">{items.map((item) => <article className="cart-line" key={item.id}>{item.image && <Image src={item.image} alt="" width={105} height={105} />}{!item.image && <div className="cart-line-placeholder">KHANA</div>}<div className="cart-line-info"><p>{item.meta ?? "House favourite"}</p><h2>{item.name}</h2><strong>₹{item.price}</strong></div><div className="cart-line-controls"><button type="button" onClick={() => setQuantity(item.id, item.quantity - 1)} aria-label={`Decrease ${item.name}`}>−</button><span>{item.quantity}</span><button type="button" onClick={() => setQuantity(item.id, item.quantity + 1)} aria-label={`Increase ${item.name}`}>+</button><button className="remove-line" type="button" onClick={() => removeItem(item.id)}>REMOVE</button></div></article>)}</div><aside className="cart-summary"><p className="khana-page-eyebrow">AT A GLANCE</p><div><span>Food</span><strong>₹{subtotal}</strong></div><div><span>Delivery</span><strong>₹{delivery}</strong></div><div className="summary-total"><span>Total</span><strong>₹{total}</strong></div><Link className="khana-button khana-button-primary" href="/checkout">CONTINUE TO CHECKOUT</Link><Link className="khana-text-link" href="/menu">ADD SOMETHING ELSE →</Link></aside></div>}
  </PageShell>;
}

