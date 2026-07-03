"use client";

import Link from "next/link";
import { motion } from "motion/react";

const HERO_VIDEO =
  "https://assets.mixkit.co/active_storage/video_items/100543/1725384976/100543-video-720.mp4";
const HERO_POSTER =
  "https://assets.mixkit.co/active_storage/video_items/100543/1725384976/100543-video-thumb-720-0.jpg";

export default function Hero() {
  return (
    <section className="noise-overlay relative flex h-[100svh] min-h-[560px] w-full items-end overflow-hidden bg-ink">
      <video
        autoPlay
        muted
        loop
        playsInline
        poster={HERO_POSTER}
        className="absolute inset-0 h-full w-full object-cover opacity-70"
      >
        <source src={HERO_VIDEO} type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/10" />

      <div className="relative z-[2] mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-xs font-semibold uppercase tracking-[0.3em] text-volt"
        >
          Autumn / Winter Collection
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="display mt-4 max-w-3xl text-5xl text-paper sm:text-7xl lg:text-8xl"
        >
          Engineered to move
        </motion.h1>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-8 flex flex-wrap gap-4"
        >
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
        </motion.div>
      </div>
    </section>
  );
}
