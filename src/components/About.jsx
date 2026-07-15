import { useReveal } from "../hooks/useReveal";
import { bio, personality, education } from "../data/content";

export default function About() {
  const ref = useReveal();

  return (
    <section id="about" ref={ref} className="py-28 border-t border-line">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div data-reveal className="font-mono text-signal-2 text-sm tracking-widest mb-4">01 — ABOUT</div>

        <div className="grid lg:grid-cols-[1fr_0.9fr] gap-14">
          <div>
            <p data-reveal className="font-display text-2xl md:text-3xl text-text leading-snug mb-8 max-w-xl">
              {bio.hook}
            </p>
            <div className="space-y-5 max-w-xl">
              {bio.paragraphs.map((p, i) => (
                <p data-reveal key={i} className="text-muted leading-relaxed">
                  {p}
                </p>
              ))}
            </div>

            <div data-reveal className="flex flex-wrap gap-2 mt-8">
              {personality.map((p) => (
                <span key={p} className="font-mono text-[11px] px-3 py-1.5 rounded-full border border-line text-muted">
                  {p}
                </span>
              ))}
            </div>
          </div>

          <div data-reveal className="bg-surface border border-line rounded-2xl p-7 h-fit">
            <h3 className="font-display text-lg text-text mb-6">Education</h3>
            <div className="space-y-6">
              {education.map((e, i) => (
                <div key={i} className="relative pl-5 border-l border-line">
                  <div className="absolute -left-[3px] top-1.5 w-1.5 h-1.5 rounded-full bg-signal-2" />
                  <div className="font-mono text-[11px] text-signal-2 mb-1">{e.period}</div>
                  <div className="text-text font-medium text-sm mb-0.5">{e.school}</div>
                  <div className="text-muted text-sm">{e.degree}</div>
                  <div className="text-muted text-xs mt-1 font-mono">{e.detail}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
