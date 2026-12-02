import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Every page keeps the live site's URL shape: /madrasa/, /contact-us/ …
  trailingSlash: true,
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    qualities: [75, 85],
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
