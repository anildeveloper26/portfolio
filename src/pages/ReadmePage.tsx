export default function ReadmePage() {
  return (
    <div className="px-6 md:px-12 py-8" style={{ fontFamily: "Fira Code, monospace", maxWidth: 720 }}>
      <p style={{ color: "#6a9955", fontSize: 13, marginBottom: 24 }}>{"# README.md"}</p>

      <h1 style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "clamp(1.8rem,4vw,3rem)", color: "#ffffff", marginBottom: 8 }}>
        Anil Kumar Bobba
      </h1>
      <p style={{ color: "#61afef", fontSize: 13, marginBottom: 24 }}>Frontend Developer · React · TypeScript · TanStack</p>

      <p style={{ color: "#6a9955", fontSize: 12, marginBottom: 8 }}>{"## About"}</p>
      <p style={{ color: "#abb2bf", fontSize: 13, lineHeight: 1.8, marginBottom: 24 }}>
        Frontend developer with 1.5+ years of production experience specialising in React,
        TypeScript, and the TanStack ecosystem. Currently at Actanos building an IoT dashboard
        monitoring 500+ live devices via MQTT.
      </p>

      <p style={{ color: "#6a9955", fontSize: 12, marginBottom: 8 }}>{"## Stack"}</p>
      <div style={{ color: "#abb2bf", fontSize: 13, lineHeight: 2, marginBottom: 24 }}>
        {["React.js", "TypeScript", "TanStack Query / Table / Router", "Tailwind CSS", "MQTT Protocol", "Node.js / Express", "MongoDB"].map(s => (
          <div key={s} style={{ display: "flex", gap: 8 }}>
            <span style={{ color: "#e5c07b" }}>-</span>
            <span>{s}</span>
          </div>
        ))}
      </div>

      <p style={{ color: "#6a9955", fontSize: 12, marginBottom: 8 }}>{"## Contact"}</p>
      <div style={{ color: "#abb2bf", fontSize: 13, lineHeight: 2 }}>
        <div><span style={{ color: "#c678dd" }}>email</span><span style={{ color: "#555" }}>: </span><span style={{ color: "#98c379" }}>anilkumarbobba26@gmail.com</span></div>
        <div><span style={{ color: "#c678dd" }}>github</span><span style={{ color: "#555" }}>: </span><span style={{ color: "#98c379" }}>github.com/anildeveloper26</span></div>
        <div><span style={{ color: "#c678dd" }}>linkedin</span><span style={{ color: "#555" }}>: </span><span style={{ color: "#98c379" }}>linkedin.com/in/anil-kumar-bobba-455094255</span></div>
      </div>
    </div>
  );
}
