"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { QuoteForm } from "./QuoteForm";
import { hero } from "@/lib/site";

// The source render (image/hero section img.png) is 1402x1122 — exactly 5:4,
// so it fills the stage with no letterboxing and an SVG sharing that viewBox
// lines up with it exactly. The geometry below was measured off the render
// itself: the glowing ring, the logo's optical centre, and the burst of light
// on the podium.
const ART_W = 1402;
const ART_H = 1122;
const RING = { cx: 707, cy: 462, r: 309 };
const LOGO = { cx: 704, cy: 508 };
const BURST = { cx: 711, cy: 756 };

// The AD glyphs live in their own layer (hero-logo.png) so they can move
// independently of the ring they sit inside; hero-base.png is the same render
// with those glyphs taken out. Together they recompose the original exactly.
// This box is where the logo layer sits within the artwork frame.
const LOGO_BOX = {
  left: `${(428 / ART_W) * 100}%`,
  top: `${(186 / ART_H) * 100}%`,
  width: `${(550 / ART_W) * 100}%`,
  height: `${(474 / ART_H) * 100}%`,
};

// Circumference, so the travelling arcs can be sized as a fraction of the ring.
const RING_LEN = 2 * Math.PI * RING.r;
// Where the comet's head sits: the far end of the bright dash, which starts at
// 3 o'clock and runs clockwise.
const HEAD_ANGLE = 0.05 * 2 * Math.PI;
const HEAD_X = RING.cx + RING.r * Math.cos(HEAD_ANGLE);
const HEAD_Y = RING.cy + RING.r * Math.sin(HEAD_ANGLE);

// Positions for the pills orbiting the 3D artwork. Left and right are mirrored
// pairs at matching heights so the two sides always read as level; `i >> 1`
// gives the pair, which also drives the float phase so a pair can't drift out
// of alignment mid-animation.
const orbitPos = [
  { at: "left-0 top-[8%]" },
  { at: "right-0 top-[8%]" },
  { at: "-left-5 top-[52%]" },
  { at: "-right-5 top-[52%]" },
  // Centred under the artwork. The pull-back is a motion value rather than a
  // `-translate-x-1/2` class because framer-motion owns this element's
  // transform for the entrance, and a class would just be overwritten.
  { at: "left-1/2 top-[82%]", centre: true },
];

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-ink-950 pt-[72px] text-white">
      {/* Ambient glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[560px] w-[900px] -translate-x-1/2 rounded-full opacity-40 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(124,58,237,0.55), rgba(33,150,243,0.25) 45%, transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-40 size-[420px] rounded-full bg-brand-purple/20 blur-[130px]"
      />

      <Container className="relative">
        <div className="grid items-center gap-10 py-14 lg:grid-cols-[0.95fr_1.15fr_0.8fr] lg:gap-6 lg:py-20">
          {/* ---- Copy column ---- */}
          <motion.div
            className="order-2 min-w-0 lg:order-1"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/6 px-4 py-1.5 text-[11.5px] font-medium text-white/80 backdrop-blur">
              <Sparkles className="size-3.5 text-brand-magenta" />
              {hero.badge}
            </span>

            <h1 className="mt-6 text-[34px] leading-[1.1] font-extrabold tracking-[-0.03em] sm:text-[44px]">
              {hero.titleLines.map((line, i) => (
                <span
                  key={line}
                  className={`block ${i === hero.gradientLine ? "text-gradient" : ""}`}
                >
                  {line}
                </span>
              ))}
            </h1>

            <p className="mt-5 max-w-md text-[14.5px] leading-relaxed text-white/55">
              {hero.body}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={hero.primaryCta.href} size="lg" arrow>
                {hero.primaryCta.label}
              </Button>
              <Button href={hero.secondaryCta.href} size="lg" variant="outline-dark">
                {hero.secondaryCta.label}
              </Button>
            </div>

            {/* Stat strip — icons are the supplied brand SVGs */}
            <dl className="mt-10 grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-4">
              {hero.stats.map((s) => (
                <div key={s.label} className="flex items-center gap-2.5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={s.icon}
                    alt=""
                    aria-hidden
                    width={34}
                    height={34}
                    className="size-8 shrink-0"
                  />
                  <div className="min-w-0">
                    <dt className="text-[17px] font-extrabold leading-none text-white">
                      {s.value}
                    </dt>
                    <dd className="mt-1 text-[10.5px] leading-tight text-white/45">
                      {s.label}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </motion.div>

          {/* ---- 3D artwork + orbiting pills ---- */}
          <div className="relative order-1 mx-auto w-full min-w-0 max-w-sm sm:max-w-md lg:order-2 lg:max-w-lg xl:max-w-2xl 2xl:max-w-3xl">
            {/*
              Both layers carry real alpha — the render is glow-on-black, so
              the black is absence of light, not background — which lets the
              section's ambient glow show through instead of being blocked by an
              opaque square. `-mx-*` lets the art overhang the grid column so it
              reads larger without squeezing the neighbouring columns.
            */}
            <motion.div
              className="relative aspect-[5/4] w-full lg:-mx-6 lg:w-[calc(100%+3rem)] xl:-mx-10 xl:w-[calc(100%+5rem)]"
              animate={reduceMotion ? undefined : { y: [0, -4, 0, 4, 0] }}
              transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
            >
              <Image
                src="/images/hero-base.png"
                alt="Appoint Digital 3D logo on a glowing podium"
                fill
                priority
                sizes="(min-width: 1536px) 48rem, (min-width: 1280px) 42rem, (min-width: 1024px) 34rem, 90vw"
                className="object-contain"
              />

              {/*
                Light painted over the flat render. `screen` blending means the
                black areas of this layer contribute nothing, so only the added
                glow shows and the artwork underneath stays untouched. The
                loops are SMIL rather than framer-motion: rotating about a point
                in the artwork's own units is exact here, with no
                transform-origin guesswork.
              */}
              <svg
                viewBox={`0 0 ${ART_W} ${ART_H}`}
                className="pointer-events-none absolute inset-0 size-full"
                style={{ mixBlendMode: "screen" }}
                aria-hidden
                focusable="false"
              >
                <defs>
                  <radialGradient id="heroCore">
                    <stop offset="0%" stopColor="#ddd6fe" stopOpacity="0.5" />
                    <stop offset="55%" stopColor="#7c3aed" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#7c3aed" stopOpacity="0" />
                  </radialGradient>
                  <radialGradient id="heroBurst">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.7" />
                    <stop offset="45%" stopColor="#d946ef" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#d946ef" stopOpacity="0" />
                  </radialGradient>
                  <filter id="heroSoft" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="9" />
                  </filter>
                  {/*
                    In the render the ring passes *behind* the podium, so the
                    added light has to stop before it gets there — otherwise the
                    overlay draws an arc across the podium's top face that the
                    artwork itself never had.
                  */}
                  <linearGradient
                    id="heroRingFade"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2={ART_H}
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0" stopColor="#fff" />
                    <stop offset={640 / ART_H} stopColor="#fff" />
                    <stop offset={752 / ART_H} stopColor="#000" />
                  </linearGradient>
                  <mask id="heroRingMask" maskUnits="userSpaceOnUse" x="0" y="0" width={ART_W} height={ART_H}>
                    <rect x="0" y="0" width={ART_W} height={ART_H} fill="url(#heroRingFade)" />
                  </mask>
                </defs>

                {/* The logo breathing inside the ring */}
                <circle cx={LOGO.cx} cy={LOGO.cy} r={196} fill="url(#heroCore)">
                  {!reduceMotion && (
                    <>
                      <animate
                        attributeName="r"
                        values="186;208;186"
                        dur="6s"
                        repeatCount="indefinite"
                      />
                      <animate
                        attributeName="opacity"
                        values="0.55;1;0.55"
                        dur="6s"
                        repeatCount="indefinite"
                      />
                    </>
                  )}
                </circle>

                {/* The ring itself, pulsing */}
                <circle
                  cx={RING.cx}
                  cy={RING.cy}
                  r={RING.r}
                  fill="none"
                  stroke="#a78bfa"
                  strokeWidth={3}
                  opacity={0.3}
                  mask="url(#heroRingMask)"
                >
                  {!reduceMotion && (
                    <animate
                      attributeName="opacity"
                      values="0.16;0.46;0.16"
                      dur="5s"
                      repeatCount="indefinite"
                    />
                  )}
                </circle>

                {/* A comet of light running clockwise around the ring */}
                <g filter="url(#heroSoft)" mask="url(#heroRingMask)">
                  {!reduceMotion && (
                    <animateTransform
                      attributeName="transform"
                      type="rotate"
                      from={`0 ${RING.cx} ${RING.cy}`}
                      to={`360 ${RING.cx} ${RING.cy}`}
                      dur="7s"
                      repeatCount="indefinite"
                    />
                  )}
                  {/* tail */}
                  <circle
                    cx={RING.cx}
                    cy={RING.cy}
                    r={RING.r}
                    fill="none"
                    stroke="#818cf8"
                    strokeOpacity={0.45}
                    strokeWidth={7}
                    strokeLinecap="round"
                    strokeDasharray={`${RING_LEN * 0.13} ${RING_LEN}`}
                  />
                  {/* bright core of the streak */}
                  <circle
                    cx={RING.cx}
                    cy={RING.cy}
                    r={RING.r}
                    fill="none"
                    stroke="#ffffff"
                    strokeOpacity={0.9}
                    strokeWidth={5}
                    strokeLinecap="round"
                    strokeDasharray={`${RING_LEN * 0.05} ${RING_LEN}`}
                  />
                  {/* head */}
                  <circle cx={HEAD_X} cy={HEAD_Y} r={9} fill="#ffffff" />
                </g>

                {/* Light on the podium, breathing with the logo */}
                <ellipse
                  cx={BURST.cx}
                  cy={BURST.cy}
                  rx={150}
                  ry={40}
                  fill="url(#heroBurst)"
                  opacity={0.6}
                >
                  {!reduceMotion && (
                    <>
                      <animate
                        attributeName="rx"
                        values="128;174;128"
                        dur="4.5s"
                        repeatCount="indefinite"
                      />
                      <animate
                        attributeName="opacity"
                        values="0.4;0.85;0.4"
                        dur="4.5s"
                        repeatCount="indefinite"
                      />
                    </>
                  )}
                </ellipse>
              </svg>

              {/*
                The AD itself. It hovers and breathes inside the ring rather
                than with it — the ring's own drift is much slower, so the logo
                reads as floating within the circle.
              */}
              <motion.div
                className="absolute"
                style={LOGO_BOX}
                animate={
                  reduceMotion
                    ? undefined
                    : { y: [0, -10, 0, 10, 0], scale: [1, 1.035, 1, 0.985, 1] }
                }
                transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
              >
                <Image
                  src="/images/hero-logo.png"
                  alt=""
                  aria-hidden
                  fill
                  priority
                  sizes="(min-width: 1536px) 19rem, (min-width: 1280px) 17rem, (min-width: 1024px) 14rem, 36vw"
                  className="object-contain"
                />
              </motion.div>
            </motion.div>

            {/*
              On lg+ the pills ring the artwork at the measured positions above.
            */}
            {hero.orbits.map((o, i) => {
              // A mirrored pair shares its entrance delay and float phase, so
              // the left and right pills stay level with each other instead of
              // drifting in opposite directions.
              const pair = i >> 1;
              return (
                <motion.div
                  key={o.label}
                  className={`absolute hidden lg:block ${orbitPos[i].at}`}
                  initial={{ opacity: 0, scale: 0.85, x: orbitPos[i].centre ? "-50%" : 0 }}
                  animate={{ opacity: 1, scale: 1, x: orbitPos[i].centre ? "-50%" : 0 }}
                  transition={{ delay: 0.5 + pair * 0.14, duration: 0.5 }}
                >
                  <OrbitPill orbit={o} pair={pair} reduceMotion={reduceMotion} />
                </motion.div>
              );
            })}

            {/*
              Below lg the stage is only a few hundred pixels across, so those
              same positions would drop the side pills straight onto the ring.
              They wrap into a row beneath the art instead — same pills, same
              float, laid out somewhere they can actually be read.
            */}
            <div className="no-scrollbar mt-5 flex gap-2 overflow-x-auto px-5 sm:flex-wrap sm:justify-center sm:px-0 lg:hidden">
              {hero.orbits.map((o, i) => (
                <motion.div
                  key={o.label}
                  className="shrink-0"
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + (i >> 1) * 0.14, duration: 0.5 }}
                >
                  <OrbitPill orbit={o} pair={i >> 1} reduceMotion={reduceMotion} />
                </motion.div>
              ))}
            </div>
          </div>

          {/* ---- Quote form ---- */}
          <motion.div
            className="order-3 min-w-0"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <QuoteForm />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

// One orbiting pill. Shared by both layouts so the desktop ring and the mobile
// row can never drift apart in styling; only the positioning around it differs.
function OrbitPill({
  orbit,
  pair,
  reduceMotion,
}: {
  orbit: (typeof hero.orbits)[number];
  pair: number;
  reduceMotion: boolean | null;
}) {
  return (
    <motion.div
      animate={reduceMotion ? undefined : { y: [0, pair % 2 ? 9 : -9, 0] }}
      transition={{ duration: 4.4 + pair * 0.6, repeat: Infinity, ease: "easeInOut" }}
      className="flex items-center gap-2 rounded-2xl border border-white/15 bg-ink-800/80 px-3 py-2 shadow-[0_8px_28px_-10px_rgba(0,0,0,0.9)] backdrop-blur-md"
    >
      <span className="grid size-7 place-items-center rounded-lg bg-brand-violet/30 text-brand-magenta">
        <Icon name={orbit.icon} className="size-3.5" />
      </span>
      <span className="whitespace-nowrap text-[11px] font-medium text-white/90">
        {orbit.label}
      </span>
    </motion.div>
  );
}
