const marqueeTexts = [
  "OPEN TO NEW OPPORTUNITIES",
  "AVAILABLE FOR FREELANCE",
  "LET'S BUILD SOMETHING GREAT",
];

export default function AvailabilityCTA() {
  return (
    <section className="border-t-3 border-b-3 border-ink bg-retro-yellow/30 overflow-hidden">
      <div className="py-6">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...Array(2)].map((_, i) => (
            <span key={i} className="flex whitespace-nowrap">
              {marqueeTexts.map((text, j) => (
                <span
                  key={j}
                  className="font-display text-xl sm:text-2xl md:text-3xl text-ink px-8"
                >
                  ✦ {text}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
