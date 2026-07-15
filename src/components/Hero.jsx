import { useEffect, useRef, useState } from "react";
import { ArrowDown, Download, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { gsap } from "../hooks/useReveal";
import { profile } from "../data/content";

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const headlineRef = useRef(null);

  useEffect(() => {
    const t = setInterval(() => setRoleIndex((i) => (i + 1) % profile.roles.length), 2400);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from("[data-hero-item]", {
        opacity: 0,
        y: 24,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        delay: 0.15,
      });
    }, headlineRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={headlineRef}
      className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden grain"
    >
      {/* ambient radar rings */}
      <div className="pointer-events-none absolute -right-40 top-1/2 -translate-y-1/2 w-[600px] h-[600px] hidden md:block">
        <div className="absolute inset-0 rounded-full border border-line" />
        <div className="absolute inset-10 rounded-full border border-line" />
        <div className="absolute inset-24 rounded-full border border-signal/20" />
      </div>

      <div className="max-w-6xl mx-auto px-6 md:px-10 grid md:grid-cols-[1.3fr_0.7fr] gap-14 items-center relative z-10">
        <div>
          <p data-hero-item className="font-mono text-signal-2 text-sm tracking-widest mb-6">
            GREATER NOIDA, INDIA · OPEN TO OPPORTUNITIES
          </p>

          <h1 data-hero-item className="font-display font-medium text-5xl sm:text-6xl lg:text-[4.2rem] leading-[1.05] tracking-tight text-text">
            Hi, I'm <span className="text-gradient">Sakshi</span>.
            <br />
            I build things that <span className="text-signal-2">detect, protect &amp; respond</span>.
          </h1>

          <div data-hero-item className="signal-rule my-7 max-w-md" />

          <p data-hero-item className="font-mono text-sm text-signal mb-3 h-6">
            {profile.roles[roleIndex]}
          </p>

          <p data-hero-item className="text-muted max-w-lg leading-relaxed mb-9">
            CS (Data Science) undergrad who ships AI-powered safety tools, computer-vision systems,
            and full-stack products — then writes up what actually happened when they broke.
          </p>

          <div data-hero-item className="flex flex-wrap items-center gap-4">
            <button
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
              className="px-6 py-3 rounded-full bg-signal text-white font-mono text-sm hover:bg-signal/90 transition-colors"
            >
              View Projects
            </button>
            <a
              href={profile.resumeFile}
              download
              className="px-6 py-3 rounded-full border border-line text-text font-mono text-sm hover:border-signal-2 hover:text-signal-2 transition-colors inline-flex items-center gap-2"
            >
              <Download size={15} /> Resume
            </a>
            <div className="flex items-center gap-3 ml-1">
              <a href={profile.github} target="_blank" rel="noreferrer" className="p-2.5 rounded-full border border-line text-muted hover:text-signal-2 hover:border-signal-2 transition-colors">
                <GithubIcon size={16} />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="p-2.5 rounded-full border border-line text-muted hover:text-signal-2 hover:border-signal-2 transition-colors">
                <LinkedinIcon size={16} />
              </a>
              <a href={`mailto:${profile.email}`} className="p-2.5 rounded-full border border-line text-muted hover:text-signal-2 hover:border-signal-2 transition-colors">
                <Mail size={16} />
              </a>
            </div>
          </div>
        </div>

        <div data-hero-item className="relative mx-auto">
          <div className="relative w-56 h-72 sm:w-64 sm:h-80 rounded-[1.75rem] overflow-hidden border border-line bg-surface">
            <img src="/assets/photos/headshot.jpg" alt="Sakshi Gupta" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
          </div>
          <div className="absolute -bottom-4 -left-4 bg-surface border border-line rounded-xl px-4 py-2.5 font-mono text-[11px] text-signal-2 shadow-lg">
            status: <span className="text-text">building</span>
          </div>
        </div>
      </div>

      <button
        onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted hover:text-signal-2 transition-colors animate-bounce"
        aria-label="Scroll down"
      >
        <ArrowDown size={20} />
      </button>
    </section>
  );
}
