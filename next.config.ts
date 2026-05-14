import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["lunar-javascript"],
  serverExternalPackages: ["firebase-admin"],
};

export default nextConfig;
