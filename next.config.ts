import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: ["res.cloudinary.com"], // Cloudinary domain'ini buraya ekliyoruz
  },
};

export default nextConfig;
