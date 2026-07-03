"use client";

import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { X, Minus, Plus } from "lucide-react";
import { useCart } from "@/components/cart/CartContext";
import { lkr } from "@/lib/format";

const FREE_DELIVERY_THRESHOLD = 10000;

export default function CartDrawer() {
  const { items, remove, setQty, total, open, setOpen } = useCart();

  const remaining = Math.max(FREE_DELIVERY_THRESHOLD - total, 0);
  const progress = Math.min((total / FREE_DELIVERY_THRESHOLD) * 100, 100);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-ink/50"
            onClick={() => setOpen(false)}
          />
          <motion.aside
            key="drawer"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3, ease: "easeInOut" }}
            className="fixed inset-y-0 right-0 z-[70] flex h-full w-full max-w-md flex-col bg-paper"
            style={{ willChange: "transform" }}
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <h2 className="display text-lg">Your Bag</h2>
              <button
                type="button"
                aria-label="Close cart"
                onClick={() => setOpen(false)}
              >
                <X size={22} />
              </button>
            </div>

            <div className="border-b border-line px-5 py-4">
              {remaining > 0 ? (
                <p className="text-xs text-ash">
                  Add <span className="font-semibold text-ink">{lkr(remaining)}</span> more
                  for free delivery
                </p>
              ) : (
                <p className="text-xs font-semibold text-ink">
                  You&apos;ve unlocked free delivery
                </p>
              )}
              <div className="mt-2 h-1.5 w-full overflow-hidden bg-line">
                <div
                  className="h-full bg-volt transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4">
              {items.length === 0 ? (
                <p className="mt-10 text-center text-sm text-ash">Your bag is empty.</p>
              ) : (
                <ul className="space-y-6">
                  {items.map((item) => (
                    <li key={item.id} className="flex gap-4">
                      <div className="relative h-24 w-20 shrink-0 overflow-hidden bg-smoke">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-sm font-semibold uppercase tracking-wide">
                              {item.name}
                            </p>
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
                          <p className="text-sm font-semibold">
                            {lkr(item.price * item.qty)}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="border-t border-line px-5 py-5">
              <div className="mb-4 flex items-center justify-between text-sm">
                <span className="text-ash">Subtotal</span>
                <span className="font-semibold">{lkr(total)}</span>
              </div>
              <Link
                href="/checkout"
                onClick={() => setOpen(false)}
                className={`block w-full py-3.5 text-center text-xs font-semibold uppercase tracking-wider transition-colors ${
                  items.length === 0
                    ? "pointer-events-none bg-line text-ash"
                    : "bg-ink text-paper hover:bg-smoke"
                }`}
              >
                Checkout
              </Link>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
