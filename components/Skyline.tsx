// Original illustration: a row of gabled canal-style houses with a beacon light.
type House = { x: number; w: number; h: number; fill: string; gable: "step" | "bell" | "point" | "flat"; };

const houses: House[] = [
  { x: 6, w: 70, h: 190, fill: "#234d77", gable: "step" },
  { x: 80, w: 62, h: 230, fill: "#2b7a78", gable: "bell" },
  { x: 146, w: 76, h: 205, fill: "#17395a", gable: "point" },
  { x: 226, w: 66, h: 250, fill: "#c9820b", gable: "step" },
  { x: 296, w: 74, h: 215, fill: "#234d77", gable: "bell" },
  { x: 374, w: 60, h: 180, fill: "#2b7a78", gable: "flat" },
];

const base = 300;

function gablePath(h: House) {
  const top = base - h.h;
  const { x, w } = h;
  const mid = x + w / 2;
  switch (h.gable) {
    case "step":
      return `M${x} ${top} h${w * 0.18} v-12 h${w * 0.18} v-12 h${w * 0.28} v12 h${w * 0.18} v12 h${w * 0.18} V${base} H${x}Z`;
    case "bell":
      return `M${x} ${top} q${w * 0.1} -4 ${w * 0.2} -14 q${w * 0.18} -16 ${w * 0.3} -16 q${w * 0.12} 0 ${w * 0.3} 16 q${w * 0.1} 10 ${w * 0.2} 14 V${base} H${x}Z`;
    case "point":
      return `M${x} ${top} L${mid} ${top - 34} L${x + w} ${top} V${base} H${x}Z`;
    default:
      return `M${x} ${top} h${w} V${base} H${x}Z`;
  }
}

export default function Skyline({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 440 320" className={className} role="img" aria-label="Illustration of gabled rental houses with a beacon light">
      <defs>
        <radialGradient id="glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F4A62A" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#F4A62A" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="259" cy="40" r="46" fill="url(#glow)" className="beacon-pulse" />
      <g>
        {houses.map((h, i) => {
          const top = base - h.h;
          const cols = Math.max(2, Math.floor(h.w / 24));
          const rows = Math.floor((h.h - 30) / 44);
          const winW = 12;
          const gap = (h.w - cols * winW) / (cols + 1);
          return (
            <g key={i}>
              <path d={gablePath(h)} fill={h.fill} />
              {Array.from({ length: rows }).map((_, r) =>
                Array.from({ length: cols }).map((__, c) => {
                  const lit = (i * 7 + r * 3 + c * 5) % 5 === 0;
                  return (
                    <rect
                      key={`${r}-${c}`}
                      x={h.x + gap + c * (winW + gap)}
                      y={top + 20 + r * 44}
                      width={winW}
                      height={24}
                      rx={2}
                      fill={lit ? "#F4A62A" : "#F8F5EF"}
                      opacity={lit ? 1 : 0.88}
                    />
                  );
                })
              )}
            </g>
          );
        })}
      </g>
      {/* beacon on the tallest house */}
      <g stroke="#F4A62A" strokeWidth="4" strokeLinecap="round">
        <path d="M259 10v10" />
        <path d="M239 17l6 8" />
        <path d="M279 17l-6 8" />
      </g>
      <circle cx="259" cy="40" r="7" fill="#F4A62A" />
      <rect x="0" y="300" width="440" height="6" rx="3" fill="#0F2A43" opacity="0.25" />
    </svg>
  );
}
