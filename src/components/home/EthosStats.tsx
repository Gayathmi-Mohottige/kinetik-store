const STATS = [
  { value: "50K+", label: "Athletes outfitted" },
  { value: "120+", label: "Countries shipped" },
  { value: "4.9/5", label: "Average rating" },
  { value: "48H", label: "Colombo dispatch" },
];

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
            <p className="display text-3xl sm:text-4xl">{stat.value}</p>
            <p className="mt-2 text-xs uppercase tracking-wider text-ash">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
