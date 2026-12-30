import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", basePath: "/portfolio", trailingSlash: true,
  devIndicators: false,
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
