"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

/*
 * The globe from the design — the supplied render (image/services page
 * glob.png), filling a rounded panel exactly as the artwork has it.
 *
 * The render is static, so the motion is painted over it: the sphere breathes,
 * and a light runs the orbit ring the render already draws. The overlay lives
 * inside the same scaling wrapper as the image, so the streak can never drift
 * off the ring it is riding.
 */
const W = 1402;
const H = 1122;

// The orbit ring, measured off the render.
const ORBIT = { cx: 702, cy: 550, rx: 647, ry: 172, tilt: -23 };

export function GlobeArt({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();

  return (
    <div
      className={`relative w-full overflow-hidden rounded-[14px] ${className}`}
      style={{ aspectRatio: `${W} / ${H}` }}
    >
      <motion.div
        className="absolute inset-0"
        animate={reduce ? undefined : { scale: [1, 1.035, 1] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      >
        <Image
          src="/images/globe.png"
          alt="A glowing globe"
          fill
          sizes="(min-width: 1024px) 26rem, 60vw"
          className="object-cover"
        />

        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="pointer-events-none absolute inset-0 size-full"
          style={{ mixBlendMode: "screen" }}
          aria-hidden
          focusable="false"
        >
          <defs>
            <filter id="gl-soft" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="7" />
            </filter>
          </defs>

          {!reduce && (
            <g transform={`rotate(${ORBIT.tilt} ${ORBIT.cx} ${ORBIT.cy})`}>
              <ellipse
                cx={ORBIT.cx}
                cy={ORBIT.cy}
                rx={ORBIT.rx}
                ry={ORBIT.ry}
                fill="none"
                stroke="#ffffff"
                strokeWidth={6}
                strokeLinecap="round"
                strokeOpacity={0.9}
                strokeDasharray="180 2400"
                filter="url(#gl-soft)"
              >
                <animate
                  attributeName="stroke-dashoffset"
                  values="2580;0"
                  dur="10s"
                  repeatCount="indefinite"
                />
              </ellipse>
            </g>
          )}

          {/* A few of the render's own stars, brought to life. */}
          {[
            { x: 190, y: 180, r: 5, dur: 3.4 },
            { x: 1210, y: 240, r: 4, dur: 4.2 },
            { x: 150, y: 860, r: 4.5, dur: 3.8 },
            { x: 1250, y: 900, r: 5, dur: 4.6 },
            { x: 700, y: 90, r: 4, dur: 3.1 },
          ].map((s) => (
            <circle key={`${s.x}-${s.y}`} cx={s.x} cy={s.y} r={s.r} fill="#dbeafe" opacity={0.6}>
              {!reduce && (
                <animate
                  attributeName="opacity"
                  values="0.1;0.9;0.1"
                  dur={`${s.dur}s`}
                  repeatCount="indefinite"
                />
              )}
            </circle>
          ))}
        </svg>
      </motion.div>
    </div>
  );
}
