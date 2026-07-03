"use client";

import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, X } from "lucide-react";
import { useCart } from "@/components/cart/CartContext";
import { lkr } from "@/lib/format";

export default function CartPageClient() {
  const { items, remove, setQty, total } = useCart();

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
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="display text-4xl sm:text-5xl">Your Bag</h1>

      <ul className="mt-10 divide-y divide-line border-y border-line">
        {items.map((item) => (
          <li key={item.id} className="flex gap-4 py-6">
            <div className="relative h-28 w-24 shrink-0 overflow-hidden bg-smoke">
              <Image src={item.image} alt={item.name} fill sizes="96px" className="object-cover" />
            </div>
            <div className="flex flex-1 flex-col justify-between">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wide">{item.name}</p>
                  <p className="mt-0.5 text-xs text-ash">
                    {item.color} · {item.size}
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="Remove item"
                  onClick={() => remove(item.id)}
                  className="text-ash hover:text-ink"
                >
                  <X size={16} />
                </button>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 border border-line px-2 py-1">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQty(item.id, item.qty - 1)}
                  >
                    <Minus size={14} />
                  </button>
                  <span className="w-4 text-center text-xs">{item.qty}</span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQty(item.id, item.qty + 1)}
                  >
                    <Plus size={14} />
                  </button>
                </div>
                <p className="text-sm font-semibold">{lkr(item.price * item.qty)}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-8 flex flex-col items-end gap-4">
        <div className="flex w-full max-w-xs justify-between text-base font-semibold sm:max-w-sm">
          <span>Subtotal</span>
          <span>{lkr(total)}</span>
        </div>
        <Link
          href="/checkout"
          className="w-full max-w-xs bg-ink py-3.5 text-center text-xs font-semibold uppercase tracking-wider text-paper transition-colors hover:bg-smoke sm:max-w-sm"
        >
          Checkout
        </Link>
      </div>
    </div>
  );
}
