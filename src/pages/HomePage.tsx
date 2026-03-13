import { useState, useEffect } from "react";
import { Link } from "@tanstack/react-router";

const roles = [
  { label: "Frontend Developer", color: "#61afef" },
  { label: "React Specialist",   color: "#c678dd" },
  { label: "TanStack Expert",    color: "#98c379" },
  { label: "@ Actanos",          color: "#e5c07b" },
];

const stats = [
  { val: "1.5+", label: "YEARS",          sub: "Experience"          },
  { val: "500+", label: "IOT DEVICES",    sub: "Monitored live"      },
  { val: "60%",  label: "FEWER API CALLS",sub: "Via TanStack Query"  },
  { val: "∞",    label: "CURIOSITY",      sub: "Always learning"     },
];

const socials = [
  { label: "GitHub",   href: "https://github.com/anildeveloper26" },
  { label: "LinkedIn", href: "https://linkedin.com/in/anil-kumar-bobba-455094255" },
  { label: "Email",    href: "mailto:anilkumarbobba26@gmail.com" },
  { label: "Phone",    href: "tel:+917842339300" },
];

const words = ["Frontend Developer", "React Specialist", "TanStack Expert", "UI Engineer"];

function useTypewriter() {
  const [idx, setIdx]       = useState(0);
  const [text, setText]     = useState("");
  const [typing, setTyping] = useState(true);
  useEffect(() => {
    const target = words[idx];
    let t: ReturnType<typeof setTimeout>;
    if (typing) {
      if (text.length < target.length) t = setTimeout(() => setText(target.slice(0, text.length + 1)), 65);
      else t = setTimeout(() => setTyping(false), 2200);
    } else {
      if (text.length > 0) t = setTimeout(() => setText(text.slice(0, -1)), 30);
      else { setIdx(i => (i + 1) % words.length); setTyping(true); }
    }
    return () => clearTimeout(t);
  }, [text, typing, idx]);
  return text;
}

export default function HomePage() {
  const text = useTypewriter();

  return (
    <div className="px-6 md:px-12 py-8">

      {/* Line 1 — comment */}
      <div className="flex items-start gap-4 mb-8">
        <span style={{ fontFamily: "Fira Code, monospace", fontSize: 13, color: "#555", minWidth: 20, textAlign: "right", userSelect: "none" }}>1</span>
        <span style={{ fontFamily: "Fira Code, monospace", fontSize: 13, color: "#6a9955" }}>
          // hello world !! Welcome to my portfolio
        </span>
      </div>

      {/* Name */}
      <div className="mb-6 leading-none"
        style={{ fontSize: "clamp(2.8rem,7vw,6.5rem)", fontFamily: "Syne, sans-serif", fontWeight: 800, letterSpacing: "-0.02em" }}>
        <div style={{ color: "#ffffff" }}>Anil Kumar</div>
        <div className="grad">Bobba</div>
      </div>

      {/* Role tags */}
      <div className="flex flex-wrap gap-2 mb-6">
        {roles.map(r => (
          <span key={r.label} className="flex items-center gap-1.5"
            style={{
              fontFamily: "Fira Code, monospace", fontSize: 12,
              border: `1px solid ${r.color}55`, borderRadius: 4,
              padding: "3px 10px", color: r.color, background: r.color + "12",
            }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: r.color, display: "inline-block" }} />
            {r.label}
          </span>
        ))}
      </div>

      {/* Bio */}
      <p style={{ fontFamily: "Fira Code, monospace", fontSize: 13, color: "#abb2bf", lineHeight: 1.9, maxWidth: 580, marginBottom: 20 }}>
        I live at the intersection of{" "}
        <span style={{ color: "#61afef" }}>React</span>,{" "}
        <span style={{ color: "#c678dd" }}>TypeScript</span>, and{" "}
        <span style={{ color: "#98c379" }}>real-time data</span>.
        I build systems that are genuinely{" "}
        <span style={{ color: "#e5c07b", fontWeight: 600 }}>fast and scalable</span>.
      </p>

      {/* Typewriter */}
      <p style={{ fontFamily: "Fira Code, monospace", fontSize: 13, color: "#555", marginBottom: 28 }}>
        <span style={{ color: "#6a9955" }}>{"// "}</span>
        <span style={{ color: "#abb2bf" }}>{text}</span>
        <span className="blink" style={{ color: "var(--accent)" }}>_</span>
      </p>

      {/* CTA buttons */}
      <div className="flex flex-wrap gap-3 mb-10">
        <Link to="/projects"
          style={{
            fontFamily: "Fira Code, monospace", fontSize: 12, fontWeight: 600,
            background: "var(--accent)", color: "#fff",
            padding: "9px 20px", borderRadius: 4, textDecoration: "none",
            display: "inline-flex", alignItems: "center", gap: 8,
          }}>
          <span>⬚</span> Projects
        </Link>
        <Link to="/about"
          style={{
            fontFamily: "Fira Code, monospace", fontSize: 12,
            background: "transparent", color: "#abb2bf",
            padding: "9px 20px", borderRadius: 4,
            border: "1px solid #3e3e3e", textDecoration: "none",
            display: "inline-flex", alignItems: "center", gap: 8,
          }}>
          <span>☺</span> About Me
        </Link>
        <Link to="/contact"
          style={{
            fontFamily: "Fira Code, monospace", fontSize: 12,
            background: "transparent", color: "#abb2bf",
            padding: "9px 20px", borderRadius: 4,
            border: "1px solid #3e3e3e", textDecoration: "none",
            display: "inline-flex", alignItems: "center", gap: 8,
          }}>
          <span>✉</span> Contact
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-0 mb-8"
        style={{ border: "1px solid #3e3e3e", borderRadius: 6, overflow: "hidden" }}>
        {stats.map((s, i) => (
          <div key={s.label} className="p-4"
            style={{ borderRight: i < 3 ? "1px solid #3e3e3e" : "none", background: "#252526" }}>
            <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "clamp(1.4rem,2.5vw,2rem)", color: "#ffffff", lineHeight: 1 }}>
              {s.val}
            </div>
            <div style={{ fontFamily: "Fira Code, monospace", fontSize: 10, color: "#888", marginTop: 4, letterSpacing: "0.08em" }}>
              {s.label}
            </div>
            <div style={{ fontFamily: "Fira Code, monospace", fontSize: 10, color: "#555", marginTop: 2 }}>
              {s.sub}
            </div>
          </div>
        ))}
      </div>

      {/* Social links */}
      <div className="flex flex-wrap gap-2 pb-8">
        {socials.map(s => (
          <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
            style={{
              fontFamily: "Fira Code, monospace", fontSize: 11, color: "#888",
              border: "1px solid #3e3e3e", borderRadius: 4, padding: "5px 12px",
              textDecoration: "none", transition: "color 0.2s, border-color 0.2s",
            }}
            onMouseEnter={e => { const el = e.currentTarget; el.style.color = "#cccccc"; el.style.borderColor = "#666"; }}
            onMouseLeave={e => { const el = e.currentTarget; el.style.color = "#888"; el.style.borderColor = "#3e3e3e"; }}>
            ↗ {s.label}
          </a>
        ))}
      </div>

    </div>
  );
}
