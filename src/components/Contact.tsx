import { useEffect, useRef, useState } from "react";

const socials = [
  { label: "GitHub",    href: "https://github.com/anildeveloper26" },
  { label: "LinkedIn",  href: "https://linkedin.com/in/anil-kumar-bobba-455094255" },
  { label: "+91 78423 39300", href: "tel:+917842339300" },
];

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("show"); }),
      { threshold: 0.2 }
    );
    ref.current?.querySelectorAll(".reveal").forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const copy = () => {
    navigator.clipboard.writeText("anilkumarbobba26@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section id="contact" ref={ref} className="py-40 px-6 md:px-10"
      style={{ background: "var(--bg2)" }}>
      <div className="max-w-4xl mx-auto">
        <p className="reveal section-label mb-12">Contact</p>

        {/* Big headline */}
        <h2 className="reveal leading-tight mb-6"
          style={{ fontSize: "clamp(2.5rem,7vw,6rem)", fontWeight: 800, letterSpacing: "-0.03em" }}>
          Let&apos;s build
          <br />
          <span className="grad">something great.</span>
        </h2>

        <p className="reveal mb-4 text-base leading-relaxed" style={{ color: "var(--muted)", maxWidth: 520 }}>
          Open to full-time frontend roles and freelance projects in React &amp; TypeScript.
          Whether you have a role in mind or just want to talk real-time UI architecture —
          I&apos;d love to hear from you.
        </p>

        {/* Availability badge */}
        <p className="reveal mb-12 flex items-center gap-2.5 text-sm" style={{ color: "var(--muted)" }}>
          <span className="w-2.5 h-2.5 rounded-full gpulse flex-shrink-0" style={{ background: "#7c5cfc" }} />
          Currently available for opportunities
        </p>

        {/* CTAs */}
        <div className="reveal flex flex-wrap gap-4 mb-20">
          <a href="mailto:anilkumarbobba26@gmail.com" className="btn-primary">
            Say Hello
          </a>
          <button onClick={copy} className="btn-outline">
            {copied ? "✓ Copied!" : "⎘ Copy Email"}
          </button>
        </div>

        {/* Divider */}
        <div className="reveal" style={{ height: 1, background: "var(--border)", marginBottom: 32 }} />

        {/* Socials */}
        <div className="reveal flex flex-wrap gap-8">
          {socials.map(s => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
              className="mono text-xs tracking-wide transition-colors hover:text-white"
              style={{ color: "var(--muted)" }}>
              {s.label} ↗
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
