"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/cart/CartContext";
import { lkr } from "@/lib/format";
import { generateOrderId, loadPayhereScript, type PayherePayment } from "@/lib/payhere";
import { saveOrder, type PaymentMethod as OrderPaymentMethod } from "@/lib/orders";
import { saveConfirmationSnapshot } from "@/lib/orderConfirmation";

const FREE_DELIVERY_THRESHOLD = 10000;
const DELIVERY_FEE = 500;

type PaymentMethod = "card" | "cod";

type ShippingDetails = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
};

const EMPTY_SHIPPING: ShippingDetails = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  address: "",
  city: "",
};

export default function CheckoutClient() {
  const router = useRouter();
  const { items, total, clear } = useCart();
  const [shipping, setShipping] = useState<ShippingDetails>(EMPTY_SHIPPING);
  const [method, setMethod] = useState<PaymentMethod>("card");
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const delivery = items.length === 0 || total >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const grandTotal = total + delivery;

  function updateField<K extends keyof ShippingDetails>(key: K, value: ShippingDetails[K]) {
    setShipping((prev) => ({ ...prev, [key]: value }));
  }

  function shippingComplete() {
    return (
      shipping.firstName.trim() &&
      shipping.lastName.trim() &&
      shipping.email.trim() &&
      shipping.phone.trim() &&
      shipping.address.trim() &&
      shipping.city.trim()
    );
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (!shippingComplete()) {
      setError("Please fill in all shipping details.");
      return;
    }
    if (items.length === 0) {
      setError("Your bag is empty.");
      return;
    }

    const orderId = generateOrderId();
    // Snapshot before clear() empties the cart.
    const orderItems = items;
    const orderSubtotal = total;
    const orderDelivery = delivery;
    const orderTotal = grandTotal;

    function completeOrder(status: "cod" | "paid", paymentMethod: OrderPaymentMethod) {
      clear();
      saveConfirmationSnapshot({
        orderNumber: orderId,
        email: shipping.email,
        paymentMethod,
        items: orderItems,
        subtotal: orderSubtotal,
        delivery: orderDelivery,
        total: orderTotal,
      });
      saveOrder({
        orderNumber: orderId,
        status,
        paymentMethod,
        items: orderItems,
        subtotal: orderSubtotal,
        delivery: orderDelivery,
        total: orderTotal,
        shipping,
      }).catch(() => {
        // Order still succeeded for the customer; Supabase logging is best-effort.
      });
      router.push(`/order-confirmation?order=${orderId}`);
    }

    if (method === "cod") {
      completeOrder("cod", "cod");
      return;
    }

    setProcessing(true);
    try {
      const res = await fetch("/api/payhere", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId, amount: grandTotal, currency: "LKR" }),
      });
      if (!res.ok) throw new Error("Could not start payment. Please try again.");
      const { merchantId, hash } = (await res.json()) as {
        merchantId: string;
        hash: string;
      };

      const payhere = await loadPayhereScript();

      const payment: PayherePayment = {
        sandbox: true,
        merchant_id: merchantId,
        return_url: `${window.location.origin}/order-confirmation?order=${orderId}`,
        cancel_url: `${window.location.origin}/checkout`,
        notify_url: `${window.location.origin}/api/payhere/notify`,
        order_id: orderId,
        items: items.map((i) => i.name).join(", ").slice(0, 255),
        amount: grandTotal.toFixed(2),
        currency: "LKR",
        first_name: shipping.firstName,
        last_name: shipping.lastName,
        email: shipping.email,
        phone: shipping.phone,
        address: shipping.address,
        city: shipping.city,
        country: "Sri Lanka",
        hash,
      };

      payhere.onCompleted = () => {
        setProcessing(false);
        completeOrder("paid", "card");
      };
      payhere.onDismissed = () => {
        setProcessing(false);
      };
      payhere.onError = (message) => {
        setError(`Payment failed: ${message}`);
        setProcessing(false);
      };

      payhere.startPayment(payment);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setProcessing(false);
    }
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center sm:px-6 lg:px-8">
        <h1 className="display text-3xl sm:text-4xl">Your bag is empty</h1>
        <Link
          href="/shop"
          className="mt-8 inline-block bg-ink px-8 py-3.5 text-xs font-semibold uppercase tracking-wider text-paper transition-colors hover:bg-smoke"
        >
          Shop now
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="display text-4xl sm:text-5xl">Checkout</h1>

      <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_400px]">
        <form onSubmit={handleSubmit} className="order-2 lg:order-1">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-ash">
            Shipping details
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="firstName" className="sr-only">
                First name
              </label>
              <input
                id="firstName"
                required
                placeholder="First name"
                value={shipping.firstName}
                onChange={(e) => updateField("firstName", e.target.value)}
                className="w-full border border-line bg-paper px-4 py-3 text-sm outline-none focus:border-ink"
              />
            </div>
            <div>
              <label htmlFor="lastName" className="sr-only">
                Last name
              </label>
              <input
                id="lastName"
                required
                placeholder="Last name"
                value={shipping.lastName}
                onChange={(e) => updateField("lastName", e.target.value)}
                className="w-full border border-line bg-paper px-4 py-3 text-sm outline-none focus:border-ink"
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="email" className="sr-only">
                Email
              </label>
              <input
                id="email"
                required
                type="email"
                placeholder="Email"
                value={shipping.email}
                onChange={(e) => updateField("email", e.target.value)}
                className="w-full border border-line bg-paper px-4 py-3 text-sm outline-none focus:border-ink"
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="phone" className="sr-only">
                Phone
              </label>
              <input
                id="phone"
                required
                type="tel"
                placeholder="Phone"
                value={shipping.phone}
                onChange={(e) => updateField("phone", e.target.value)}
                className="w-full border border-line bg-paper px-4 py-3 text-sm outline-none focus:border-ink"
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="address" className="sr-only">
                Address
              </label>
              <input
                id="address"
                required
                placeholder="Address"
                value={shipping.address}
                onChange={(e) => updateField("address", e.target.value)}
                className="w-full border border-line bg-paper px-4 py-3 text-sm outline-none focus:border-ink"
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="city" className="sr-only">
                City
              </label>
              <input
                id="city"
                required
                placeholder="City"
                value={shipping.city}
                onChange={(e) => updateField("city", e.target.value)}
                className="w-full border border-line bg-paper px-4 py-3 text-sm outline-none focus:border-ink"
              />
            </div>
          </div>

          <h2 className="mt-10 text-xs font-semibold uppercase tracking-wider text-ash">
            Payment method
          </h2>
          <div className="mt-4 space-y-3">
            <label
              className={`flex cursor-pointer items-center gap-3 border px-4 py-3.5 text-sm transition-colors ${
                method === "card" ? "border-ink" : "border-line"
              }`}
            >
              <input
                type="radio"
                name="method"
                checked={method === "card"}
                onChange={() => setMethod("card")}
              />
              Card payment via PayHere (sandbox)
            </label>
            <label
              className={`flex cursor-pointer items-center gap-3 border px-4 py-3.5 text-sm transition-colors ${
                method === "cod" ? "border-ink" : "border-line"
              }`}
            >
              <input
                type="radio"
                name="method"
                checked={method === "cod"}
                onChange={() => setMethod("cod")}
              />
              Pay on delivery / bank transfer
            </label>
          </div>

          {error && <p className="mt-4 text-sm font-semibold text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={processing}
            className="mt-8 w-full bg-ink py-4 text-xs font-semibold uppercase tracking-wider text-paper transition-colors hover:bg-smoke disabled:opacity-60"
          >
            {processing
              ? "Processing..."
              : method === "card"
                ? `Pay ${lkr(grandTotal)}`
                : "Place order"}
          </button>
        </form>

        <div className="order-1 border border-line p-6 lg:order-2">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-ash">
            Order summary
          </h2>
          <ul className="mt-4 space-y-4">
            {items.map((item) => (
              <li key={item.id} className="flex gap-3">
                <div className="relative h-16 w-14 shrink-0 overflow-hidden bg-smoke">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-wide">
                      {item.name}
                    </p>
                    <p className="text-xs text-ash">
                      {item.color} · {item.size} · Qty {item.qty}
                    </p>
                  </div>
                  <p className="shrink-0 text-sm font-semibold">
                    {lkr(item.price * item.qty)}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-6 space-y-2 border-t border-line pt-4 text-sm">
            <div className="flex justify-between text-ash">
              <span>Subtotal</span>
              <span>{lkr(total)}</span>
            </div>
            <div className="flex justify-between text-ash">
              <span>Delivery</span>
              <span>{delivery === 0 ? "Free" : lkr(delivery)}</span>
            </div>
            <div className="flex justify-between border-t border-line pt-2 text-base font-semibold">
              <span>Total</span>
              <span>{lkr(grandTotal)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
