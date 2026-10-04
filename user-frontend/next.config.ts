import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  skipTrailingSlashRedirect: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "images.puma.com" },
    ],
  },
  async rewrites() {
    return [
      { source: "/us", destination: "/" },
      { source: "/us/en", destination: "/" },
      { source: "/us/en/:path*", destination: "/:path*" },
    ];
  },
};

export default nextConfig;
