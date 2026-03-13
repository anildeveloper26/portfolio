import { useEffect, useRef } from "react";

const projects = [
  {
    num: "01",
    title: "Device Management Dashboard",
    desc: "Production IoT dashboard monitoring 500+ live devices. Real-time MQTT streaming, 1,000+ row virtualised grids at sub-100ms render, 8+ type-safe routes, ~60% fewer API calls.",
    tags: ["React", "TypeScript", "TanStack Suite", "MQTT", "Tailwind CSS"],
    year: "2025",
    accent: "#7c5cfc",
    href: "https://github.com/anildeveloper26",
  },
  {
    num: "02",
    title: "ORC Issue Tracker",
    desc: "Issue tracking system with multi-status workflows, severity classification, PDF report generation, and optimistic concurrent edits.",
    tags: ["React", "TypeScript", "TanStack Query", "Tailwind"],
    year: "2025",
    accent: "#e879f9",
    href: "https://github.com/anildeveloper26",
  },
  {
    num: "03",
    title: "IdeaSpark — Idea Board",
    desc: "Full-stack MERN idea pitching board. Users post, browse, and upvote ideas. Debounced search, pagination, inline delete confirmation. Deployed on Vercel + Render.",
    tags: ["Next.js", "TypeScript", "Express", "MongoDB", "Tailwind"],
    year: "2025",
    accent: "#38bdf8",
    href: "https://github.com/anildeveloper26/cashflowcrew-assignment",
    live: "https://cashflowcrew.vercel.app",
  },
];

export default function Projects() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("show"); }),
      { threshold: 0.1 }
    );
    ref.current?.querySelectorAll(".reveal").forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="projects" ref={ref} className="py-5 px-6 md:px-5 h-full overflow-y-auto"
      style={{ background: "var(--bg2)" }}>
      <div className="max-w-7xl mx-auto">
        <p className="reveal section-label mb-12">Projects</p>
        <h2 className="reveal mb-16 leading-tight"
          style={{ fontSize: "clamp(2rem,4vw,3.2rem)", fontWeight: 800, letterSpacing: "-0.02em" }}>
          Selected work
          <span style={{ color: "var(--muted)" }}>.</span>
        </h2>

        <div className="reveal grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map(p => (
            <a key={p.num} href={p.href} target="_blank" rel="noopener noreferrer"
              className="card rounded-xl p-7 flex flex-col justify-between group"
              style={{ minHeight: 280 }}>

              {/* Top row */}
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="mono text-xs" style={{ color: p.accent }}>{p.num}</span>
                  <div className="flex items-center gap-2">
                    {p.live && (
                      <span className="mono text-xs px-2 py-0.5 rounded"
                        style={{ background: `${p.accent}18`, color: p.accent, border: `1px solid ${p.accent}40` }}>
                        Live ↗
                      </span>
                    )}
                    <span className="text-sm transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 duration-300"
                      style={{ color: "var(--dim)" }}>
                      ↗
                    </span>
                  </div>
                </div>

                <h3 className="mb-3 leading-tight"
                  style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 18, color: "var(--text)" }}>
                  {p.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                  {p.desc}
                </p>
              </div>

              {/* Bottom */}
              <div>
                {/* Divider */}
                <div className="my-5" style={{ height: 1, background: "var(--border)" }} />
                <div className="flex flex-wrap gap-1.5">
                  {p.tags.map(t => (
                    <span key={t} className="pill" style={{ borderColor: `${p.accent}30`, fontSize: 10 }}>{t}</span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
