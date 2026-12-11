import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Every page keeps the live site's URL shape: /madrasa/, /contact-us/ …
  trailingSlash: true,
  cacheComponents: true,
  partialPrefetching: true,
  // Self-contained build for Plesk: .next/standalone holds server.js and only the
  // node_modules it needs. `npm run package:plesk` turns it into an upload zip.
  output: "standalone",
  images: {
    // The only optimised image is the 37 KB logo. Turning the optimiser off means the
    // build needs no native "sharp" binary, so a zip built on Windows runs on Linux.
    unoptimized: true,
  },
  async redirects() {
    return [
      // The live "Donate Now / Click here" button pointed at /feepayment, which forwarded
      // to SumUp. Kept so any old links or bookmarks keep working.
      {
        source: "/feepayment",
        destination: "https://pay.sumup.com/r/s/QQZUCDC7",
        permanent: false,
      },
    ];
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
