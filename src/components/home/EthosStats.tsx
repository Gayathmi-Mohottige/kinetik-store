"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";

const STATS = [
  { target: 50, decimals: 0, prefix: "", suffix: "K+", label: "Athletes outfitted" },
  { target: 120, decimals: 0, prefix: "", suffix: "+", label: "Countries shipped" },
  { target: 4.9, decimals: 1, prefix: "", suffix: "/5", label: "Average rating" },
  { target: 48, decimals: 0, prefix: "", suffix: "H", label: "Colombo dispatch" },
];

function Counter({
  target,
  decimals,
  prefix,
  suffix,
}: {
  target: number;
  decimals: number;
  prefix: string;
  suffix: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1200;
    const start = performance.now();

    function tick(now: number) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(target * eased);
      if (progress < 1) requestAnimationFrame(tick);
    }

    const frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, target]);

  return (
    <p ref={ref} className="display text-3xl sm:text-4xl">
      {prefix}
      {value.toFixed(decimals)}
      {suffix}
    </p>
  );
}

export default function EthosStats() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <p className="display max-w-3xl text-3xl sm:text-4xl">
        Built for the ones who train before sunrise and don&apos;t stop for anything.
        No filler fabric. No compromise.
      </p>

      <div className="mt-16 grid grid-cols-2 gap-8 border-t border-line pt-10 sm:grid-cols-4">
        {STATS.map((stat) => (
          <div key={stat.label}>
            <Counter
              target={stat.target}
              decimals={stat.decimals}
              prefix={stat.prefix}
              suffix={stat.suffix}
            />
            <p className="mt-2 text-xs uppercase tracking-wider text-ash">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
