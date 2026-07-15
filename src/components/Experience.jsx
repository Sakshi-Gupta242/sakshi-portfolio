import { useReveal } from "../hooks/useReveal";
import { experience, leadership } from "../data/content";

export default function Experience() {
  const ref = useReveal();

  return (
    <section id="experience" ref={ref} className="py-28 border-t border-line bg-surface/30">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div data-reveal className="font-mono text-signal-2 text-sm tracking-widest mb-4">05 — EXPERIENCE</div>
        <h2 data-reveal className="font-display text-3xl md:text-4xl text-text mb-14 max-w-xl">
          Where I've put the skills to work.
        </h2>

        <div className="grid lg:grid-cols-[1.3fr_0.7fr] gap-14">
          <div className="space-y-8">
            {experience.map((e, i) => (
              <div data-reveal key={i} className="bg-surface border border-line rounded-2xl p-7">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                  <h3 className="font-display text-lg text-text">{e.role}</h3>
                  <span className="font-mono text-[11px] text-signal-2">{e.period}</span>
                </div>
                <p className="text-signal text-sm font-mono mb-4">{e.org}</p>
                <ul className="space-y-2">
                  {e.points.map((p, j) => (
                    <li key={j} className="text-sm text-muted flex gap-2">
                      <span className="text-signal-2">→</span> {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div data-reveal className="bg-surface border border-line rounded-2xl p-7 h-fit">
            <h3 className="font-display text-lg text-text mb-5">Leadership &amp; Activities</h3>
            <ul className="space-y-3">
              {leadership.map((l, i) => (
                <li key={i} className="text-sm text-muted flex gap-2">
                  <span className="text-signal-2 mt-0.5">◆</span> {l}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
