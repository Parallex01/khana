import type { CartItem } from "@/types/cart";
export default function OrderReview({ items }: { items: CartItem[] }) { return <div className="khana-order-summary">{items.map((item) => <div className="summary-item" key={item.id}><span>{item.name} × {item.quantity}</span><strong>₹{item.price * item.quantity}</strong></div>)}</div>; }
