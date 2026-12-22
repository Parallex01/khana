export const DELIVERY_FEE = 30;
export function getOrderTotal(subtotal: number) { return subtotal > 0 ? subtotal + DELIVERY_FEE : 0; }
