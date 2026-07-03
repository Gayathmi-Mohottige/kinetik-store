"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { products, categories, type Category, type Gender } from "@/lib/products";

type GenderTab = "all" | Gender;
type SortOption = "featured" | "price-asc" | "price-desc";

const GENDER_TABS: { label: string; value: GenderTab }[] = [
  { label: "All", value: "all" },
  { label: "Men", value: "men" },
  { label: "Women", value: "women" },
  { label: "Unisex", value: "unisex" },
];

export default function ShopClient() {
  const searchParams = useSearchParams();
  const initialGender = (searchParams.get("gender") as GenderTab) || "all";
  const initialCategory = (searchParams.get("category") as Category) || null;

  const [gender, setGender] = useState<GenderTab>(initialGender);
  const [category, setCategory] = useState<Category | null>(initialCategory);
  const [sort, setSort] = useState<SortOption>("featured");

  const filtered = useMemo(() => {
    let list = products;
    if (gender !== "all") list = list.filter((p) => p.gender === gender);
    if (category) list = list.filter((p) => p.category === category);

    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);

    return list;
  }, [gender, category, sort]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="display text-4xl sm:text-5xl">Shop All</h1>

      <div className="mt-8 flex flex-wrap items-center gap-2 border-b border-line pb-6">
        {GENDER_TABS.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setGender(tab.value)}
            className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
              gender === tab.value ? "bg-ink text-paper" : "bg-transparent text-ash hover:text-ink"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setCategory(null)}
            className={`border px-3 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors ${
              category === null
                ? "border-ink bg-ink text-paper"
                : "border-line text-ash hover:border-ink hover:text-ink"
            }`}
          >
            All categories
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`border px-3 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors ${
                category === cat
                  ? "border-ink bg-ink text-paper"
                  : "border-line text-ash hover:border-ink hover:text-ink"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as SortOption)}
          className="border border-line bg-paper px-3 py-2 text-xs font-semibold uppercase tracking-wider outline-none"
        >
          <option value="featured">Featured</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <p className="mt-20 text-center text-sm text-ash">No products match these filters.</p>
      ) : (
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
