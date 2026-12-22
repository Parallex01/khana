"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import PageShell from "@/components/ui/PageShell";
import { cartSubtotal, useCartStore } from "@/store/cart.store";
import { useOrderStore } from "@/store/order.store";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, clear } = useCartStore();
  const createOrder = useOrderStore((state) => state.createOrder);
  const [details, setDetails] = useState({ name: "", phone: "", address: "" });
  const [error, setError] = useState("");
  const subtotal = cartSubtotal(items);
  const total = subtotal + (items.length ? 30 : 0);
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!items.length) return;
    if (!details.name || !details.phone || !details.address) { setError("Fill in the delivery details before placing the order."); return; }
    createOrder({ items, total, customerName: details.name, phone: details.phone, address: details.address });
    clear();
    router.push("/order-success");
  }
  return <PageShell eyebrow="CHECKOUT" title="ALMOST THERE." intro="Tell us where to send the good stuff. This demo keeps your order local and does not process a payment.">
    {!items.length ? <div className="khana-empty-state"><h2>Your cart is empty.</h2><p>There’s nothing to check out yet.</p><Link className="khana-button khana-button-primary" href="/menu">BACK TO MENU</Link></div> : <div className="khana-checkout-grid"><form className="khana-form checkout-form" onSubmit={submit}><p className="khana-page-eyebrow">DELIVERY DETAILS</p><label>Full name<input required value={details.name} onChange={(event) => setDetails({ ...details, name: event.target.value })} placeholder="Your name" /></label><label>Phone number<input required inputMode="tel" value={details.phone} onChange={(event) => setDetails({ ...details, phone: event.target.value })} placeholder="10-digit number" /></label><label>Delivery address<textarea required rows={4} value={details.address} onChange={(event) => setDetails({ ...details, address: event.target.value })} placeholder="Flat, building, street, area" /></label>{error && <p className="form-error" role="alert">{error}</p>}<button className="khana-button khana-button-primary" type="submit">PLACE LOCAL ORDER</button><small className="checkout-note">No payment is taken here. Connect a payment provider and delivery API before going live.</small></form><aside className="khana-order-summary"><p className="khana-page-eyebrow">ORDER SUMMARY</p>{items.map((item) => <div className="summary-item" key={item.id}><span>{item.name} × {item.quantity}</span><strong>₹{item.price * item.quantity}</strong></div>)}<div className="summary-total"><span>Total</span><strong>₹{total}</strong></div><p className="checkout-note">Delivery is estimated at ₹30 for this prototype.</p></aside></div>}
  </PageShell>;
}

