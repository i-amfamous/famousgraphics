import os from "node:os";
import type { NextConfig } from "next";

function localDevHosts() {
  const hosts = new Set(["localhost", "127.0.0.1", "172.20.10.8"]);
  const nets = os.networkInterfaces();
  for (const entries of Object.values(nets)) {
    for (const entry of entries ?? []) {
      if (entry.family === "IPv4" && !entry.internal) {
        hosts.add(entry.address);
      }
    }
  }
  return Array.from(hosts);
}

const nextConfig: NextConfig = {
  allowedDevOrigins: localDevHosts(),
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
