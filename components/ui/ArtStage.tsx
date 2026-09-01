"use client";

import Image from "next/image";
import { useReducedMotion } from "framer-motion";

/*
 * A supplied 3D render, dressed with a light layer that moves.
 *
 * The renders are flat PNGs with no alpha, so two things have to happen for
 * them to sit on the page rather than on top of it. They blend with `screen`,
 * which makes their near-black contribute nothing and lets the section's own
 * glow show through. And their edges are masked, because the artwork's
 * background is never quite black — without it the rectangle reads as a
 * lighter box. `edge` fades all four sides, which suits a render sitting on
 * the page's ink; `radial` dissolves the whole background entirely, which is
 * what a lighter card underneath needs. These renders carry a blue cast right
 * to their corners, so the edge fade is wider than it would need to be for a
 * render that ends in true black.
 *
 * Everything animated on top is measured in the render's own pixel grid, so
 * the streaks stay locked to the rings the artwork already draws at any size.
 */

type Ring = { cx: number; cy: number; rx: number; ry: number; tilt?: number; dur: number };
type Glow = { cx: number; cy: number; r: number; colour: string; dur: number };
type Spark = { x: number; y: number; r: number; dur: number };

const MASKS = {
  edge: {
    WebkitMaskImage:
      "linear-gradient(to right, transparent, #000 9%, #000 91%, transparent), linear-gradient(to bottom, transparent, #000 8%, #000 92%, transparent)",
    maskImage:
      "linear-gradient(to right, transparent, #000 9%, #000 91%, transparent), linear-gradient(to bottom, transparent, #000 8%, #000 92%, transparent)",
    WebkitMaskComposite: "source-in",
    maskComposite: "intersect",
  },
  radial: {
    WebkitMaskImage:
      "radial-gradient(ellipse 60% 58% at 50% 50%, #000 52%, rgba(0,0,0,0.6) 80%, transparent 100%)",
    maskImage:
      "radial-gradient(ellipse 60% 58% at 50% 50%, #000 52%, rgba(0,0,0,0.6) 80%, transparent 100%)",
  },
  none: {},
} as const;

/** Ramanujan's approximation — close enough to size the travelling streaks. */
const perimeter = (rx: number, ry: number) =>
  Math.PI * (3 * (rx + ry) - Math.sqrt((3 * rx + ry) * (rx + 3 * ry)));

export function ArtStage({
  src,
  alt,
  w,
  h,
  rings = [],
  glows = [],
  sparks = [],
  mask = "edge",
  floatSeconds = 12,
  priority = false,
  sizes = "(min-width: 1024px) 34rem, 92vw",
  className = "",
  id,
}: {
  src: string;
  alt: string;
  w: number;
  h: number;
  rings?: Ring[];
  glows?: Glow[];
  sparks?: Spark[];
  mask?: keyof typeof MASKS;
  floatSeconds?: number;
  priority?: boolean;
  sizes?: string;
  className?: string;
  /** Unique per instance: SVG filter ids are global. */
  id: string;
}) {
  const reduce = useReducedMotion();

  return (
    <div className={`relative w-full ${className}`}>
      <div
        className="animate-art-float relative w-full"
        style={{ aspectRatio: `${w} / ${h}`, animationDuration: `${floatSeconds}s`, ...MASKS[mask] }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-contain"
          style={{ mixBlendMode: "screen" }}
        />

        <svg
          viewBox={`0 0 ${w} ${h}`}
          className="pointer-events-none absolute inset-0 size-full"
          style={{ mixBlendMode: "screen" }}
          aria-hidden
          focusable="false"
        >
          <defs>
            <filter id={`${id}-soft`} x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="9" />
            </filter>
            <filter id={`${id}-wide`} x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="30" />
            </filter>
          </defs>

          {/* Light travelling the rings the render already draws */}
          {!reduce &&
            rings.map((r, i) => {
              const len = perimeter(r.rx, r.ry);
              return (
                <g key={i} transform={`rotate(${r.tilt ?? 0} ${r.cx} ${r.cy})`}>
                  <ellipse
                    cx={r.cx}
                    cy={r.cy}
                    rx={r.rx}
                    ry={r.ry}
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth={5}
                    strokeLinecap="round"
                    strokeOpacity={0.85}
                    strokeDasharray={`${len * 0.08} ${len}`}
                    filter={`url(#${id}-soft)`}
                  >
                    <animate
                      attributeName="stroke-dashoffset"
                      values={`${len};0`}
                      dur={`${r.dur}s`}
                      repeatCount="indefinite"
                    />
                  </ellipse>
                </g>
              );
            })}

          {/* The floating badges breathing in their own colours */}
          {glows.map((g, i) => (
            <circle
              key={i}
              cx={g.cx}
              cy={g.cy}
              r={g.r}
              fill={g.colour}
              opacity={0.15}
              filter={`url(#${id}-wide)`}
            >
              {!reduce && (
                <animate
                  attributeName="opacity"
                  values="0.05;0.3;0.05"
                  dur={`${g.dur}s`}
                  repeatCount="indefinite"
                />
              )}
            </circle>
          ))}

          {sparks.map((s, i) => (
            <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#e9d5ff" opacity={0.6}>
              {!reduce && (
                <>
                  <animate
                    attributeName="opacity"
                    values="0.1;0.85;0.1"
                    dur={`${s.dur}s`}
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="r"
                    values={`${s.r * 0.5};${s.r};${s.r * 0.5}`}
                    dur={`${s.dur}s`}
                    repeatCount="indefinite"
                  />
                </>
              )}
            </circle>
          ))}
        </svg>
      </div>
    </div>
  );
}
