import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets a second dev server or build run alongside the one you have open
  // without the two overwriting each other's compiled output.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
