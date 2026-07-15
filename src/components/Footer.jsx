import { profile } from "../data/content";

export default function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className="max-w-6xl mx-auto px-6 md:px-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs text-muted">
          © {new Date().getFullYear()} {profile.name}. Built with React, Tailwind &amp; GSAP.
        </p>
        <p className="font-mono text-xs text-signal-2">Code · Learn · Build · Repeat</p>
      </div>
    </footer>
  );
}
