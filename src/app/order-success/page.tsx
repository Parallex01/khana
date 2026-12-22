"use client";

import Link from "next/link";
import { useOrderStore } from "@/store/order.store";

export default function Page() {
  const order = useOrderStore((state) => state.order);
  return <main className="khana-success khana-container"><p className="khana-page-eyebrow">{order ? "LOCAL ORDER CONFIRMED" : "KHANA"}</p><h1 className="display-heading">{order ? <>THE GOOD STUFF<br />IS ON ITS WAY.</> : <>NO ORDER<br />HERE YET.</>}</h1>{order ? <><p>Order <strong>{order.id}</strong> is saved on this device as a prototype order.</p><p className="checkout-note">No payment was processed and no kitchen or delivery service was contacted.</p><div className="success-actions"><Link className="khana-button khana-button-primary" href="/track-order">VIEW LOCAL STATUS</Link><Link className="khana-text-link" href="/menu">KEEP EATING →</Link></div></> : <Link className="khana-button khana-button-primary" href="/menu">START AN ORDER</Link>}</main>;
}
