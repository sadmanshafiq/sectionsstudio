// Broken-circle product frame matching the Products mockup
export function BrokenCircleFrame({ seed = 0 }) {
  const rotation = (seed * 37) % 180;
  return (
    <svg className="product-ring" viewBox="0 0 200 200" style={{ transform: `rotate(${rotation}deg)` }}>
      <path
        d="M 35 115 A 72 72 0 0 1 118 28"
        fill="none"
        stroke="#141414"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <path
        d="M 165 85 A 72 72 0 0 1 82 172"
        fill="none"
        stroke="#141414"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

// Oak & Maple autumn leaves scattered along the outer trapezoid edges
export function AutumnEdges() {
  const leaves = [
    { top: "4%", left: "3%", rot: -22, scale: 0.9, type: "oak" },
    { top: "14%", left: "8%", rot: 18, scale: 1.05, type: "maple" },
    { top: "32%", left: "2%", rot: -35, scale: 0.85, type: "oak" },
    { top: "55%", left: "1%", rot: 12, scale: 1.1, type: "maple" },
    { top: "6%", right: "5%", rot: 28, scale: 0.95, type: "maple" },
    { top: "22%", right: "4%", rot: -15, scale: 1.0, type: "oak" },
    { top: "46%", right: "2%", rot: 35, scale: 0.9, type: "maple" },
    { top: "70%", right: "3%", rot: -25, scale: 1.1, type: "oak" },
  ];

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 1 }}>
      {leaves.map((l, idx) => (
        <svg
          key={idx}
          width="68"
          height="68"
          viewBox="0 0 100 100"
          style={{
            position: "absolute",
            top: l.top,
            left: l.left,
            right: l.right,
            transform: `rotate(${l.rot}deg) scale(${l.scale})`,
            opacity: 0.9,
          }}
        >
          {l.type === "maple" ? (
            <path
              d="M50 8 L57 32 L78 24 L68 45 L88 52 L65 62 L72 78 L53 70 L50 92 L47 70 L28 78 L35 62 L12 52 L32 45 L22 24 L43 32 Z"
              fill="#e35d1e"
            />
          ) : (
            <g>
              <path
                d="M50 10 C62 12 65 25 74 28 C82 32 76 46 82 54 C76 64 65 64 62 76 C56 80 52 80 50 90 C48 80 44 80 38 76 C35 64 24 64 18 54 C24 46 18 32 26 28 C35 25 38 12 50 10 Z"
                fill="#c74e16"
              />
              <path d="M50 22 L50 88" stroke="#7d2405" strokeWidth="3" strokeLinecap="round" />
            </g>
          )}
        </svg>
      ))}
    </div>
  );
}

// Black cat mascot in the bottom-right corner
export function CatMascot() {
  return (
    <svg width="64" height="72" viewBox="0 0 80 90" aria-hidden="true">
      {/* Raised paw */}
      <path d="M18 42 L15 16 C15 10 25 10 25 16 L27 42 Z" fill="#1e1e1e" />
      <circle cx="20" cy="15" r="2" fill="#f2ead5" />
      {/* Body + head */}
      <path d="M22 82 C20 55 28 38 46 38 C64 38 68 56 66 82 Z" fill="#1e1e1e" />
      {/* Ears */}
      <polygon points="32,42 36,24 46,38" fill="#1e1e1e" />
      <polygon points="52,38 64,26 64,45" fill="#1e1e1e" />
      {/* Tail */}
      <path d="M64 78 C76 78 78 64 72 60" fill="none" stroke="#1e1e1e" strokeWidth="7" strokeLinecap="round" />
      {/* Eyes */}
      <circle cx="43" cy="48" r="4.5" fill="none" stroke="#f2ead5" strokeWidth="2" />
      <circle cx="55" cy="51" r="4.5" fill="none" stroke="#f2ead5" strokeWidth="2" />
      {/* Whiskers */}
      <path d="M46 57 L44 63 M50 58 L51 64" stroke="#f2ead5" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
