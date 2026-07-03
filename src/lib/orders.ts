import { supabase } from "@/lib/supabase";
import type { CartItem } from "@/components/cart/CartContext";

export type OrderStatus = "paid" | "cod" | "failed";
export type PaymentMethod = "card" | "cod";

export type ShippingInfo = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
};

export type OrderRecord = {
  id: string;
  order_number: string;
  status: OrderStatus;
  payment_method: PaymentMethod;
  items: CartItem[];
  subtotal: number;
  delivery: number;
  total: number;
  shipping: ShippingInfo;
  created_at: string;
};

export async function saveOrder(order: {
  orderNumber: string;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  items: CartItem[];
  subtotal: number;
  delivery: number;
  total: number;
  shipping: ShippingInfo;
}): Promise<void> {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return; // guest checkout — no account to attach the order to

  await supabase.from("orders").insert({
    user_id: user.id,
    order_number: order.orderNumber,
    status: order.status,
    payment_method: order.paymentMethod,
    items: order.items,
    subtotal: order.subtotal,
    delivery: order.delivery,
    total: order.total,
    shipping: order.shipping,
  });
}

export async function getOrders(): Promise<OrderRecord[]> {
  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data as OrderRecord[];
}
