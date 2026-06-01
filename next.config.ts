import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Mengizinkan akses dari IP HP kamu (Local Network)
  allowedDevOrigins: ["192.168.0.106"],
};

export default nextConfig;
