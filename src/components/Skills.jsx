import { useReveal } from "../hooks/useReveal";
import { skills } from "../data/content";

const GROUPS = [
  { label: "Languages", items: skills.languages },
  { label: "Frameworks", items: skills.frameworks },
  { label: "Web", items: skills.web },
  { label: "Database", items: skills.database },
  { label: "Dev Tools", items: skills.tools },
  { label: "AI / ML", items: skills.ai_ml },
];

export default function Skills() {
  const ref = useReveal();

  return (
    <section id="skills" ref={ref} className="py-28 border-t border-line">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div data-reveal className="font-mono text-signal-2 text-sm tracking-widest mb-4">03 — SKILLS &amp; STACK</div>
        <h2 data-reveal className="font-display text-3xl md:text-4xl text-text mb-14 max-w-xl">
          What I actually reach for.
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
          {GROUPS.map((g) => (
            <div data-reveal key={g.label} className="bg-surface border border-line rounded-2xl p-6">
              <div className="font-mono text-xs text-signal-2 mb-4 tracking-wide">{g.label.toUpperCase()}</div>
              <div className="flex flex-wrap gap-2">
                {g.items.map((it) => (
                  <span key={it} className="text-sm text-text px-3 py-1.5 rounded-lg bg-surface-2 border border-line">
                    {it}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div data-reveal>
          <div className="font-mono text-xs text-muted mb-4 tracking-wide">CORE FOUNDATIONS</div>
          <div className="flex flex-wrap gap-3">
            {skills.core.map((c) => (
              <span key={c} className="font-mono text-xs px-4 py-2 rounded-full border border-signal/30 text-signal-2">
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
