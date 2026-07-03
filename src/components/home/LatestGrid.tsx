import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { newArrivals, bestsellers } from "@/lib/products";

export default function LatestGrid() {
  const latest = newArrivals();
  const products = (latest.length >= 4 ? latest : bestsellers()).slice(0, 8);

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mb-10 flex items-end justify-between">
        <h2 className="display text-3xl sm:text-4xl">Shop the latest</h2>
        <Link
          href="/shop"
          className="text-xs font-semibold uppercase tracking-wider text-ash hover:text-ink"
        >
          View all
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </section>
  );
}
