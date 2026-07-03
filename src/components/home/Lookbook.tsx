import Link from "next/link";
import Image from "next/image";
import { pexels } from "@/lib/images";

const PANELS = [
  {
    index: "01",
    label: "For Him",
    copy: "Built for lifting days, long runs, and everything after.",
    href: "/shop?gender=men",
    image: pexels(1978505, 1000, 1250),
  },
  {
    index: "02",
    label: "For Her",
    copy: "Sculpted fits that move from the studio to the street.",
    href: "/shop?gender=women",
    image: pexels(3844000, 1000, 1250),
  },
];

export default function Lookbook() {
  return (
    <section className="relative grid grid-cols-1 sm:grid-cols-2">
      {PANELS.map((panel) => (
        <Link
          key={panel.label}
          href={panel.href}
          className="group relative block h-[60vh] min-h-[420px] overflow-hidden bg-ink sm:h-[80vh]"
        >
          <Image
            src={panel.image}
            alt={panel.label}
            fill
            sizes="(min-width: 640px) 50vw, 100vw"
            className="object-cover opacity-90 transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />

          <span className="display absolute right-6 top-6 text-sm text-paper/50">
            {panel.index}
          </span>

          <div className="absolute inset-x-0 bottom-0 p-8 sm:p-10">
            <p className="display text-4xl text-paper sm:text-5xl">{panel.label}</p>
            <p className="mt-3 max-w-xs text-sm text-paper/70">{panel.copy}</p>
            <span className="mt-6 inline-block border-b border-volt pb-1 text-xs font-semibold uppercase tracking-wider text-volt opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              Discover the edit
            </span>
          </div>
        </Link>
      ))}
    </section>
  );
}
