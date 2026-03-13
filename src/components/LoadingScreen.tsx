import { useEffect, useState } from "react";

export default function LoadingScreen({ onDone }: { onDone: () => void }) {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setPct(p => {
        if (p >= 100) { clearInterval(t); setTimeout(onDone, 350); return 100; }
        return Math.min(p + Math.random() * 14 + 3, 100);
      });
    }, 70);
    return () => clearInterval(t);
  }, [onDone]);

  return (
    <div className="fixed inset-0 z-[999] flex flex-col items-center justify-center"
      style={{ background: "var(--bg)" }}>
      {/* Monogram */}
      <div className="relative flex items-center justify-center w-16 h-16 mb-10">
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
          <circle cx="32" cy="32" r="31" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
          <circle cx="32" cy="32" r="31" stroke="var(--accent)" strokeWidth="1"
            strokeDasharray="194.78" strokeDashoffset={194.78 * (1 - pct / 100)}
            strokeLinecap="round"
            style={{ transition: "stroke-dashoffset 0.1s linear", transform: "rotate(-90deg)", transformOrigin: "50% 50%" }} />
          <text x="50%" y="54%" textAnchor="middle" dominantBaseline="middle"
            fontFamily="Syne, sans-serif" fontWeight="700" fontSize="18" fill="var(--text)">
            AK
          </text>
        </svg>
      </div>

      {/* Progress bar */}
      <div className="w-48 h-px" style={{ background: "rgba(255,255,255,0.06)" }}>
        <div className="loading-bar" style={{ width: `${pct}%` }} />
      </div>
      <p className="mono text-xs mt-4 tracking-widest" style={{ color: "var(--dim)" }}>
        {Math.round(pct)}%
      </p>
    </div>
  );
}
