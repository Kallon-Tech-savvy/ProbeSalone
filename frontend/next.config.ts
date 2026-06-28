import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
      }
    ],
  },
  // Lightning fast: experimental features if needed
  experimental: {
    // next-runtime-inspect or similar? Let's keep it stable but fast.
  }
};

export default nextConfig;
