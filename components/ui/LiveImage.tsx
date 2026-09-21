"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

/**
 * A photo that does not just sit there: it drifts in on scroll, keeps a slow
 * hover, catches a light sweep, and lifts under the cursor. Used for the
 * supporting artwork on the service pages so the whole page moves with the
 * animated hero above it.
 */
export function LiveImage({
  src,
  ratio = "aspect-[4/3]",
  sizes = "(min-width: 1024px) 45vw, 100vw",
  className = "",
}: {
  src: string;
  ratio?: string;
  sizes?: string;
  className?: string;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={`group relative ${ratio} overflow-hidden rounded-3xl shadow-[0_30px_80px_-40px_rgba(16,16,48,0.6)] ${className}`}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      /*
        Begin while the photo is still below the fold so it has arrived by the
        time it is on screen. A negative margin here held it back until it was
        80px past the edge, which is a quarter of a phone screen.
      */
      viewport={{ once: true, margin: "0px 0px 15% 0px" }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="absolute inset-0"
        animate={reduce ? undefined : { scale: [1, 1.055, 1] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      >
        <Image src={src} alt="" aria-hidden fill sizes={sizes} className="object-cover" />
      </motion.div>

      {/* Brand wash so the photo sits in the same light as the animated hero. */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-tr from-brand-violet/25 via-transparent to-brand-blue/20 opacity-70 transition-opacity duration-500 group-hover:opacity-40"
      />

      {/*
        Light sweeping across the glass. Pointer devices only: this loops for as
        long as the page is open, and on a phone it is continuous compositing
        for a flourish that sits under the thumb rather than the cursor.
      */}
      {!reduce && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 hidden w-[40%] skew-x-[-14deg] [@media(hover:hover)]:block"
          style={{
            background:
              "linear-gradient(100deg, transparent, rgba(255,255,255,0.28), transparent)",
          }}
          animate={{ x: ["-140%", "300%"] }}
          transition={{ duration: 4.5, repeat: Infinity, repeatDelay: 3.5, ease: "easeInOut" }}
        />
      )}
    </motion.div>
  );
}
