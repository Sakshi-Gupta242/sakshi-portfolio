import { useReveal } from "../hooks/useReveal";
import { journey } from "../data/content";

export default function Journey() {
  const ref = useReveal();

  return (
    <section id="journey" ref={ref} className="py-28 border-t border-line bg-surface/30">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div data-reveal className="font-mono text-signal-2 text-sm tracking-widest mb-4">02 — MY JOURNEY</div>
        <h2 data-reveal className="font-display text-3xl md:text-4xl text-text mb-14 max-w-xl">
          A timeline, because order actually matters here.
        </h2>

        <div className="relative">
          <div className="absolute left-[7px] md:left-1/2 top-0 bottom-0 w-px bg-line md:-translate-x-1/2" />
          <div className="space-y-10">
            {journey.map((j, i) => (
              <div
                key={i}
                data-reveal
                className={`relative flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-0 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className="absolute left-0 md:left-1/2 top-1.5 md:top-1/2 w-3.5 h-3.5 rounded-full bg-ink border-2 border-signal-2 md:-translate-x-1/2 md:-translate-y-1/2 z-10" />
                <div className={`pl-8 md:pl-0 md:w-1/2 ${i % 2 === 0 ? "md:pr-14 md:text-right" : "md:pl-14"}`}>
                  <div className="font-mono text-xs text-signal mb-1.5">{j.year}</div>
                  <div className="text-text font-display text-lg mb-1.5">{j.title}</div>
                  <div className="text-muted text-sm leading-relaxed">{j.detail}</div>
                </div>
                <div className="hidden md:block md:w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
