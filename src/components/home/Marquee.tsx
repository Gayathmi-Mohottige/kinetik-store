const WORDS = [
  "Engineered to Move",
  "Free Delivery Over LKR 10,000",
  "Designed in Colombo",
  "New Drops Weekly",
];

export default function Marquee() {
  const track = [...WORDS, ...WORDS];

  return (
    <div className="overflow-hidden border-y border-line-dark bg-ink py-4">
      <div className="flex w-max animate-marquee gap-10">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 gap-10">
            {track.map((word, i) => (
              <span
                key={`${copy}-${i}`}
                className="display flex items-center gap-10 whitespace-nowrap text-2xl text-paper"
              >
                {word}
                <span className="text-volt">/</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
