"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { getConfirmationSnapshot, type ConfirmationSnapshot } from "@/lib/orderConfirmation";
import { lkr } from "@/lib/format";

export default function OrderConfirmationClient() {
  const searchParams = useSearchParams();
  const orderNumber = searchParams.get("order");
  const [snapshot, setSnapshot] = useState<ConfirmationSnapshot | null | undefined>(undefined);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time read from sessionStorage post-mount to avoid an SSR/client markup mismatch
    setSnapshot(orderNumber ? getConfirmationSnapshot(orderNumber) : null);
  }, [orderNumber]);

  if (snapshot === undefined) {
    return <div className="mx-auto max-w-xl px-4 py-24 sm:px-6 lg:px-8" />;
  }

  if (!snapshot) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center sm:px-6 lg:px-8">
        <h1 className="display text-3xl sm:text-4xl">Order not found</h1>
        <p className="mt-4 text-sm text-ash">
          We couldn&apos;t find the details for this order in this browser session.
        </p>
        <Link
          href="/shop"
          className="mt-8 inline-block bg-ink px-8 py-3.5 text-xs font-semibold uppercase tracking-wider text-paper transition-colors hover:bg-smoke"
        >
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-24 sm:px-6 lg:px-8">
      <div className="text-center">
        <p className="text-xs font-semibold uppercase tracking-wider text-volt">
          Order confirmed
        </p>
        <h1 className="display mt-4 text-3xl sm:text-4xl">Thank you</h1>
        <p className="mt-4 text-sm text-ash">
          Your order <span className="font-semibold text-ink">{snapshot.orderNumber}</span> has
          been placed. A confirmation will be sent to {snapshot.email}.
        </p>
      </div>

      <div className="mt-10 border border-line p-6">
        <ul className="space-y-4">
          {snapshot.items.map((item) => (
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
                  <p className="text-sm font-semibold uppercase tracking-wide">{item.name}</p>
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
            <span>{lkr(snapshot.subtotal)}</span>
          </div>
          <div className="flex justify-between text-ash">
            <span>Delivery</span>
            <span>{snapshot.delivery === 0 ? "Free" : lkr(snapshot.delivery)}</span>
          </div>
          <div className="flex justify-between border-t border-line pt-2 text-base font-semibold">
            <span>Total</span>
            <span>{lkr(snapshot.total)}</span>
          </div>
        </div>
      </div>

      <div className="mt-10 text-center">
        <Link
          href="/shop"
          className="inline-block bg-ink px-8 py-3.5 text-xs font-semibold uppercase tracking-wider text-paper transition-colors hover:bg-smoke"
        >
          Continue shopping
        </Link>
      </div>
    </div>
  );
}
