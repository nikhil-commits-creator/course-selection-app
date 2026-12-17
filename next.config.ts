import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // Temporary: show the prototype at the site root until the real app replaces it.
  async rewrites() {
    return { beforeFiles: [{ source: "/", destination: "/prototype/index.html" }] };
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
