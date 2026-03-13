import { useEffect, useRef } from "react";

const categories = [
  {
    name: "Core",
    color: "#7c5cfc",
    skills: ["React.js", "TypeScript", "JavaScript (ES2022+)", "Next.js 14"],
  },
  {
    name: "TanStack",
    color: "#e879f9",
    skills: ["TanStack Query", "TanStack Table", "TanStack Router", "TanStack Form"],
  },
  {
    name: "Styling",
    color: "#38bdf8",
    skills: ["Tailwind CSS", "CSS Modules", "Framer Motion", "Radix UI"],
  },
  {
    name: "Real-time & APIs",
    color: "#34d399",
    skills: ["MQTT Protocol", "REST APIs", "WebSockets", "Axios"],
  },
  {
    name: "Tooling",
    color: "#fb923c",
    skills: ["Git & GitHub", "Vite", "ESLint + Prettier", "Postman"],
  },
  {
    name: "Backend & DB",
    color: "#f472b6",
    skills: ["Node.js", "Express.js", "MongoDB / Mongoose", "Render / Vercel"],
  },
];

export default function Skills() {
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
    <section id="skills" ref={ref} className="py-5 px-6 md:px-5 h-full overflow-y-auto"
      style={{ background: "var(--bg2)" }}>
      <div className="max-w-7xl mx-auto">
        <p className="reveal section-label mb-12">Skills & Tech</p>
        <h2 className="reveal mb-16 leading-tight"
          style={{ fontSize: "clamp(2rem,4vw,3.2rem)", fontWeight: 800, letterSpacing: "-0.02em" }}>
          Tools I work with
          <span style={{ color: "var(--muted)" }}> every day.</span>
        </h2>

        <div className="reveal grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map(cat => (
            <div key={cat.name} className="card rounded-xl p-6">
              {/* Category header */}
              <div className="flex items-center gap-2 mb-5">
                <span className="w-2 h-2 rounded-full" style={{ background: cat.color }} />
                <span className="mono text-xs tracking-widest uppercase"
                  style={{ color: cat.color }}>
                  {cat.name}
                </span>
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-2">
                {cat.skills.map(s => (
                  <span key={s} className="pill" style={{ borderColor: `${cat.color}30`, color: "var(--text)" }}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
