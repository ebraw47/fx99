import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  trailingSlash: true,
  images: {
    // Serve static files directly — Vercel Image Optimization returns 402
    // (OPTIMIZED_IMAGE_REQUEST_PAYMENT_REQUIRED) on this project plan.
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
    qualities: [75, 80, 85, 90, 100],
  },
  async redirects() {
    return [
      {
        source: "/win804-download",
        destination: "/blog/download-win804-android/",
        permanent: true,
      },
      {
        source: "/win804-download/",
        destination: "/blog/download-win804-android/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
