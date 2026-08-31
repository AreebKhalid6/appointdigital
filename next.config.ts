import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // The project/blog artwork in public/images/{work,blog} is SVG. The image
    // optimizer rejects SVG by default because a hostile SVG can carry script;
    // every SVG here is first-party and committed to this repo, and the CSP
    // below neuters scripts and external fetches if one is ever served.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
