import { Shield } from "lucide-react";

const nodes = [
  { id: "internet", x: 40, y: 40, label: "WAN" },
  { id: "firewall", x: 220, y: 40, label: "Firewall" },
  { id: "router", x: 220, y: 160, label: "Router" },
  { id: "switch1", x: 100, y: 260, label: "Switch" },
  { id: "switch2", x: 340, y: 260, label: "Switch" },
  { id: "server", x: 100, y: 360, label: "Server" },
  { id: "endpoint", x: 340, y: 360, label: "Endpoint" },
];

const links = [
  ["internet", "firewall"],
  ["firewall", "router"],
  ["router", "switch1"],
  ["router", "switch2"],
  ["switch1", "server"],
  ["switch2", "endpoint"],
];

const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));

export default function NetworkGraphic({ className = "" }) {
  return (
    <div className={`relative ${className}`}>
      <svg
        viewBox="0 0 420 420"
        className="w-full h-auto"
        role="img"
        aria-label="Diagram of a secured network topology with a firewall guarding internal switches, server, and endpoint"
      >
        {links.map(([a, b], i) => {
          const A = byId[a];
          const B = byId[b];
          return (
            <line
              key={i}
              x1={A.x}
              y1={A.y}
              x2={B.x}
              y2={B.y}
              stroke="var(--color-line)"
              strokeWidth="1.5"
            />
          );
        })}
        {links.map(([a, b], i) => {
          const A = byId[a];
          const B = byId[b];
          return (
            <line
              key={`trace-${i}`}
              x1={A.x}
              y1={A.y}
              x2={B.x}
              y2={B.y}
              stroke="var(--color-signal)"
              strokeWidth="1.5"
              strokeOpacity="0.6"
              className="trace-path"
              style={{ animationDelay: `${i * 0.25}s` }}
            />
          );
        })}

        {nodes.map((n) => (
          <g key={n.id}>
            {n.id === "firewall" ? (
              <rect
                x={n.x - 22}
                y={n.y - 22}
                width="44"
                height="44"
                rx="10"
                fill="var(--color-surface-2)"
                stroke="var(--color-signal)"
                strokeWidth="1.5"
              />
            ) : (
              <circle
                cx={n.x}
                cy={n.y}
                r="14"
                fill="var(--color-surface-2)"
                stroke="var(--color-line)"
                strokeWidth="1.5"
              />
            )}
            <circle
              cx={n.x}
              cy={n.y}
              r="4"
              fill="var(--color-signal)"
              className="node-pulse"
              style={{ animationDelay: `${nodes.indexOf(n) * 0.2}s` }}
            />
            <text
              x={n.x}
              y={n.y + 34}
              textAnchor="middle"
              fill="var(--color-ink-dim)"
              fontFamily="var(--font-mono)"
              fontSize="10"
              letterSpacing="0.05em"
            >
              {n.label.toUpperCase()}
            </text>
          </g>
        ))}
      </svg>
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 rounded-full border border-line bg-surface-2/90 px-3 py-1 text-[10px] font-mono tracking-wide text-signal">
        <Shield size={12} />
        PERIMETER SECURED
      </div>
    </div>
  );
}
