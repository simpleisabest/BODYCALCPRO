import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Zero-cost hosting: every page is static HTML, CSS, JS and images.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
