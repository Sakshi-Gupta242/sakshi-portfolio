import { useEffect, useState } from "react";

const LINES = [
  "Initializing SakshiOS...",
  "Loading projects...",
  "Calibrating signal...",
  "Preparing experience...",
  "Welcome.",
];

export default function Loader({ onDone }) {
  const [lineIndex, setLineIndex] = useState(0);
  const [hide, setHide] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const lineTimer = setInterval(() => {
      setLineIndex((i) => (i < LINES.length - 1 ? i + 1 : i));
    }, 420);

    const progressTimer = setInterval(() => {
      setProgress((p) => Math.min(p + Math.random() * 14 + 6, 100));
    }, 160);

    const doneTimer = setTimeout(() => {
      setHide(true);
      setTimeout(onDone, 650);
    }, 2100);

    return () => {
      clearInterval(lineTimer);
      clearInterval(progressTimer);
      clearTimeout(doneTimer);
    };
  }, [onDone]);

  return (
    <div
      className={`fixed inset-0 z-[100] bg-ink flex flex-col items-center justify-center transition-opacity duration-700 ${
        hide ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="font-mono text-sm text-signal-2 tracking-wide mb-6">{LINES[lineIndex]}</div>
      <div className="w-56 h-[2px] bg-line overflow-hidden rounded-full">
        <div
          className="h-full bg-gradient-to-r from-signal to-signal-2 transition-all duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="font-mono text-[11px] text-muted mt-4">{Math.round(progress)}%</div>
    </div>
  );
}
