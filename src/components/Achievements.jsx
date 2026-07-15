import { useReveal } from "../hooks/useReveal";
import { achievements } from "../data/content";

const STATS = [
  { value: "37", label: "Rank, NEC'25 IIT Bombay" },
  { value: "3+", label: "Shipped projects" },
  { value: "2", label: "National finalist events" },
  { value: "2026", label: "GSSoC contributor batch" },
];

export default function Achievements() {
  const ref = useReveal();

  return (
    <section id="achievements" ref={ref} className="py-28 border-t border-line">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div data-reveal className="font-mono text-signal-2 text-sm tracking-widest mb-4">06 — ACHIEVEMENTS</div>
        <h2 data-reveal className="font-display text-3xl md:text-4xl text-text mb-14 max-w-xl">
          A few markers of progress.
        </h2>

        <div data-reveal className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-16">
          {STATS.map((s) => (
            <div key={s.label} className="bg-surface border border-line rounded-2xl p-6 text-center">
              <div className="font-display text-3xl md:text-4xl text-signal-2 mb-2">{s.value}</div>
              <div className="font-mono text-[11px] text-muted leading-snug">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {achievements.map((a) => (
            <div data-reveal key={a.title} className="bg-surface border border-line rounded-2xl overflow-hidden flex flex-col sm:flex-row">
              <div className="sm:w-40 h-40 sm:h-auto shrink-0 bg-surface-2">
                <img src={a.image} alt={a.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-5">
                <h4 className="font-display text-base text-text mb-1.5">{a.title}</h4>
                <p className="text-sm text-muted leading-relaxed">{a.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
