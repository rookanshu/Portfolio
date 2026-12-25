'use client';

type ProjectVisualProps = {
  name: string;
  accent: string;
  index: string;
};

function renderSchematic(name: string) {
  switch (name) {
    case 'Bus-train-Reservation-System':
      return (
        <svg className="visual-mesh" viewBox="0 0 240 240" aria-hidden="true">
          {/* Seat allocation matrix */}
          {Array.from({ length: 4 }).map((_, r) =>
            Array.from({ length: 5 }).map((__, c) => {
              const occupied = (r * 5 + c) % 3 === 0 || (r === 1 && c === 3);
              return (
                <rect
                  key={`${r}-${c}`}
                  x={44 + c * 32}
                  y={52 + r * 30}
                  width="22"
                  height="20"
                  rx="2"
                  className={occupied ? 'schem-fill-accent' : 'schem-stroke'}
                />
              );
            }),
          )}
          <path d="M44 188 L196 188" className="schem-axis" />
          <circle cx="64" cy="188" r="4" className="schem-dot" />
          <circle cx="120" cy="188" r="4" className="schem-dot-blue" />
          <circle cx="176" cy="188" r="4" className="schem-dot" />
        </svg>
      );

    case 'cpu-scheduler-simulator':
      return (
        <svg className="visual-mesh" viewBox="0 0 240 240" aria-hidden="true">
          {/* Gantt timeline bars */}
          <line x1="30" y1="184" x2="210" y2="184" className="schem-axis" />
          <rect x="34" y="64" width="54" height="18" className="schem-fill-accent" />
          <rect x="88" y="92" width="38" height="18" className="schem-fill-blue" />
          <rect x="126" y="120" width="46" height="18" className="schem-fill-accent" />
          <rect x="172" y="64" width="34" height="18" className="schem-fill-muted" />
          <rect x="64" y="148" width="68" height="18" className="schem-fill-blue" />
          {[34, 78, 122, 166, 210].map((x) => (
            <line key={x} x1={x} y1="54" x2={x} y2="190" className="schem-gridline" />
          ))}
        </svg>
      );

    case 'conflict-':
      return (
        <svg className="visual-mesh" viewBox="0 0 240 240" aria-hidden="true">
          {/* Multi-service architecture graph */}
          <path d="M58 120 L120 68 L182 120 L120 172 Z" className="mesh-path" fill="none" />
          <line x1="58" y1="120" x2="182" y2="120" className="schem-axis" />
          <line x1="120" y1="68" x2="120" y2="172" className="schem-axis" />
          {[
            [58, 120],
            [120, 68],
            [182, 120],
            [120, 172],
            [120, 120],
          ].map(([cx, cy], idx) => (
            <rect
              key={idx}
              x={cx - 12}
              y={cy - 10}
              width="24"
              height="20"
              className={idx === 4 ? 'schem-fill-accent' : 'schem-box'}
            />
          ))}
        </svg>
      );

    case 'SIH-26':
      return (
        <svg className="visual-mesh" viewBox="0 0 240 240" aria-hidden="true">
          {/* Logistics routing contours */}
          <circle cx="120" cy="120" r="72" className="mesh-ring" fill="none" />
          <circle cx="120" cy="120" r="46" className="schem-stroke" fill="none" />
          <path d="M56 154 C88 92, 146 152, 186 78" className="mesh-path" fill="none" />
          <circle cx="56" cy="154" r="5" className="schem-dot" />
          <circle cx="120" cy="120" r="5" className="schem-dot-blue" />
          <circle cx="186" cy="78" r="5" className="schem-dot" />
        </svg>
      );

    case 'NFT-web':
      return (
        <svg className="visual-mesh" viewBox="0 0 240 240" aria-hidden="true">
          {/* Isometric asset stack */}
          <polygon points="120,46 184,82 120,118 56,82" className="schem-stroke" fill="none" />
          <polygon points="120,76 184,112 120,148 56,112" className="schem-fill-muted" />
          <polygon points="120,106 184,142 120,178 56,142" className="schem-stroke-accent" fill="none" />
          <line x1="120" y1="46" x2="120" y2="178" className="schem-gridline" />
        </svg>
      );

    case 'Angry-Flap':
      return (
        <svg className="visual-mesh" viewBox="0 0 240 240" aria-hidden="true">
          {/* Game loop trajectory + obstacles */}
          <rect x="86" y="34" width="22" height="58" className="schem-stroke" />
          <rect x="86" y="136" width="22" height="70" className="schem-stroke" />
          <rect x="148" y="34" width="22" height="86" className="schem-stroke" />
          <rect x="148" y="160" width="22" height="46" className="schem-stroke" />
          <path d="M36 128 Q68 88 97 114 T159 138 T206 108" className="mesh-path" fill="none" />
          <circle cx="97" cy="114" r="5" className="schem-dot" />
        </svg>
      );

    case 'Portfolio':
      return (
        <svg className="visual-mesh" viewBox="0 0 240 240" aria-hidden="true">
          {/* Editorial page wireframe */}
          <rect x="40" y="42" width="160" height="156" className="schem-stroke" />
          <line x1="40" y1="68" x2="200" y2="68" className="schem-axis" />
          <line x1="82" y1="68" x2="82" y2="198" className="schem-axis" />
          <rect x="96" y="84" width="88" height="24" className="schem-fill-accent" />
          <rect x="96" y="120" width="54" height="10" className="schem-fill-blue" />
          <rect x="96" y="140" width="88" height="40" className="schem-fill-muted" />
        </svg>
      );

    default:
      return (
        <svg className="visual-mesh" viewBox="0 0 240 240" aria-hidden="true">
          <line x1="24" y1="120" x2="216" y2="120" className="mesh-axis" />
          <line x1="120" y1="24" x2="120" y2="216" className="mesh-axis" />
          <path d="M48 164 L112 78 L168 144" fill="none" className="mesh-path" />
          <circle cx="120" cy="120" r="56" fill="none" className="mesh-ring" />
          <circle cx="48" cy="164" r="4" className="schem-dot" />
          <circle cx="112" cy="78" r="4" className="schem-dot-blue" />
          <circle cx="168" cy="144" r="4" className="schem-dot" />
        </svg>
      );
  }
}

export default function ProjectVisual({ name, accent, index }: ProjectVisualProps) {
  return (
    <div
      className={`project-visual ${accent}`}
      aria-label={`Technical schematic for ${name}`}
      role="img"
    >
      {renderSchematic(name)}
      <span className="visual-label">{index} / SCHEMATIC</span>
      <span className="visual-corner">{name.slice(0, 12).toUpperCase()}</span>
    </div>
  );
}
