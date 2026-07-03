import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative flex h-[100svh] min-h-[560px] w-full items-end overflow-hidden bg-ink">
      <Image
        src="https://picsum.photos/seed/kinetik-hero/1800/2000"
        alt="KINETIK athlete in motion"
        fill
        priority
        className="object-cover opacity-70"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />

      <div className="relative mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-volt">
          Autumn / Winter Collection
        </p>
        <h1 className="display mt-4 max-w-3xl text-5xl text-paper sm:text-7xl lg:text-8xl">
          Engineered to move
        </h1>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/shop?gender=men"
            className="bg-volt px-8 py-3.5 text-xs font-semibold uppercase tracking-wider text-ink transition-transform hover:scale-[1.03]"
          >
            Shop Men
          </Link>
          <Link
            href="/shop?gender=women"
            className="border border-paper/40 px-8 py-3.5 text-xs font-semibold uppercase tracking-wider text-paper transition-colors hover:border-paper"
          >
            Shop Women
          </Link>
        </div>
      </div>
    </section>
  );
}
