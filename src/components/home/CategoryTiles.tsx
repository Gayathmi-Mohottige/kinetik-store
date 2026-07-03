import Link from "next/link";
import Image from "next/image";
import { pexels } from "@/lib/images";

const TILES = [
  { label: "Men", href: "/shop?gender=men", image: pexels(13459944, 900, 1200) },
  { label: "Women", href: "/shop?gender=women", image: pexels(8846581, 900, 1200) },
  {
    label: "Accessories",
    href: "/shop?category=Accessories",
    image: pexels(2529157, 900, 1200),
  },
];

export default function CategoryTiles() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {TILES.map((tile) => (
          <Link
            key={tile.label}
            href={tile.href}
            className="group relative block aspect-[3/4] overflow-hidden bg-smoke"
          >
            <Image
              src={tile.image}
              alt={tile.label}
              fill
              sizes="(min-width: 640px) 33vw, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-5">
              <span className="display text-2xl text-paper">{tile.label}</span>
              <span className="text-xs font-semibold uppercase tracking-wider text-volt opacity-0 transition-opacity group-hover:opacity-100">
                Shop now
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
