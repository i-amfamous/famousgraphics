import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Uploads are already resized and compressed by Sharp before storage.
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "**.supabase.co" },
      { protocol: "https", hostname: "**.supabase.net" },
    ],
  },
  serverExternalPackages: ["sharp", "@libsql/client"],
  experimental: {
    serverActions: { bodySizeLimit: "12mb" },
  },
};

export default nextConfig;
