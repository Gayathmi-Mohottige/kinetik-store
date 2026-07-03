"use client";

import { useState } from "react";
import { useCart } from "@/components/cart/CartContext";
import { whatsappLink } from "@/lib/whatsapp";
import type { Product } from "@/lib/products";
import SizeGuide from "@/components/shop/SizeGuide";
import WishlistButton from "@/components/wishlist/WishlistButton";

export default function AddToCart({ product }: { product: Product }) {
  const [color, setColor] = useState(product.colors[0]);
  const [size, setSize] = useState<string | null>(null);
  const [sizeError, setSizeError] = useState(false);
  const { add } = useCart();

  function handleAdd() {
    if (!size) {
      setSizeError(true);
      return;
    }
    add({
      slug: product.slug,
      name: product.name,
      price: product.price,
      size,
      color,
      image: product.images[0],
    });
  }

  const whatsappMessage = `Hi KINETIK, I'd like to ask about the ${product.name}${
    size ? ` (size ${size}` : ""
  }${size ? `, ${color})` : color ? ` in ${color}` : ""}.`;

  return (
    <div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-ash">
          Colour — {color}
        </p>
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Colour">
          {product.colors.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={color === c}
              onClick={() => setColor(c)}
              className={`border px-3 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                color === c
                  ? "border-ink bg-ink text-paper"
                  : "border-line text-ink hover:border-ink"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold uppercase tracking-wider text-ash">
            Size{size ? ` — ${size}` : ""}
          </p>
          <SizeGuide category={product.category} slug={product.slug} />
        </div>
        <div
          className="mt-3 flex flex-wrap gap-2"
          role="group"
          aria-label="Size"
          aria-describedby={sizeError ? "size-error" : undefined}
        >
          {product.sizes.map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={size === s}
              onClick={() => {
                setSize(s);
                setSizeError(false);
              }}
              className={`border px-3 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                size === s
                  ? "border-ink bg-ink text-paper"
                  : "border-line text-ink hover:border-ink"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
        {sizeError && (
          <p id="size-error" role="alert" className="mt-2 text-xs font-semibold text-red-600">
            Please select a size.
          </p>
        )}
      </div>

      <button
        type="button"
        onClick={handleAdd}
        className="mt-8 w-full bg-ink py-4 text-xs font-semibold uppercase tracking-wider text-paper transition-colors hover:bg-smoke"
      >
        Add to bag
      </button>

      <a
        href={whatsappLink(whatsappMessage)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 flex w-full items-center justify-center gap-2 border border-line py-4 text-xs font-semibold uppercase tracking-wider text-ink transition-colors hover:border-ink"
      >
        Ask on WhatsApp
      </a>

      <WishlistButton slug={product.slug} />
    </div>
  );
}
