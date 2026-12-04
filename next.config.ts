import type { NextConfig } from "next";

// Set NEXT_PUBLIC_BASE_PATH when the site is served from a sub-path (e.g. GitHub Pages: /acapg).
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
