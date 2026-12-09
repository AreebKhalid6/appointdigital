import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets a second dev server or build run alongside the one you have open
  // without the two overwriting each other's compiled output.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  images: {
    /*
      No on-demand resizing. `/_next/image` is a route a Node server answers,
      and the host this is deployed to returns 403 for it — so every picture on
      the site was a broken request. Unoptimized emits a plain <img> pointing
      straight at the file in public/, which any web server can serve.

      This is only safe because the files themselves were prepared for it:
      everything in public/images is WebP, capped at 1600px, 38MB down to 11MB
      for the set. Turning this on without that step would have shipped the
      original 2MB PNGs to every visitor.
    */
    unoptimized: true,
  },
  async redirects() {
    return [
      // The digital-marketing page became the SEO page. Anything already
      // pointing at the old URL — a proposal, an email signature — still lands.
      { source: "/services/marketing", destination: "/services/seo", permanent: true },
      // The combined packages page is gone; each service quotes its own prices
      // now. Anything indexed, bookmarked or printed on a proposal lands on the
      // website packages, which is what /pricing led with.
      { source: "/pricing", destination: "/services/website-design/pricing", permanent: true },
      { source: "/packages", destination: "/services/website-design/pricing", permanent: true },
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
