import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: "standalone",
  // Hide the dev-mode floating indicator (the bottom-left "N" badge) so it
  // doesn't pollute pixel-diff captures. No effect on production.
  devIndicators: false,
};

export default nextConfig;
