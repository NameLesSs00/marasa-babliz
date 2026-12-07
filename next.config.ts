import type { NextConfig } from "next";

const apiBaseUrl =
  process.env.NEXT_PUBLIC_API_BASE_URL || "https://marsoubble.runasp.net";
const apiBase = new URL(apiBaseUrl);
const imageProtocol =
  apiBase.protocol === "http:"
    ? "http"
    : apiBase.protocol === "https:"
      ? "https"
      : null;

if (!imageProtocol) {
  throw new Error("NEXT_PUBLIC_API_BASE_URL must use HTTP or HTTPS.");
}

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: imageProtocol,
        hostname: apiBase.hostname,
        ...(apiBase.port ? { port: apiBase.port } : {}),
        pathname: `${apiBase.pathname.replace(/\/+$/, "")}/**`,
      },
    ],
  },
};

export default nextConfig;

