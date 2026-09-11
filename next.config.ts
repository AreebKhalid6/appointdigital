import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets a second dev server or build run alongside the one you have open
  // without the two overwriting each other's compiled output.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      // The digital-marketing page became the SEO page. Anything already
      // pointing at the old URL — a proposal, an email signature — still lands.
      { source: "/services/marketing", destination: "/services/seo", permanent: true },
    ];
  },
  experimental: {
    // Rewrites named imports from these packages to deep per-module imports at
    // build time, so a page ships the handful of icons and motion primitives it
    // draws rather than the whole library.
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
};

export default nextConfig;
