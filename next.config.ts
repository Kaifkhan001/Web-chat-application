import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    domains: ["images.unsplash.com", "plus.unsplash.com", "avatars.githubusercontent.com"], // ✅ Allow Unsplash source
  },
};

export default nextConfig;
