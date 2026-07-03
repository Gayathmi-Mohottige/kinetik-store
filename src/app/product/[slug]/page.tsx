import { notFound } from "next/navigation";
import { Truck, RotateCcw, ShieldCheck } from "lucide-react";
import { getProduct, products, related } from "@/lib/products";
import { lkr } from "@/lib/format";
import ProductGallery from "@/components/shop/ProductGallery";
import AddToCart from "@/components/shop/AddToCart";
import ProductCard from "@/components/ProductCard";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  const title = `${product.name} — KINETIK`;
  return {
    title,
    description: product.blurb,
    alternates: { canonical: `/product/${product.slug}` },
    openGraph: {
      title,
      description: product.blurb,
      images: [{ url: product.images[0], width: 900, height: 1125, alt: product.name }],
    },
    twitter: {
      title,
      description: product.blurb,
      images: [product.images[0]],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const relatedProducts = related(product);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
        <ProductGallery images={product.images} name={product.name} />

        <div>
          {product.tag && (
            <span className="inline-block bg-volt px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-ink">
              {product.tag === "new" ? "New" : "Bestseller"}
            </span>
          )}
          <h1 className="display mt-3 text-3xl sm:text-4xl">{product.name}</h1>
          <p className="mt-2 text-xs uppercase tracking-wider text-ash">
            {product.category}
          </p>
          <p className="mt-4 text-xl font-semibold">{lkr(product.price)}</p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-ash">
            {product.blurb}
          </p>

          <div className="mt-8 border-t border-line pt-8">
            <AddToCart product={product} />
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 border-t border-line pt-8 sm:grid-cols-3">
            <div className="flex items-center gap-2 text-xs text-ash">
              <Truck size={18} strokeWidth={1.5} />
              Free delivery over LKR 10,000
            </div>
            <div className="flex items-center gap-2 text-xs text-ash">
              <RotateCcw size={18} strokeWidth={1.5} />
              7-day easy returns
            </div>
            <div className="flex items-center gap-2 text-xs text-ash">
              <ShieldCheck size={18} strokeWidth={1.5} />
              Secure checkout via PayHere
            </div>
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <section className="mt-24">
          <h2 className="display mb-10 text-3xl">You might also like</h2>
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
            {relatedProducts.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
