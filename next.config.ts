import type { NextConfig } from "next";

// GitHub Pages для репозиторію проєкту віддає сайт із підкаталогу /<repo>/
// (у workflow збірка йде з NEXT_PUBLIC_BASE_PATH=/harmony-site). Локально — корінь.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  devIndicators: false,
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
