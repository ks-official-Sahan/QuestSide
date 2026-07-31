import type { NextConfig } from "next";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  cacheComponents: true,
  reactStrictMode: true,
  images: {
    dangerouslyAllowLocalIP: true,
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/**" },
      { protocol: "https", hostname: "res.cloudinary.com", pathname: "/**" },
      { protocol: "https", hostname: "static.shared.propertyfinder.ae", pathname: "/**" },
      { protocol: "https", hostname: "cdn.propertyfinder.ae", pathname: "/**" },
      { protocol: "https", hostname: "images.propertyfinder.ae", pathname: "/**" },
      { protocol: "https", hostname: "media.propertyfinder.ae", pathname: "/**" },
      { protocol: "https", hostname: "*.propertyfinder.ae", pathname: "/**" },
      { protocol: "https", hostname: "*.propertyfinder.com", pathname: "/**" },
      { protocol: "https", hostname: "*.pf-cdn.net", pathname: "/**" },
    ],
    formats: ["image/avif", "image/webp"],
  },
  turbopack: {
    root: projectRoot,
  },
};

export default nextConfig;
