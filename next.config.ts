import type { NextConfig } from "next";

// GitHub Pages için statik dışa aktarım: `npm run build` sonunda `out/` klasörü oluşur.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  poweredByHeader: false,
  images: { unoptimized: true }, // görseller zaten WebP olarak hazırlandı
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
