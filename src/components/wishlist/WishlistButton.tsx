"use client";

import { Heart } from "lucide-react";
import { useWishlist } from "@/components/wishlist/WishlistContext";

export default function WishlistButton({
  slug,
  variant = "standalone",
}: {
  slug: string;
  variant?: "standalone" | "overlay";
}) {
  const { has, toggle } = useWishlist();
  const active = has(slug);

  if (variant === "overlay") {
    return (
      <button
        type="button"
        aria-label={active ? "Remove from wishlist" : "Add to wishlist"}
        aria-pressed={active}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          toggle(slug);
        }}
        className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center bg-paper/90 text-ink transition-transform hover:scale-110"
      >
        <Heart size={16} strokeWidth={1.5} fill={active ? "currentColor" : "none"} />
      </button>
    );
  }

  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={() => toggle(slug)}
      className="mt-3 flex w-full items-center justify-center gap-2 border border-line py-4 text-xs font-semibold uppercase tracking-wider text-ink transition-colors hover:border-ink"
    >
      <Heart size={16} strokeWidth={1.5} fill={active ? "currentColor" : "none"} />
      {active ? "In your wishlist" : "Add to wishlist"}
    </button>
  );
}
