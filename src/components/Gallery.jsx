import { useState } from "react";
import { X } from "lucide-react";
import { useReveal } from "../hooks/useReveal";
import { gallery } from "../data/content";

export default function Gallery() {
  const ref = useReveal();
  const [active, setActive] = useState(null);

  return (
    <section id="gallery" ref={ref} className="py-28 border-t border-line bg-surface/30">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div data-reveal className="font-mono text-signal-2 text-sm tracking-widest mb-4">10 — GALLERY</div>
        <h2 data-reveal className="font-display text-3xl md:text-4xl text-text mb-14 max-w-xl">
          Moments off the keyboard.
        </h2>

        <div className="columns-2 sm:columns-3 gap-4 [column-fill:_balance]">
          {gallery.map((g, i) => (
            <button
              data-reveal
              key={i}
              onClick={() => setActive(g)}
              className="mb-4 block w-full rounded-xl overflow-hidden border border-line break-inside-avoid group relative"
            >
              <img src={g.src} alt={g.caption} className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                <span className="text-xs text-text text-left">{g.caption}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {active && (
        <div
          className="fixed inset-0 z-[90] bg-ink/95 flex items-center justify-center p-6"
          onClick={() => setActive(null)}
        >
          <button className="absolute top-6 right-6 text-text" onClick={() => setActive(null)} aria-label="Close">
            <X size={26} />
          </button>
          <div className="max-w-3xl w-full">
            <img src={active.src} alt={active.caption} className="w-full h-auto rounded-2xl border border-line" />
            <p className="text-center text-muted text-sm mt-4 font-mono">{active.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
}
