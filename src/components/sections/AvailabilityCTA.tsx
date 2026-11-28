const marqueeTexts = [
  'OPEN TO NEW OPPORTUNITIES',
  'AVAILABLE FOR FREELANCE',
  "LET'S BUILD SOMETHING GREAT",
];

export default function AvailabilityCTA() {
  return (
    <section
      className="overflow-hidden border-b-3 border-t-3 border-ink bg-retro-yellow/30"
      aria-label="Availability"
    >
      <p className="sr-only">
        Open to new opportunities. Available for freelance. Let&rsquo;s build
        something great.
      </p>
      <div className="py-6" aria-hidden="true">
        <div className="flex w-max animate-marquee whitespace-nowrap will-change-transform">
          {[0, 1, 2, 3].map((copy) => (
            <span key={copy} className="flex flex-none whitespace-nowrap">
              {marqueeTexts.map((text) => (
                <span
                  key={`${copy}-${text}`}
                  className="px-8 font-display text-xl text-ink sm:text-2xl md:text-3xl"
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
