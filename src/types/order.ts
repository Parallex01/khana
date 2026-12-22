import type { CartItem } from "./cart";

export interface LocalOrder {
  id: string;
  createdAt: string;
  items: CartItem[];
  total: number;
  customerName: string;
  phone: string;
  address: string;
  status: "received" | "preparing" | "out-for-delivery";
}

