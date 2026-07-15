import { useReveal } from "../hooks/useReveal";

const USER = "Sakshi-Gupta242";

export default function GithubStats() {
  const ref = useReveal();

  return (
    <section id="github" ref={ref} className="py-28 border-t border-line">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div data-reveal className="font-mono text-signal-2 text-sm tracking-widest mb-4">08 — GITHUB ACTIVITY</div>
        <h2 data-reveal className="font-display text-3xl md:text-4xl text-text mb-14 max-w-xl">
          The commit history doesn't lie.
        </h2>

        <div data-reveal className="grid md:grid-cols-2 gap-5 mb-5">
          <img
            className="w-full rounded-2xl border border-line"
            src={`https://github-readme-stats.vercel.app/api?username=${USER}&show_icons=true&theme=radical&bg_color=10141D&title_color=2BD9B0&text_color=8A93A6&icon_color=4E7CFF&border_color=232937&hide_border=true`}
            alt="GitHub stats"
            loading="lazy"
          />
          <img
            className="w-full rounded-2xl border border-line"
            src={`https://github-readme-streak-stats.herokuapp.com/?user=${USER}&theme=radical&background=10141D&stroke=232937&ring=4E7CFF&fire=2BD9B0&currStreakLabel=2BD9B0&hide_border=true`}
            alt="GitHub streak"
            loading="lazy"
          />
        </div>
        <img
          data-reveal
          className="w-full rounded-2xl border border-line mb-5"
          src={`https://github-readme-activity-graph.vercel.app/graph?username=${USER}&theme=react-dark&bg_color=10141D&color=2BD9B0&line=4E7CFF&point=EAEDF4&hide_border=true`}
          alt="GitHub activity graph"
          loading="lazy"
        />
        <img
          data-reveal
          className="rounded-2xl border border-line"
          src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${USER}&layout=compact&theme=radical&bg_color=10141D&title_color=2BD9B0&text_color=8A93A6&border_color=232937&hide_border=true`}
          alt="Top languages"
          loading="lazy"
        />
      </div>
    </section>
  );
}
