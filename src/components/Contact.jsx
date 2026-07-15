import { useState } from "react";
import emailjs from "@emailjs/browser";
import { Mail, Check } from "lucide-react";
import { GithubIcon, LinkedinIcon, InstagramIcon, YoutubeIcon } from "./BrandIcons";
import { useReveal } from "../hooks/useReveal";
import { profile, socials } from "../data/content";

// Fill these in with your EmailJS account details (emailjs.com — free tier is enough).
const SERVICE_ID = "YOUR_SERVICE_ID";
const TEMPLATE_ID = "YOUR_TEMPLATE_ID";
const PUBLIC_KEY = "YOUR_PUBLIC_KEY";

export default function Contact() {
  const ref = useReveal();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      if (PUBLIC_KEY === "YOUR_PUBLIC_KEY") {
        // EmailJS not configured yet — fall back to mailto so the form still works.
        window.location.href = `mailto:${profile.email}?subject=Portfolio contact from ${encodeURIComponent(
          form.name
        )}&body=${encodeURIComponent(form.message + "\n\nFrom: " + form.email)}`;
        setStatus("sent");
        return;
      }
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, form, PUBLIC_KEY);
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  return (
    <section id="contact" ref={ref} className="py-28 border-t border-line">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div data-reveal className="font-mono text-signal-2 text-sm tracking-widest mb-4">11 — CONTACT</div>
        <h2 data-reveal className="font-display text-3xl md:text-4xl text-text mb-4 max-w-xl">
          Building something interesting? Let's talk.
        </h2>
        <p data-reveal className="text-muted max-w-lg mb-14">
          Open to internships, hackathon teams, and open-source collaborations. I reply faster to email than anything else.
        </p>

        <div className="grid lg:grid-cols-[1fr_0.8fr] gap-14">
          <form data-reveal onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="font-mono text-xs text-muted block mb-2" htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                className="w-full bg-surface border border-line rounded-xl px-4 py-3 text-text placeholder:text-muted focus:border-signal-2 outline-none transition-colors"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="font-mono text-xs text-muted block mb-2" htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                name="email"
                required
                value={form.email}
                onChange={handleChange}
                className="w-full bg-surface border border-line rounded-xl px-4 py-3 text-text placeholder:text-muted focus:border-signal-2 outline-none transition-colors"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="font-mono text-xs text-muted block mb-2" htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                value={form.message}
                onChange={handleChange}
                className="w-full bg-surface border border-line rounded-xl px-4 py-3 text-text placeholder:text-muted focus:border-signal-2 outline-none transition-colors resize-none"
                placeholder="What are you working on?"
              />
            </div>
            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-signal text-white font-mono text-sm hover:bg-signal/90 transition-colors disabled:opacity-60"
            >
              {status === "sent" ? (
                <>
                  <Check size={15} /> Sent — thank you!
                </>
              ) : status === "sending" ? (
                "Sending..."
              ) : (
                "Send message"
              )}
            </button>
            {status === "error" && (
              <p className="text-warn text-sm font-mono">Something went wrong — email me directly instead.</p>
            )}
          </form>

          <div data-reveal className="bg-surface border border-line rounded-2xl p-7 h-fit">
            <h3 className="font-display text-lg text-text mb-5">Direct links</h3>
            <div className="space-y-3">
              <a href={`mailto:${profile.email}`} className="flex items-center gap-3 text-sm text-muted hover:text-signal-2 transition-colors">
                <Mail size={16} /> {profile.email}
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-sm text-muted hover:text-signal-2 transition-colors">
                <GithubIcon size={16} /> GitHub
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-sm text-muted hover:text-signal-2 transition-colors">
                <LinkedinIcon size={16} /> LinkedIn
              </a>
              <a href={socials.instagram} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-sm text-muted hover:text-signal-2 transition-colors">
                <InstagramIcon size={16} /> @techwithvoice
              </a>
              <a href={socials.youtube} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-sm text-muted hover:text-signal-2 transition-colors">
                <YoutubeIcon size={16} /> Sakshi Diaries
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
