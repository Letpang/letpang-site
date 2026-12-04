import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  async redirects() {
    return [
      { source: "/glossary/:path*", destination: "https://waxball.letpang.com/glossary/:path*", permanent: true },
      { source: "/games/wakppop/news/:path*", destination: "https://waxball.letpang.com/news/:path*", permanent: true },
      { source: "/en/games/wakppop/news/:path*", destination: "https://waxball.letpang.com/en/news/:path*", permanent: true },
      { source: "/ja/games/wakppop/news/:path*", destination: "https://waxball.letpang.com/ja/news/:path*", permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "play-lh.googleusercontent.com",
      },
    ],
  },
};

export default nextConfig;
