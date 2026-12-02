/**
 * Hero motion graphic: "빈 캔버스 → 론칭" (blank canvas → launch).
 *
 * Visualises the 4-step process from PROCESS_STEPS (Define / Design / Build / Launch)
 * as a single 10s loop. Pure SVG + CSS keyframes (see `.hm-*` in globals.css) —
 * no JS, no extra dependencies.
 *
 * Composition: a 3×3 modular grid inside the frame. Eight small shapes fill the
 * outer cells; the centre cell is the origin of the Launch ripple.
 * Fills use black at low opacity so they tint whatever ivory background sits behind.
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
        {/* 02 Design — 3×3 grid guides */}
        <g fill="none" stroke="#999" strokeWidth="1">
          <path className="hm-guide hm-g1" pathLength={1} d="M150 50V350" />
          <path className="hm-guide hm-g2" pathLength={1} d="M250 50V350" />
          <path className="hm-guide hm-g3" pathLength={1} d="M50 150H350" />
          <path className="hm-guide hm-g4" pathLength={1} d="M50 250H350" />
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
          strokeWidth="2.5"
        />

        {/* 03 Build — one small shape per cell (cell centres: 100 / 200 / 300) */}
        <g stroke="#000" strokeWidth="1.75" strokeLinejoin="round">
          {/* top-left: solid circle */}
          <circle className="hm-pop hm-p0" cx="100" cy="100" r="26" fill="#000" />
          {/* top-right: outlined diamond */}
          <g transform="rotate(45 300 100)">
            <rect className="hm-pop hm-p1" x="283" y="83" width="34" height="34" fill="none" />
          </g>
          {/* bottom-right: solid square */}
          <rect className="hm-pop hm-p2" x="283" y="283" width="34" height="34" fill="#000" />
          {/* bottom-left: ring with core */}
          <g className="hm-pop hm-p3">
            <circle cx="100" cy="300" r="26" fill="none" />
            <circle cx="100" cy="300" r="7" fill="#000" stroke="none" />
          </g>
          {/* top: half disc */}
          <path className="hm-pop hm-p4" d="M174 113A26 26 0 0 1 226 113Z" fill="#000" />
          {/* right: three text-like bars */}
          <g className="hm-pop hm-p5" stroke="none" fill="#000">
            <rect x="274" y="186" width="52" height="5" rx="2.5" />
            <rect x="274" y="198" width="34" height="5" rx="2.5" />
            <rect x="274" y="210" width="44" height="5" rx="2.5" />
          </g>
          {/* bottom: tinted pill */}
          <rect
            className="hm-pop hm-p6"
            x="172"
            y="288"
            width="56"
            height="24"
            rx="12"
            fill="#000"
            fillOpacity="0.07"
          />
          {/* left: outlined triangle */}
          <path className="hm-pop hm-p7" d="M74 222L126 222L100 177Z" fill="none" />
        </g>

        {/* 04 Launch — the centre point ignites, ripples travel past the frame */}
        <g fill="none" stroke="#000" strokeWidth="1.5">
          <circle className="hm-ring hm-ring-1" cx="200" cy="200" r="10" />
          <circle className="hm-ring hm-ring-2" cx="200" cy="200" r="10" />
          <circle className="hm-ring hm-ring-3" cx="200" cy="200" r="10" />
        </g>
        <circle className="hm-pop hm-dot" cx="200" cy="200" r="4" fill="#000" />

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
              <rect x={254 + i * 24} y="377" width="20" height="2" fill="#000" fillOpacity="0.12" />
              <rect className={`hm-tick hm-tick-${i + 1}`} x={254 + i * 24} y="377" width="20" height="2" fill="#000" />
            </g>
          ))}
        </g>
      </g>
    </svg>
  );
}
