import { Suspense } from "react";
import ShopClient from "@/components/shop/ShopClient";

export const metadata = {
  title: "Shop All — KINETIK",
  description: "Browse the full KINETIK activewear collection.",
};

export default function ShopPage() {
  return (
    <Suspense fallback={null}>
      <ShopClient />
    </Suspense>
  );
}
