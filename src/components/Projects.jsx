import { useReveal } from "../hooks/useReveal";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import { projects, otherWork } from "../data/content";

function ProjectCard({ p, i }) {
  return (
    <div data-reveal className="grid lg:grid-cols-2 gap-8 lg:gap-14 items-center py-14 border-b border-line last:border-0">
      <div className={i % 2 === 1 ? "lg:order-2" : ""}>
        <div className="aspect-video rounded-2xl overflow-hidden border border-line bg-surface flex items-center justify-center">
          {p.image ? (
            <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
          ) : (
            <span className="font-mono text-xs text-muted">Screenshot coming soon</span>
          )}
        </div>
      </div>

      <div className={i % 2 === 1 ? "lg:order-1" : ""}>
        <div className="font-mono text-xs text-signal-2 mb-2">{String(i + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</div>
        <h3 className="font-display text-2xl md:text-3xl text-text mb-1">{p.name}</h3>
        <p className="text-signal font-mono text-sm mb-5">{p.tag}</p>

        <div className="space-y-4 mb-5">
          <div>
            <div className="font-mono text-[11px] text-muted tracking-wide mb-1">PROBLEM</div>
            <p className="text-muted text-sm leading-relaxed">{p.problem}</p>
          </div>
          <div>
            <div className="font-mono text-[11px] text-muted tracking-wide mb-1">SOLUTION</div>
            <p className="text-text text-sm leading-relaxed">{p.solution}</p>
          </div>
        </div>

        <ul className="space-y-1.5 mb-5">
          {p.features.map((f) => (
            <li key={f} className="text-sm text-muted flex gap-2">
              <span className="text-signal-2">→</span> {f}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2 mb-6">
          {p.stack.map((s) => (
            <span key={s} className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-surface-2 border border-line text-muted">
              {s}
            </span>
          ))}
        </div>

        <details className="mb-6 group">
          <summary className="cursor-pointer font-mono text-xs text-signal-2 list-none flex items-center gap-1.5">
            <span className="transition-transform group-open:rotate-90">▸</span> Challenges, lessons &amp; what's next
          </summary>
          <div className="mt-3 space-y-3 pl-4 border-l border-line">
            <p className="text-sm text-muted"><span className="text-text">Challenge:</span> {p.challenges}</p>
            <p className="text-sm text-muted"><span className="text-text">Learned:</span> {p.learned}</p>
            <p className="text-sm text-muted"><span className="text-text">Next:</span> {p.future}</p>
          </div>
        </details>

        <div className="flex gap-3">
          {p.github && (
            <a href={p.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-mono text-xs px-4 py-2.5 rounded-full border border-line text-text hover:border-signal-2 hover:text-signal-2 transition-colors">
              <GithubIcon size={14} /> Code
            </a>
          )}
          {p.demo && (
            <a href={p.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-mono text-xs px-4 py-2.5 rounded-full bg-signal text-white hover:bg-signal/90 transition-colors">
              <ExternalLink size={14} /> Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const ref = useReveal();

  return (
    <section id="projects" ref={ref} className="py-28 border-t border-line">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div data-reveal className="font-mono text-signal-2 text-sm tracking-widest mb-4">04 — FEATURED PROJECTS</div>
        <h2 data-reveal className="font-display text-3xl md:text-4xl text-text mb-6 max-w-xl">
          Three problems I decided were worth solving.
        </h2>

        <div>
          {projects.map((p, i) => (
            <ProjectCard key={p.key} p={p} i={i} />
          ))}
        </div>

        <div data-reveal className="mt-14 pt-14 border-t border-line">
          <div className="font-mono text-xs text-muted tracking-wide mb-6">ALSO SHIPPED</div>
          <div className="grid md:grid-cols-2 gap-8 items-center bg-surface border border-line rounded-2xl p-7">
            <div className="aspect-video rounded-xl overflow-hidden border border-line">
              <img src={otherWork.image} alt={otherWork.name} className="w-full h-full object-cover" />
            </div>
            <div>
              <h4 className="font-display text-xl text-text mb-1">{otherWork.name}</h4>
              <p className="text-signal font-mono text-xs mb-3">{otherWork.tag}</p>
              <p className="text-muted text-sm leading-relaxed mb-4">{otherWork.detail}</p>
              <div className="flex flex-wrap gap-2 mb-5">
                {otherWork.stack.map((s) => (
                  <span key={s} className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-surface-2 border border-line text-muted">
                    {s}
                  </span>
                ))}
              </div>
              <a href={otherWork.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-mono text-xs px-4 py-2.5 rounded-full border border-line text-text hover:border-signal-2 hover:text-signal-2 transition-colors">
                <ExternalLink size={14} /> Visit site
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
