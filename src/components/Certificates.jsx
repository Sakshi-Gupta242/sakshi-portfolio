import { useReveal } from "../hooks/useReveal";
import { Award } from "lucide-react";
import { certifications } from "../data/content";

export default function Certificates() {
  const ref = useReveal();

  return (
    <section id="certificates" ref={ref} className="py-28 border-t border-line">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div data-reveal className="font-mono text-signal-2 text-sm tracking-widest mb-4">09 — CERTIFICATIONS</div>
        <h2 data-reveal className="font-display text-3xl md:text-4xl text-text mb-14 max-w-xl">
          Learning, made official.
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map((c) => (
            <div data-reveal key={c.name} className="bg-surface border border-line rounded-2xl overflow-hidden flex flex-col">
              {c.image ? (
                <div className="h-36 bg-surface-2">
                  <img src={c.image} alt={c.name} className="w-full h-full object-cover" />
                </div>
              ) : (
                <div className="h-36 bg-surface-2 flex items-center justify-center text-signal-2">
                  <Award size={28} />
                </div>
              )}
              <div className="p-5">
                <h4 className="font-display text-sm text-text mb-1 leading-snug">{c.name}</h4>
                <p className="font-mono text-[11px] text-muted">{c.org}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
