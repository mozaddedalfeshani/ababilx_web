import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  // The Folio Note page is rebuilt while running and reads its posts from disk.
  outputFileTracingIncludes: {
    "/*": ["./content/**/*", "./assets/og/**/*"],
  },
  async redirects() {
    return [
      // Spaces were removed on 2026-12-11; old invite links go home.
      { source: "/s/:path*", destination: "/", permanent: true },
      // The home page took over the services list on 2026-12-26.
      { source: "/services", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
