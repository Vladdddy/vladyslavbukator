import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 92 keeps the small text in interface screenshots clean.
    qualities: [75, 92],
  },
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
