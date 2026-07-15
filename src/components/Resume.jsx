import { useReveal } from "../hooks/useReveal";
import { Download, FileText } from "lucide-react";
import { profile } from "../data/content";

export default function Resume() {
  const ref = useReveal();

  return (
    <section id="resume" ref={ref} className="py-24 border-t border-line bg-surface/30">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div data-reveal className="bg-surface border border-line rounded-2xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-signal/10 border border-signal/30 flex items-center justify-center text-signal-2 shrink-0">
              <FileText size={22} />
            </div>
            <div>
              <h3 className="font-display text-xl text-text mb-1">Want the one-page version?</h3>
              <p className="text-muted text-sm">Full resume — education, skills, experience, and projects.</p>
            </div>
          </div>
          <a
            href={profile.resumeFile}
            download
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-signal text-white font-mono text-sm hover:bg-signal/90 transition-colors whitespace-nowrap"
          >
            <Download size={15} /> Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}
