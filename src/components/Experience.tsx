import { useEffect, useRef } from "react";

const jobs = [
  {
    company: "Actanos",
    role: "Software Developer",
    period: "Jan 2025 – Present",
    loc: "Kandukur, AP · Full-time",
    accent: "#7c5cfc",
    points: [
      "Architected Device Management Dashboard monitoring 500+ IoT devices with live MQTT streaming",
      "TanStack Table virtualisation: 1,000+ rows at sub-100ms render times",
      "~60% fewer API calls via 500ms debounced search + TanStack Query cache invalidation",
      "Optimistic updates eliminating ~300ms perceived latency per action",
      "10+ reusable components across 3+ modules · ~30% faster per-feature dev time",
      "8+ type-safe Router routes with URL-synced pagination & filter state",
    ],
    stack: ["React", "TypeScript", "TanStack Suite", "MQTT", "Tailwind CSS"],
  },
  {
    company: "Coincent.ai",
    role: "Frontend Developer",
    period: "Dec 2023 – Jan 2024",
    loc: "Remote · 2 months",
    accent: "#e879f9",
    points: [
      "Delivered 3+ JavaScript features for a fintech platform",
      "100% on-time delivery across 2-week sprints",
      "REST API integration with clean data-fetching patterns",
    ],
    stack: ["JavaScript", "React", "REST APIs"],
  },
  {
    company: "Edureka",
    role: "Frontend Intern",
    period: "Jun – Nov 2023",
    loc: "Remote · 6 months",
    accent: "#38bdf8",
    points: [
      "20+ end-to-end projects in JS, HTML/CSS, and REST APIs",
      "100% on-time delivery every weekly sprint",
      "Responsive layouts from Figma designs",
    ],
    stack: ["JavaScript", "HTML", "CSS", "REST APIs"],
  },
  {
    company: "Skillvertex",
    role: "Frontend Developer",
    period: "Jan – Apr 2023",
    loc: "4 months",
    accent: "#fb923c",
    points: [
      "Built 3+ apps using DOM, form validation, and event-driven patterns",
      "Interactive UI components from scratch",
    ],
    stack: ["JavaScript", "HTML", "CSS"],
  },
];

export default function Experience() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("show"); }),
      { threshold: 0.08 }
    );
    ref.current?.querySelectorAll(".reveal").forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="experience" ref={ref} className="py-5 max-w-full mx-auto px-6 md:px-5">
      <p className="reveal section-label mb-12">Experience</p>
      <h2 className="reveal mb-16 leading-tight"
        style={{ fontSize: "clamp(2rem,4vw,3.2rem)", fontWeight: 800, letterSpacing: "-0.02em" }}>
        Where I&apos;ve
        <span style={{ color: "var(--muted)" }}> shipped things.</span>
      </h2>

      {/* Vertical timeline */}
      <div className="space-y-0">
        {jobs.map((job, i) => (
          <div key={job.company} className="reveal relative flex gap-8 pb-12">
            {/* Timeline track */}
            <div className="relative flex-shrink-0" style={{ width: 10 }}>
              <div className="timeline-dot" style={{ borderColor: job.accent }} />
              {i < jobs.length - 1 && <div className="timeline-line" />}
            </div>

            {/* Content */}
            <div className="flex-1 pt-0.5">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-1">
                <h3 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 20, color: "var(--text)" }}>
                  {job.role}
                </h3>
                <span style={{ color: job.accent, fontFamily: "Syne, sans-serif", fontWeight: 600, fontSize: 17 }}>
                  @ {job.company}
                </span>
              </div>
              <p className="mono text-xs mb-1" style={{ color: "var(--muted)" }}>{job.period}</p>
              <p className="mono text-xs mb-6" style={{ color: "var(--dim)" }}>{job.loc}</p>

              <ul className="space-y-2.5 mb-6">
                {job.points.map(p => (
                  <li key={p} className="flex gap-3 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                    <span style={{ color: job.accent, flexShrink: 0, marginTop: 2 }}>▸</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {job.stack.map(t => (
                  <span key={t} className="pill" style={{ borderColor: `${job.accent}35` }}>{t}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
