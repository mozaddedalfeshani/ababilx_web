import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  async redirects() {
    return [
      // Spaces were removed on 2026-12-11; old invite links go home.
      { source: "/s/:path*", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
