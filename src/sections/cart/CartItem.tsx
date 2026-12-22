import type { CartItem as CartItemType } from "@/types/cart";
export default function CartItem({ item }: { item: CartItemType }) { return <article className="cart-line"><div className="cart-line-placeholder">KHANA</div><div className="cart-line-info"><h2>{item.name}</h2><strong>₹{item.price}</strong></div></article>; }
