import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Resize and convert images to AVIF/WebP per device instead of sending
    // the originals (the hero alone is ~700 KB as a JPEG).
    formats: ["image/avif", "image/webp"],
    // SVG banners are served as-is; the CSP keeps them from running scripts.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  transpilePackages: ["@workspace/ui"],
};

export default nextConfig;
