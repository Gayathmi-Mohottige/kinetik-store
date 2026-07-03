import { Suspense } from "react";
import OrderConfirmationClient from "@/components/checkout/OrderConfirmationClient";

export const metadata = {
  title: "Order Confirmed — KINETIK",
};

export default function OrderConfirmationPage() {
  return (
    <Suspense fallback={null}>
      <OrderConfirmationClient />
    </Suspense>
  );
}
