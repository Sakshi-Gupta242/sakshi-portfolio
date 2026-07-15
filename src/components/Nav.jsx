import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const LINKS = [
  { id: "about", label: "About" },
  { id: "journey", label: "Journey" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "achievements", label: "Achievements" },
  { id: "profiles", label: "Profiles" },
  { id: "certificates", label: "Certificates" },
  { id: "gallery", label: "Gallery" },
  { id: "contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-ink/85 backdrop-blur-md border-b border-line" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10 flex items-center justify-between h-16">
        <button onClick={() => go("hero")} className="font-display text-lg tracking-tight text-text">
          SG<span className="text-signal-2">.</span>
        </button>

        <nav className="hidden lg:flex items-center gap-7 font-mono text-[13px] text-muted">
          {LINKS.map((l) => (
            <button key={l.id} onClick={() => go(l.id)} className="hover:text-text transition-colors">
              {l.label}
            </button>
          ))}
        </nav>

        <button
          onClick={() => go("contact")}
          className="hidden lg:inline-flex items-center gap-2 font-mono text-[13px] px-4 py-2 rounded-full border border-signal/40 text-signal-2 hover:bg-signal/10 transition-colors"
        >
          Let's talk
        </button>

        <button className="lg:hidden text-text" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-ink border-b border-line px-6 py-4 flex flex-col gap-4 font-mono text-sm text-muted">
          {LINKS.map((l) => (
            <button key={l.id} onClick={() => go(l.id)} className="text-left hover:text-text transition-colors">
              {l.label}
            </button>
          ))}
          <button onClick={() => go("contact")} className="text-left text-signal-2">
            Let's talk →
          </button>
        </div>
      )}
    </header>
  );
}
