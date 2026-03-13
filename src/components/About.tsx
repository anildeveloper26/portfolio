import { useEffect, useRef } from "react";

const stack = [
  "React.js", "TypeScript", "TanStack Query", "TanStack Table",
  "TanStack Router", "Tailwind CSS", "MQTT Protocol", "REST APIs",
  "Next.js", "Git & GitHub",
];

export default function About() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("show"); }),
      { threshold: 0.1 }
    );
    ref.current?.querySelectorAll(".reveal, .reveal-l, .reveal-r").forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="about" ref={ref} className="py-5 max-w-full mx-auto px-6 md:px-5">
      <p className="reveal section-label mb-12">About me</p>

      <div className="grid md:grid-cols-5 gap-16 items-start">
        {/* Text — 3 cols */}
        <div className="md:col-span-3">
          <h2 className="reveal mb-8 leading-tight"
            style={{ fontSize: "clamp(2rem,4vw,3.2rem)", fontWeight: 800, letterSpacing: "-0.02em" }}>
            Building interfaces
            <br />
            <span style={{ color: "var(--muted)" }}>that perform under pressure.</span>
          </h2>

          <div className="reveal space-y-4 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
            <p>
              Frontend developer with 1.5+ years of production experience. I specialise in React,
              TypeScript, and the TanStack ecosystem — crafting UIs that handle real-time data
              streams and thousands of rows without a frame drop.
            </p>
            <p>
              At Actanos I architect an IoT dashboard monitoring 500+ live devices via MQTT.
              I've pushed TanStack Table to 1,000+ row virtualisation at sub-100ms render
              times and cut API calls by ~60% through intelligent cache strategies.
            </p>
            <p>
              B.Tech in ECE from RGUKT Srikakulam — an engineering background that keeps me
              thinking in systems and optimising at every layer of the stack.
            </p>
          </div>

          <div className="reveal mt-10 flex flex-wrap gap-2">
            {stack.map(t => (
              <span key={t} className="pill">{t}</span>
            ))}
          </div>
        </div>

        {/* Photo — 2 cols */}
        <div className="reveal-r md:col-span-2">
          <div className="relative" style={{ maxWidth: 320 }}>
            <div className="absolute -top-3 -left-3 w-16 h-16 pointer-events-none"
              style={{ borderTop: "2px solid var(--accent)", borderLeft: "2px solid var(--accent)" }} />
            <div className="absolute -bottom-3 -right-3 w-16 h-16 pointer-events-none"
              style={{ borderBottom: "2px solid var(--accent2)", borderRight: "2px solid var(--accent2)" }} />

            <img
              src="/profile.jpeg"
              alt="Anil Kumar Bobba"
              width={320}
              height={400}
              className="w-full object-cover"
              style={{ filter: "grayscale(15%) contrast(1.05)", display: "block" }}
            />

            <div className="absolute bottom-0 left-0 right-0 px-5 py-4"
              style={{ background: "linear-gradient(to top, rgba(12,12,14,0.95), transparent)" }}>
              <p style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 14, color: "var(--text)" }}>
                Anil Kumar Bobba
              </p>
              <p className="mono text-xs mt-0.5" style={{ color: "var(--accent)" }}>
                Frontend Developer · Actanos
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
