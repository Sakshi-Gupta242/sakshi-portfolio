import { useReveal } from "../hooks/useReveal";
import { ArrowUpRight } from "lucide-react";
import { codingProfiles } from "../data/content";

export default function CodingProfiles() {
  const ref = useReveal();

  return (
    <section id="profiles" ref={ref} className="py-28 border-t border-line bg-surface/30">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div data-reveal className="font-mono text-signal-2 text-sm tracking-widest mb-4">07 — CODING PROFILES</div>
        <h2 data-reveal className="font-display text-3xl md:text-4xl text-text mb-14 max-w-xl">
          Where the practice happens.
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {codingProfiles.map((c) => (
            <a
              data-reveal
              key={c.name}
              href={c.url}
              target="_blank"
              rel="noreferrer"
              className="group bg-surface border border-line rounded-2xl p-6 flex items-center justify-between hover:border-signal-2 transition-colors"
            >
              <span className="font-display text-lg text-text">{c.name}</span>
              <ArrowUpRight size={18} className="text-muted group-hover:text-signal-2 transition-colors" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
