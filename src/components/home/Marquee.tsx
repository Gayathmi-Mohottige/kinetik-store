const WORDS = [
  "Engineered to Move",
  "Free Delivery Over LKR 10,000",
  "Designed in Colombo",
  "New Drops Weekly",
];

const CATEGORY_WORDS = ["Men", "Women", "Accessories", "Hoodies", "Leggings", "Joggers"];

export default function Marquee() {
  const track = [...WORDS, ...WORDS];
  const categoryTrack = [...CATEGORY_WORDS, ...CATEGORY_WORDS, ...CATEGORY_WORDS];

  return (
    <div className="border-y border-line-dark">
      <div className="overflow-hidden bg-ink py-4">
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
      <div className="overflow-hidden bg-volt py-2">
        <div className="flex w-max animate-marquee-reverse gap-8">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 gap-8">
              {categoryTrack.map((word, i) => (
                <span
                  key={`${copy}-${i}`}
                  className="display flex items-center gap-8 whitespace-nowrap text-sm text-ink"
                >
                  {word}
                  <span className="text-ink/40">·</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
