// Hand-drawn doodle SVGs for the Neubrutalism / doodle homepage.
// All are decorative: aria-hidden, strokes use currentColor (ink) unless filled.

type SvgProps = React.SVGProps<SVGSVGElement>;

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 3,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export const Squiggle = (props: SvgProps) => (
  <svg viewBox="0 0 220 24" aria-hidden="true" {...props}>
    <path
      d="M3 15 C 20 3, 32 3, 44 13 S 70 23, 84 12 S 110 2, 124 13 S 150 23, 164 12 S 192 3, 217 10"
      {...stroke}
      strokeWidth={6}
    />
  </svg>
);

export const CurlyArrow = (props: SvgProps) => (
  <svg viewBox="0 0 120 90" aria-hidden="true" {...props}>
    <path
      d="M110 8 C 92 6, 70 14, 66 32 C 62 50, 86 52, 84 38 C 82 24, 56 30, 46 46 C 36 62, 26 72, 12 80"
      {...stroke}
    />
    <path d="M10 64 L12 81 L29 80" {...stroke} />
  </svg>
);

export const Rays = (props: SvgProps) => (
  <svg viewBox="0 0 200 200" aria-hidden="true" {...props}>
    {Array.from({ length: 14 }).map((_, i) => {
      const a = (i / 14) * Math.PI * 2;
      const r1 = 70 + (i % 2) * 6;
      const r2 = 88 + (i % 3) * 4;
      return (
        <line
          key={i}
          x1={(100 + Math.cos(a) * r1).toFixed(1)}
          y1={(100 + Math.sin(a) * r1).toFixed(1)}
          x2={(100 + Math.cos(a) * r2).toFixed(1)}
          y2={(100 + Math.sin(a) * r2).toFixed(1)}
          stroke="currentColor"
          strokeWidth={3}
          strokeLinecap="round"
        />
      );
    })}
  </svg>
);

export const SmallArrow = (props: SvgProps) => (
  <svg viewBox="0 0 60 30" aria-hidden="true" {...props}>
    <path d="M4 20 C 18 6, 34 26, 52 12" {...stroke} />
    <path d="M42 8 L53 11 L49 22" {...stroke} />
  </svg>
);

// A single hand-drawn wave. The area above the line is filled with the hero's
// yellow so it reads as the band's bottom edge.
const WAVE =
  "C 90 8, 170 10, 250 28 S 420 50, 520 30 S 700 6, 800 26 S 980 52, 1080 32 S 1260 8, 1340 22 S 1420 34, 1440 30";

export const WaveEdge = (props: SvgProps) => (
  <svg
    viewBox="0 0 1440 60"
    preserveAspectRatio="none"
    aria-hidden="true"
    {...props}
  >
    <path d={`M0 0 L0 30 ${WAVE} L1440 0 Z`} fill="#FFEB3B" />
    <path
      d={`M0 30 ${WAVE}`}
      fill="none"
      stroke="#000"
      strokeWidth={4}
      strokeLinecap="round"
      vectorEffect="non-scaling-stroke"
    />
  </svg>
);
