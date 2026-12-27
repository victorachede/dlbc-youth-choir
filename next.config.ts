import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A short address to send round after the retreat.
  redirects: async () => [{ source: '/retreat', destination: '/gallery#retreat', permanent: false }],
  experimental: { serverActions: { bodySizeLimit: '1mb' } },
};

export default nextConfig;
