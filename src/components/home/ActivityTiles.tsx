import Link from "next/link";
import Image from "next/image";

const ACTIVITIES = [
  { label: "Lifting", href: "/shop?category=Tees", seed: "kinetik-activity-lifting" },
  { label: "Running", href: "/shop?category=Shorts", seed: "kinetik-activity-running" },
  { label: "Studio", href: "/shop?category=Leggings", seed: "kinetik-activity-studio" },
  { label: "Rest Day", href: "/shop?category=Hoodies", seed: "kinetik-activity-restday" },
];

export default function ActivityTiles() {
  return (
    <section className="bg-ink py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="display mb-10 text-3xl text-paper sm:text-4xl">Shop by activity</h2>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {ACTIVITIES.map((activity) => (
            <Link
              key={activity.label}
              href={activity.href}
              className="group relative block aspect-square overflow-hidden bg-smoke"
            >
              <Image
                src={`https://picsum.photos/seed/${activity.seed}/700/700`}
                alt={activity.label}
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover opacity-80 transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-ink/40" />
              <span className="display absolute inset-x-0 bottom-4 text-center text-lg text-paper">
                {activity.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
