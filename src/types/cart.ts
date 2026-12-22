export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
  meta?: string;
}

export interface CartState {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
  removeItem: (id: string) => void;
  setQuantity: (id: string, quantity: number) => void;
  clear: () => void;
}

