import type { ReactNode } from "react";

/**
 * Hero motion graphic: "빈 캔버스 → 론칭" (blank canvas → launch).
 *
 * Visualises the 4-step process from PROCESS_STEPS (Define / Design / Build / Launch)
 * as a single 10s loop. Pure SVG + CSS keyframes (see `.hm-*` in globals.css) —
 * no JS, no extra dependencies.
 *
 * Composition: a 3×3 modular grid inside the frame. The 8 outer cells hold the
 * four services from EXPERTISE_CARDS — each gets a main icon (corner, the same
 * paths as Expertise.tsx) and a supporting glyph (adjacent edge cell) taken from
 * its description. The centre cell is the origin of the Launch ripple.
 *
 *   TL advertising   T screen      TR interactive
 *   L  camera        · origin ·    R  cursor
 *   BL content       B pin         BR experience
 *
 * Hierarchy: main icons are black, "line + one small solid dot" each; supporting
 * glyphs are thinner and gray (`ink="#666"`) so they sit behind the main four.
 *
 * Pop order (hm-p0…p7): corners first (p0 TL, p1 TR, p2 BR, p3 BL),
 * then the glyphs (p4 T, p5 R, p6 B, p7 L).
 *
 * The base (un-animated) styles describe the finished composition, so with
 * `prefers-reduced-motion` the user simply sees the final "Launch" frame.
 */

type SlotProps = {
  /** Cell centre in the 400×400 viewBox */
  cx: number;
  cy: number;
  /** Scale applied to the 24×24 icon box */
  k: number;
  /** Icon-local centre to align to the cell centre */
  c?: [number, number];
  /** Stroke width in icon-local units (× k = rendered width) */
  sw: number;
  /** Animation class, e.g. "hm-p0" */
  anim: string;
  /** Ink colour; children use `currentColor` for stroke and solid fills */
  ink?: string;
  children: ReactNode;
};

/**
 * The outer <g> positions/scales (SVG transform attribute); the inner <g> carries the
 * pop animation, because a CSS `transform` would otherwise override the attribute.
 */
function Slot({ cx, cy, k, c = [12, 12], sw, anim, ink = "#000", children }: SlotProps) {
  return (
    <g transform={`translate(${cx} ${cy}) scale(${k}) translate(${-c[0]} ${-c[1]})`}>
      <g
        className={`hm-pop ${anim}`}
        color={ink}
        fill="none"
        stroke="currentColor"
        strokeWidth={sw}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {children}
      </g>
    </g>
  );
}

export default function HeroMotion() {
  return (
    <svg
      className="hm absolute inset-0 w-full h-full font-sans"
      viewBox="0 0 400 400"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="빈 캔버스에서 시작해 Define, Design, Build, Launch 순으로 광고, 디지털, 브랜드 경험, 콘텐츠 서비스가 채워지며 론칭되는 모션 그래픽"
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

        {/* 03 Build — main service icons in the corners (paths from Expertise.tsx) */}
        {/* TL · Advertising / Media: broadcast waves */}
        <Slot cx={100} cy={100} k={2.2} sw={0.75} anim="hm-p0">
          <circle cx="12" cy="12" r="1.8" fill="currentColor" />
          <path d="M7.8 7.8a6 6 0 0 0 0 8.4M16.2 7.8a6 6 0 0 1 0 8.4" />
          <path d="M4.9 4.9a10 10 0 0 0 0 14.2M19.1 4.9a10 10 0 0 1 0 14.2" />
        </Slot>
        {/* TR · Interactive Communication: target + crosshair */}
        <Slot cx={300} cy={100} k={2.2} sw={0.75} anim="hm-p1">
          <circle cx="12" cy="12" r="5" />
          <circle cx="12" cy="12" r="1.8" fill="currentColor" />
          <path d="M12 2v5M12 17v5M2 12h5M17 12h5" />
        </Slot>
        {/* BR · Brand Experience: concentric touchpoints */}
        <Slot cx={300} cy={300} k={2.2} sw={0.75} anim="hm-p2">
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="6" />
          <circle cx="12" cy="12" r="3" />
          <circle cx="12" cy="12" r="1.2" fill="currentColor" />
        </Slot>
        {/* BL · Creative Content: sparkle (outline + core, same weight as the other three) */}
        <Slot cx={100} cy={300} k={2.2} sw={0.75} anim="hm-p3">
          <path d="M12 3l2.2 6.3L21 12l-6.8 2.7L12 21l-2.2-6.3L3 12l6.8-2.7z" />
          <circle cx="12" cy="12" r="1.8" fill="currentColor" />
        </Slot>

        {/* 03 Build — supporting glyphs on the edges (from each service description) */}
        {/* T · screen (골프존 스크린 · OOH) */}
        <Slot cx={200} cy={100} k={1.6} c={[12, 13]} sw={0.8} ink="#666" anim="hm-p4">
          <rect x="3" y="5" width="18" height="12" rx="1.5" fill="currentColor" fillOpacity="0.08" />
          <path d="M9 21h6M12 17v4" />
        </Slot>
        {/* R · cursor (인터랙티브) */}
        <Slot cx={300} cy={200} k={1.6} sw={0.8} ink="#666" anim="hm-p5">
          <path d="M6 3l12 9-5.2 1.2L16 20l-2.6 1.2-3.2-6.6L6 18z" fill="currentColor" />
        </Slot>
        {/* B · pin (팝업스토어 · 공간마케팅) */}
        <Slot cx={200} cy={300} k={1.6} sw={0.8} ink="#666" anim="hm-p6">
          <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" fill="currentColor" fillOpacity="0.08" />
          <circle cx="12" cy="10" r="2" fill="currentColor" />
        </Slot>
        {/* L · video camera (영상 · 콘텐츠) */}
        <Slot cx={100} cy={200} k={1.6} c={[12, 12.5]} sw={0.8} ink="#666" anim="hm-p7">
          <rect x="2" y="7" width="14" height="11" rx="2.5" fill="currentColor" fillOpacity="0.08" />
          <path d="M16 11.2l6-3.7v9l-6-3.7z" />
        </Slot>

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
