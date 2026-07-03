"use client";

import Link from "next/link";
import { useWishlist } from "@/components/wishlist/WishlistContext";
import { getProduct } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

export default function WishlistPageClient() {
  const { slugs } = useWishlist();
  const products = slugs.map(getProduct).filter((p) => p !== undefined);

  if (products.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center sm:px-6 lg:px-8">
        <h1 className="display text-3xl sm:text-4xl">Your wishlist is empty</h1>
        <p className="mt-4 text-sm text-ash">
          Tap the heart on any product to save it here.
        </p>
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
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="display text-4xl sm:text-5xl">Wishlist</h1>
      <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </div>
  );
}
