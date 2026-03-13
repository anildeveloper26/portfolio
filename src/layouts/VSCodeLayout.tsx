import { Outlet, Link, useRouterState } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import CursorFollower from "@/components/CursorFollower";
import LoadingScreen from "@/components/LoadingScreen";

/* ─── Sidebar file definitions ───────────────────── */
const files = [
  { name: "home.tsx",      path: "/",           ext: "tsx",  color: "#61afef" },
  { name: "about.html",    path: "/about",       ext: "html", color: "#e06c75" },
  { name: "projects.js",   path: "/projects",    ext: "js",   color: "#e5c07b" },
  { name: "skills.json",   path: "/skills",      ext: "json", color: "#d19a66" },
  { name: "experience.ts", path: "/experience",  ext: "ts",   color: "#61afef" },
  { name: "contact.css",   path: "/contact",     ext: "css",  color: "#c678dd" },
  { name: "README.md",     path: "/readme",      ext: "md",   color: "#98c379" },
];

const activityIcons = [
  { icon: "⬚", label: "Explorer",       active: true  },
  { icon: "⌕", label: "Search",         active: false },
  { icon: "⑂", label: "Source Control", active: false },
  { icon: "⬡", label: "Extensions",     active: false },
];

/* ─── File icon badge ────────────────────────────── */
function FileIcon({ ext, color }: { ext: string; color: string }) {
  const label: Record<string, string> = {
    tsx: "TS", html: "H", js: "JS", json: "{}", ts: "TS", css: "C", md: "M",
  };
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", justifyContent: "center",
      width: 16, height: 16, borderRadius: 2, fontSize: 8, fontWeight: 700,
      background: color + "28", color, flexShrink: 0,
      fontFamily: "Fira Code, monospace", lineHeight: 1,
    }}>
      {label[ext] ?? ext.toUpperCase().slice(0, 2)}
    </span>
  );
}

/* ─── Main layout ────────────────────────────────── */
export default function VSCodeLayout() {
  const [loading, setLoading]   = useState(true);
  const [show, setShow]         = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    if (!loading) requestAnimationFrame(() => setShow(true));
  }, [loading]);

  const routerState  = useRouterState();
  const currentPath  = routerState.location.pathname;
  const activeFile   = files.find(f => f.path === currentPath) ?? files[0];

  if (loading) return <LoadingScreen onDone={() => setLoading(false)} />;

  return (
    <div style={{ opacity: show ? 1 : 0, transition: "opacity 0.5s ease", height: "100svh", display: "flex", flexDirection: "column", background: "#1e1e1e" }}>
      <CursorFollower />

      {/* ── Title bar ─────────────────────────────── */}
      <div className="flex items-center justify-between px-4 flex-shrink-0"
        style={{ background: "#3c3c3c", height: 36, borderBottom: "1px solid #252526" }}>
        <div className="flex items-center gap-1.5">
          <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#ff5f57", display: "block" }} />
          <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#ffbd2e", display: "block" }} />
          <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#28c840", display: "block" }} />
        </div>
        <span style={{ fontFamily: "Fira Code, monospace", fontSize: 12, color: "#cccccc" }}>
          anil-bobba : portfolio
        </span>
        <span style={{
          fontFamily: "Fira Code, monospace", fontSize: 11, color: "#888",
          border: "1px solid #555", borderRadius: 3, padding: "1px 6px",
        }}>
          Ctrl P
        </span>
      </div>

      {/* ── Body row ──────────────────────────────── */}
      <div className="flex flex-1 overflow-hidden">

        {/* Activity bar */}
        <div className="flex flex-col items-center pt-2 gap-1 flex-shrink-0"
          style={{ width: 48, background: "#333333", borderRight: "1px solid #252526" }}>
          {activityIcons.map(a => (
            <button
              key={a.label}
              title={a.label}
              onClick={() => a.label === "Explorer" && setSidebarOpen(o => !o)}
              className="flex items-center justify-center w-10 h-10 rounded transition-opacity hover:opacity-80"
              style={{
                color: a.active ? "#cccccc" : "#888888",
                borderLeft: a.active ? "2px solid #cccccc" : "2px solid transparent",
                fontSize: 16, background: "transparent", border: "none",
                cursor: "none",
              }}>
              {a.icon}
            </button>
          ))}
          <button title="Settings"
            className="mt-auto mb-3 flex items-center justify-center w-10 h-10"
            style={{ color: "#888888", fontSize: 16, background: "transparent", border: "none", cursor: "none" }}>
            ⚙
          </button>
        </div>

        {/* File sidebar */}
        {sidebarOpen && (
          <div className="flex flex-col flex-shrink-0"
            style={{ width: 210, background: "#252526", borderRight: "1px solid #1e1e1e" }}>
            {/* Header */}
            <div className="px-4 py-2 flex-shrink-0"
              style={{ borderBottom: "1px solid #1e1e1e" }}>
              <span style={{ fontFamily: "Fira Code, monospace", fontSize: 10, fontWeight: 700, color: "#bbbbbb", letterSpacing: "0.1em", textTransform: "uppercase" }}>
                Portfolio
              </span>
            </div>

            {/* Folder */}
            <div className="px-3 py-1.5 flex items-center gap-1">
              <span style={{ fontSize: 10, color: "#888" }}>▼</span>
              <span style={{ fontFamily: "Fira Code, monospace", fontSize: 11, color: "#cccccc" }}>SRC</span>
            </div>

            {/* Files */}
            {files.map(f => (
              <Link
                key={f.name}
                to={f.path as "/"}
                className="flex items-center gap-2 w-full text-left transition-colors"
                style={{
                  padding: "5px 8px 5px 24px",
                  background: activeFile.name === f.name ? "#37373d" : "transparent",
                  borderLeft: activeFile.name === f.name ? "2px solid var(--accent)" : "2px solid transparent",
                  textDecoration: "none",
                }}>
                <FileIcon ext={f.ext} color={f.color} />
                <span style={{
                  fontFamily: "Fira Code, monospace", fontSize: 12,
                  color: activeFile.name === f.name ? "#ffffff" : "#aaaaaa",
                  whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                }}>
                  {f.name}
                </span>
              </Link>
            ))}
          </div>
        )}

        {/* ── Editor pane ──────────────────────────── */}
        <div className="flex flex-col flex-1 overflow-hidden">

          {/* Tab bar */}
          <div className="flex items-center flex-shrink-0"
            style={{ background: "#2d2d2d", borderBottom: "1px solid #1e1e1e", height: 36 }}>
            <div className="flex items-center gap-2 px-4 h-full"
              style={{ background: "#1e1e1e", borderRight: "1px solid #3e3e3e", borderTop: "1px solid #007acc" }}>
              <FileIcon ext={activeFile.ext} color={activeFile.color} />
              <span style={{ fontFamily: "Fira Code, monospace", fontSize: 12, color: "#cccccc" }}>
                {activeFile.name}
              </span>
              <span style={{ fontSize: 12, color: "#666", marginLeft: 4 }}>×</span>
            </div>
          </div>

          {/* Breadcrumb */}
          <div className="flex items-center gap-1 px-4 flex-shrink-0"
            style={{ height: 26, background: "#1e1e1e", borderBottom: "1px solid #252526" }}>
            {["anil-bobba", "src", activeFile.name].map((part, i, arr) => (
              <span key={part} className="flex items-center gap-1">
                <span style={{ fontFamily: "Fira Code, monospace", fontSize: 11, color: i === arr.length - 1 ? "#cccccc" : "#666" }}>
                  {part}
                </span>
                {i < arr.length - 1 && <span style={{ color: "#444", fontSize: 10 }}>›</span>}
              </span>
            ))}
          </div>

          {/* ── Route outlet (scrollable) ─────────── */}
          <div className="flex-1 overflow-y-auto" style={{ background: "#1e1e1e" }}>
            <Outlet />
          </div>

        </div>{/* /editor pane */}
      </div>{/* /body row */}

      {/* ── Status bar ────────────────────────────── */}
      <div className="flex items-center justify-between px-4 flex-shrink-0"
        style={{ background: "#007acc", height: 24, fontSize: 11, fontFamily: "Fira Code, monospace", color: "#ffffff" }}>
        <div className="flex items-center gap-4">
          <span>⑂ main</span>
          <span>↑1 ~3</span>
        </div>
        <div className="flex items-center gap-4">
          <span>{activeFile.ext === "tsx" || activeFile.ext === "ts" ? "TypeScript React" : activeFile.ext.toUpperCase()}</span>
          <span>UTF-8</span>
          <span>Ln 1, Col 1</span>
        </div>
      </div>

    </div>
  );
}
