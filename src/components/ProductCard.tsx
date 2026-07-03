import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/lib/products";
import { lkr } from "@/lib/format";
import WishlistButton from "@/components/wishlist/WishlistButton";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/product/${product.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden bg-smoke shadow-none transition-shadow duration-300 group-hover:shadow-xl">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-[opacity,transform] duration-500 ease-out group-hover:scale-[1.04] group-hover:opacity-0"
        />
        <Image
          src={product.images[1] ?? product.images[0]}
          alt=""
          fill
          aria-hidden="true"
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover opacity-0 transition-[opacity,transform] duration-500 ease-out group-hover:scale-[1.04] group-hover:opacity-100"
        />

        {product.tag && (
          <span className="absolute left-3 top-3 bg-volt px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-ink">
            {product.tag === "new" ? "New" : "Bestseller"}
          </span>
        )}

        <WishlistButton slug={product.slug} variant="overlay" />

        <div className="absolute inset-x-0 bottom-0 translate-y-full bg-ink py-2.5 text-center text-xs font-semibold uppercase tracking-wider text-paper transition-transform duration-300 group-hover:translate-y-0">
          View product
        </div>
      </div>

      <div className="mt-3 flex items-start justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide">{product.name}</h3>
          <p className="mt-0.5 text-xs text-ash">
            {product.category} · {product.colors.length} colour
            {product.colors.length === 1 ? "" : "s"}
          </p>
        </div>
        <p className="shrink-0 text-sm font-semibold">{lkr(product.price)}</p>
      </div>
    </Link>
  );
}
