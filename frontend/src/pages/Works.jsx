import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Works() {
  const [works, setWorks] = useState([]);

  useEffect(() => {
    fetch("/api/works")
      .then((r) => r.json())
      .then(setWorks)
      .catch(console.error);
  }, []);

  return (
    <main style={{ minHeight: "100vh", background: "var(--cream)", color: "var(--ink)" }}>
      <div className="checker-strip" />
      <div style={{ maxWidth: 820, margin: "0 auto", padding: "3rem 1.5rem" }}>
        <Link to="/" className="btn-pill" style={{ textDecoration: "none", display: "inline-block" }}>
          ← Back to Shop
        </Link>

        <h1 style={{ color: "var(--green)", fontSize: "clamp(2rem, 5vw, 3.2rem)", marginBottom: "0.5rem" }}>
          HOW IT WORKS §
        </h1>
        <p style={{ fontSize: "1.05rem", marginBottom: "2.5rem" }}>
          The DIY side of the studio—slicer settings, filament experiments, and build notes behind each print.
        </p>

        <div style={{ display: "grid", gap: "1.8rem" }}>
          {works.map((w) => (
            <article
              key={w.id}
              style={{
                background: "#fffaf0",
                border: "3px solid var(--green)",
                borderRadius: "16px",
                padding: "1.6rem",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "0.5rem" }}>
                <h2 style={{ margin: 0, color: "var(--green)" }}>{w.title}</h2>
                <span style={{ fontWeight: 700, color: "var(--orange)" }}>
                  {w.filament} · {w.duration}
                </span>
              </div>
              <p>{w.summary}</p>
              <ol style={{ paddingLeft: "1.2rem", margin: 0 }}>
                {w.steps.map((step, i) => (
                  <li key={i} style={{ marginBottom: "0.4rem" }}>{step}</li>
                ))}
              </ol>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
