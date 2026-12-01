import type { NextConfig } from "next";

// Static export: the site is plain files that any static host can serve.
// NEXT_PUBLIC_BASE_PATH serves it from a sub-path, for example a GitHub Pages
// project site (/ClearGlass-Institute). Leave it empty on the Institute's own domain.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: basePath || undefined,
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
