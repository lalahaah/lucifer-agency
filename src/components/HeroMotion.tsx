/**
 * Hero motion graphic: "빈 캔버스 → 론칭" (blank canvas → launch).
 *
 * Visualises the 4-step process from PROCESS_STEPS (Define / Design / Build / Launch)
 * as a single 12s loop. Pure SVG + CSS keyframes (see `.hm-*` in globals.css) —
 * no JS, no extra dependencies.
 *
 * The base (un-animated) styles describe the finished composition, so with
 * `prefers-reduced-motion` the user simply sees the final "Launch" frame.
 */
export default function HeroMotion() {
  return (
    <svg
      className="hm absolute inset-0 w-full h-full font-sans"
      viewBox="0 0 400 400"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="빈 캔버스에서 시작해 Define, Design, Build, Launch 순으로 브랜드 스토리가 완성되는 모션 그래픽"
    >
      <g className="hm-all">
        {/* 02 Design — guides */}
        <g fill="none" stroke="#999" strokeWidth="1">
          <path className="hm-guide" pathLength={1} d="M200 50V350" />
          <path className="hm-guide hm-guide-2" pathLength={1} d="M50 200H350" />
          <circle className="hm-guide hm-guide-2" pathLength={1} cx="200" cy="200" r="100" />
          <circle className="hm-guide hm-guide-3" pathLength={1} cx="200" cy="200" r="50" />
        </g>

        {/* 01 Define — the blank canvas */}
        <rect
          className="hm-frame"
          pathLength={1}
          x="50"
          y="50"
          width="300"
          height="300"
          fill="none"
          stroke="#000"
          strokeWidth="3"
        />
        <circle className="hm-pop hm-dot" cx="200" cy="200" r="3.5" fill="#000" />

        {/* 03 Build — blocks fill the canvas */}
        <circle className="hm-pop hm-pop-a" cx="140" cy="140" r="52" fill="#000" />
        <rect
          className="hm-pop hm-pop-b"
          x="205"
          y="205"
          width="95"
          height="95"
          fill="#EEEEEE"
          stroke="#000"
          strokeWidth="2"
        />
        <g transform="rotate(45 270 110)">
          <rect className="hm-pop hm-pop-c" x="250" y="90" width="40" height="40" fill="#000" />
        </g>
        <polygon
          className="hm-pop hm-pop-d"
          points="100,300 145,225 190,300"
          fill="none"
          stroke="#000"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <circle
          className="hm-pop hm-pop-e"
          cx="305"
          cy="165"
          r="9"
          fill="none"
          stroke="#000"
          strokeWidth="2"
        />

        {/* 04 Launch — signal rings + arrow */}
        <g fill="none" stroke="#000" strokeWidth="1.5">
          <circle className="hm-ring hm-ring-1" cx="200" cy="200" r="20" />
          <circle className="hm-ring hm-ring-2" cx="200" cy="200" r="20" />
          <circle className="hm-ring hm-ring-3" cx="200" cy="200" r="20" />
        </g>
        <path
          className="hm-arrow"
          pathLength={1}
          d="M312 108L368 36M338 36H368V66"
          fill="none"
          stroke="#000"
          strokeWidth="3"
          strokeLinecap="square"
        />

        {/* Step caption */}
        <g fill="#666" fontSize="11" letterSpacing="2.2" fontWeight="500">
          <text className="hm-label hm-label-1" x="50" y="383">
            01 — DEFINE
          </text>
          <text className="hm-label hm-label-2" x="50" y="383">
            02 — DESIGN
          </text>
          <text className="hm-label hm-label-3" x="50" y="383">
            03 — BUILD
          </text>
          <text className="hm-label hm-label-4" x="50" y="383">
            04 — LAUNCH
          </text>
        </g>

        {/* Progress ticks */}
        <g>
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect x={254 + i * 24} y="377" width="20" height="2" fill="#DDDDDD" />
              <rect className={`hm-tick hm-tick-${i + 1}`} x={254 + i * 24} y="377" width="20" height="2" fill="#000" />
            </g>
          ))}
        </g>
      </g>
    </svg>
  );
}
