"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

/*
 * The services hero artwork: the AD mascot floating inside a pair of tilted
 * light rings, matching the 3D render in the design. The mascot is the flat
 * PNG we already ship; everything around it — the rings, the comets riding
 * them, the bloom, the sparks and the shadow he casts — is drawn and animated
 * here, so the whole stage scales to any width and costs one image request.
 *
 * He is kept alive three ways at once. The hover runs each axis on its own
 * period (6s / 8s / 11s) so the loop never lands in the same place twice and
 * reads as drift rather than a metronome. The ground shadow shrinks as he
 * rises and spreads as he settles, which is what actually sells the height.
 * And the pointer tilts the scene: the figure shifts further than the rings
 * behind him, so moving the cursor parts the layers instead of sliding a flat
 * picture around.
 */

// Artwork units. Every position below is measured against this box, which is
// what lets the SVG layers and the mascot stay locked together at any size.
const W = 620;
const H = 520;
const CX = W / 2;

// Saturn-style rings around the mascot's legs. Each is drawn twice: the back
// half behind the figure and the front half over it, which is what sells the
// orbit as something the mascot is standing inside rather than in front of.
const RINGS = [
  { cy: 396, rx: 254, ry: 72, tilt: -17, dur: 12, colour: "#f472b6" },
  { cy: 418, rx: 210, ry: 52, tilt: 11, dur: 8.5, colour: "#22d3ee" },
  { cy: 430, rx: 166, ry: 33, tilt: -5, dur: 6, colour: "#c084fc" },
];

// Where the mascot sits inside the frame — feet just above the rings' centre
// line so the lower ring cuts across the ankles the way the render does.
const MASCOT = { left: "16%", top: "12.5%", width: "68%", height: "74%" };

// The shadow he casts, directly under his feet.
const SHADOW = { cx: CX, cy: 468, rx: 118, ry: 17 };

// The shadow runs against the hover — he rises, it tightens; he settles, it
// spreads — so it has to share the rise's clock. Keep in step with the
// `mascot-bob` keyframes in globals.css.
const BOB_SECONDS = 6;

/** Ramanujan's approximation — close enough to size the travelling streaks. */
const perimeter = (rx: number, ry: number) =>
  Math.PI * (3 * (rx + ry) - Math.sqrt((3 * rx + ry) * (rx + 3 * ry)));

/* Sweep flag 1 runs clockwise on screen, so left→right passes over the top
   (the far side) and right→left passes under (the near side). */
const backArc = (cy: number, rx: number, ry: number) =>
  `M ${CX - rx} ${cy} A ${rx} ${ry} 0 0 1 ${CX + rx} ${cy}`;
const frontArc = (cy: number, rx: number, ry: number) =>
  `M ${CX + rx} ${cy} A ${rx} ${ry} 0 0 1 ${CX - rx} ${cy}`;

// Drifting motes. Kept off the centre column so they read as depth around the
// mascot rather than dirt on it.
const SPARKS = [
  { x: 78, y: 132, r: 3.4, dur: 3.6 },
  { x: 148, y: 74, r: 2.2, dur: 4.4 },
  { x: 512, y: 108, r: 3, dur: 3.1 },
  { x: 566, y: 208, r: 2.4, dur: 5 },
  { x: 46, y: 286, r: 2.6, dur: 4.1 },
  { x: 588, y: 330, r: 3.2, dur: 3.4 },
  { x: 108, y: 424, r: 2.2, dur: 4.8 },
  { x: 524, y: 442, r: 2.8, dur: 3.9 },
  { x: 300, y: 42, r: 2.4, dur: 4.6 },
  { x: 218, y: 486, r: 2, dur: 3.3 },
];

export function MascotOrbit({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  const stage = useRef<HTMLDivElement>(null);

  // Pointer position within the stage, -0.5 to 0.5 on each axis. Springs so
  // the scene eases after the cursor rather than snapping to it.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const spring = { stiffness: 55, damping: 18, mass: 0.7 };
  const sx = useSpring(px, spring);
  const sy = useSpring(py, spring);

  // The figure travels further than the rings behind him: same direction,
  // different rate, which is what reads as depth.
  const figureX = useTransform(sx, [-0.5, 0.5], [-26, 26]);
  const figureY = useTransform(sy, [-0.5, 0.5], [-18, 18]);
  const fieldX = useTransform(sx, [-0.5, 0.5], [-10, 10]);
  const fieldY = useTransform(sy, [-0.5, 0.5], [-7, 7]);

  function track(e: React.PointerEvent<HTMLDivElement>) {
    if (reduce) return;
    const r = stage.current?.getBoundingClientRect();
    if (!r) return;
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  }

  function recentre() {
    px.set(0);
    py.set(0);
  }

  return (
    <div className={`relative mx-auto w-full max-w-[32rem] ${className}`}>
      <div
        ref={stage}
        onPointerMove={track}
        onPointerLeave={recentre}
        className="relative w-full"
        style={{ aspectRatio: `${W} / ${H}` }}
      >
        {/* Bloom behind the figure — the glow the render is lit by. */}
        <motion.div
          aria-hidden
          style={{ x: fieldX, y: fieldY }}
          className="pointer-events-none absolute inset-0"
        >
        <div
          aria-hidden
          className="animate-mascot-bloom pointer-events-none absolute left-1/2 top-[44%] h-[80%] w-[84%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[70px]"
          style={{
            background:
              "radial-gradient(circle, rgba(167,139,250,0.85), rgba(217,70,239,0.4) 48%, transparent 74%)",
          }}
        />

        {/* ---- Behind the mascot: the far half of each ring ---- */}
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="pointer-events-none absolute inset-0 size-full"
          style={{ mixBlendMode: "screen" }}
          aria-hidden
          focusable="false"
        >
          <defs>
            <filter id="mo-soft" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="6" />
            </filter>
            <filter id="mo-glow" x="-120%" y="-120%" width="340%" height="340%">
              <feGaussianBlur stdDeviation="9" />
            </filter>
          </defs>

          {RINGS.map((r) => (
            <g key={`b${r.cy}`} transform={`rotate(${r.tilt} ${CX} ${r.cy})`}>
              <path
                d={backArc(r.cy, r.rx, r.ry)}
                fill="none"
                stroke={r.colour}
                strokeWidth={2.5}
                strokeOpacity={0.3}
              />
              {!reduce && <Streak d={backArc(r.cy, r.rx, r.ry)} len={perimeter(r.rx, r.ry) / 2} dur={r.dur} colour={r.colour} />}
            </g>
          ))}

          {SPARKS.slice(0, 5).map((s) => (
            <Spark key={`bs${s.x}`} {...s} reduce={reduce} />
          ))}

          {/* The shadow he casts. It tightens as he rises and spreads as he
              settles — run against the hover, on the same clock. */}
          <ellipse
            cx={SHADOW.cx}
            cy={SHADOW.cy}
            rx={SHADOW.rx}
            ry={SHADOW.ry}
            fill="#7c3aed"
            opacity={0.5}
            filter="url(#mo-glow)"
          >
            {!reduce && (
              <>
                <animate
                  attributeName="rx"
                  values={`${SHADOW.rx};${SHADOW.rx * 0.82};${SHADOW.rx};${SHADOW.rx * 1.08};${SHADOW.rx}`}
                  dur={`${BOB_SECONDS}s`}
                  repeatCount="indefinite"
                  calcMode="spline"
                  keyTimes="0;0.25;0.5;0.75;1"
                  keySplines="0.4 0 0.6 1;0.4 0 0.6 1;0.4 0 0.6 1;0.4 0 0.6 1"
                />
                <animate
                  attributeName="opacity"
                  values="0.5;0.28;0.5;0.6;0.5"
                  dur={`${BOB_SECONDS}s`}
                  repeatCount="indefinite"
                  calcMode="spline"
                  keyTimes="0;0.25;0.5;0.75;1"
                  keySplines="0.4 0 0.6 1;0.4 0 0.6 1;0.4 0 0.6 1;0.4 0 0.6 1"
                />
              </>
            )}
          </ellipse>
        </svg>
        </motion.div>

        {/* ---- The mascot, hovering ---- */}
        <motion.div className="absolute" style={{ ...MASCOT, x: figureX, y: figureY }}>
          {/*
            Three nested elements, one transform each. The pointer owns the
            outer (framer), the rise owns the middle and the tilt owns the
            inner (both CSS, see globals.css) — they compose instead of
            fighting over a single `transform`, and the two CSS periods run
            independently so the hover never repeats the same pose.
          */}
          <div className="animate-mascot-bob size-full">
            <div className="animate-mascot-tilt relative size-full">
              <Image
                src="/images/mascot.png"
                alt="The Appoint Digital mascot"
                fill
                priority
                sizes="(min-width: 1024px) 28rem, 65vw"
                className="object-contain drop-shadow-[0_18px_45px_rgba(124,58,237,0.55)]"
              />
            </div>
          </div>
        </motion.div>

        {/* ---- In front of the mascot: the near half of each ring ---- */}
        <motion.div aria-hidden style={{ x: fieldX, y: fieldY }} className="pointer-events-none absolute inset-0">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="pointer-events-none absolute inset-0 size-full"
          style={{ mixBlendMode: "screen" }}
          aria-hidden
          focusable="false"
        >
          {RINGS.map((r) => {
            const d = frontArc(r.cy, r.rx, r.ry);
            return (
              <g key={`f${r.cy}`} transform={`rotate(${r.tilt} ${CX} ${r.cy})`}>
                <path d={d} fill="none" stroke={r.colour} strokeWidth={3} strokeOpacity={0.55}>
                  {!reduce && (
                    <animate
                      attributeName="stroke-opacity"
                      values="0.35;0.75;0.35"
                      dur={`${r.dur * 0.6}s`}
                      repeatCount="indefinite"
                    />
                  )}
                </path>
                {!reduce && <Streak d={d} len={perimeter(r.rx, r.ry) / 2} dur={r.dur} colour="#ffffff" bright />}
                {!reduce && (
                  <circle r={5} fill="#ffffff" filter="url(#mo-glow)">
                    <animateMotion dur={`${r.dur}s`} repeatCount="indefinite" path={d} />
                  </circle>
                )}
              </g>
            );
          })}

          {SPARKS.slice(5).map((s) => (
            <Spark key={`fs${s.x}`} {...s} reduce={reduce} />
          ))}
        </svg>
        </motion.div>
      </div>
    </div>
  );
}

/** A short bright dash chasing itself along an arc. */
function Streak({
  d,
  len,
  dur,
  colour,
  bright = false,
}: {
  d: string;
  len: number;
  dur: number;
  colour: string;
  bright?: boolean;
}) {
  return (
    <path
      d={d}
      fill="none"
      stroke={colour}
      strokeWidth={bright ? 4 : 6}
      strokeLinecap="round"
      strokeOpacity={bright ? 0.95 : 0.5}
      strokeDasharray={`${len * 0.18} ${len}`}
      filter="url(#mo-soft)"
    >
      <animate
        attributeName="stroke-dashoffset"
        values={`${len * 1.18};0`}
        dur={`${dur}s`}
        repeatCount="indefinite"
      />
    </path>
  );
}

/** One twinkling mote. */
function Spark({
  x,
  y,
  r,
  dur,
  reduce,
}: {
  x: number;
  y: number;
  r: number;
  dur: number;
  reduce: boolean | null;
}) {
  return (
    <circle cx={x} cy={y} r={r} fill="#e9d5ff" opacity={0.7}>
      {!reduce && (
        <>
          <animate attributeName="opacity" values="0.15;0.9;0.15" dur={`${dur}s`} repeatCount="indefinite" />
          <animate attributeName="r" values={`${r * 0.5};${r};${r * 0.5}`} dur={`${dur}s`} repeatCount="indefinite" />
        </>
      )}
    </circle>
  );
}
