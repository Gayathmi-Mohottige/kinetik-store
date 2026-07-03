import type { CartItem } from "@/components/cart/CartContext";
import type { PaymentMethod } from "@/lib/orders";

export type ConfirmationSnapshot = {
  orderNumber: string;
  email: string;
  paymentMethod: PaymentMethod;
  items: CartItem[];
  subtotal: number;
  delivery: number;
  total: number;
};

const KEY_PREFIX = "kinetik-order-";

export function saveConfirmationSnapshot(snapshot: ConfirmationSnapshot): void {
  if (typeof window === "undefined") return;
  window.sessionStorage.setItem(
    `${KEY_PREFIX}${snapshot.orderNumber}`,
    JSON.stringify(snapshot)
  );
}

export function getConfirmationSnapshot(orderNumber: string): ConfirmationSnapshot | null {
  if (typeof window === "undefined") return null;
  const raw = window.sessionStorage.getItem(`${KEY_PREFIX}${orderNumber}`);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as ConfirmationSnapshot;
  } catch {
    return null;
  }
}
