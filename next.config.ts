import type { NextConfig } from "next";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { WIDTHS } from "./lib/image-loader.mjs";

const projectRoot = dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  cacheComponents: true,
  reactStrictMode: true,
  experimental: {
    // Hostinger's build sandbox blocks loopback TCP, so Turbopack's default child-process
    // loader workers can't connect (ECONNREFUSED). Worker threads need no socket. "force"
    // because Next falls back to child processes on Node >=24.13.1 (nodejs/node#65100, an
    // fsevents teardown crash that only bites macOS), so it is forced on Linux alone. Not on
    // Vercel or GitHub Actions: there worker threads intermittently hand one file to another
    // file's loader (PostCSS on a .tsx: CssSyntaxError "Unknown word \"use client\""), and
    // child processes work fine.
    turbopackPluginRuntimeStrategy:
      process.platform === "linux" && !process.env.VERCEL && !process.env.GITHUB_ACTIONS
        ? "forceWorkerThreads"
        : undefined,
  },
  images: {
    // Vercel's resizer is metered (its quota ran out and answered 402), so photos are resized at build.
    loader: "custom",
    loaderFile: "./lib/image-loader.mjs",
    deviceSizes: WIDTHS,
    imageSizes: [256],
    // Photos change only by a new file name, so the CDN keeps each resized copy for 31 days.
    minimumCacheTTL: 2678400,
    dangerouslyAllowLocalIP: process.env.NODE_ENV === "development",
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/**" },
      { protocol: "https", hostname: "res.cloudinary.com", pathname: "/**" },
      { protocol: "https", hostname: "static.shared.propertyfinder.ae", pathname: "/**" },
      { protocol: "https", hostname: "cdn.propertyfinder.ae", pathname: "/**" },
      { protocol: "https", hostname: "images.propertyfinder.ae", pathname: "/**" },
      { protocol: "https", hostname: "media.propertyfinder.ae", pathname: "/**" },
    ],
    formats: ["image/avif", "image/webp"],
  },
  turbopack: {
    root: projectRoot,
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              // React needs eval in development only.
              `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""}`,
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "font-src 'self' https://fonts.gstatic.com data:",
              "img-src 'self' blob: data: https://images.unsplash.com https://res.cloudinary.com https://*.propertyfinder.ae https://*.pf-cdn.net",
              "media-src 'self' https://res.cloudinary.com",
              "connect-src 'self' https://api.propertyfinder.ae https://*.upstash.io",
              // The portfolio (sahansachintha.com) shows this site in a click-to-load live preview.
              "frame-ancestors 'self' https://sahansachintha.com https://sahansachintha.vercel.app https://sahansac.vercel.app https://sahans.vercel.app",
              "base-uri 'self'",
              "form-action 'self'",
            ].join("; "),
          },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
        ],
      },
      {
        // Resized photos. shortcut: file names carry no hash, so a replaced photo under
        // the same name stays cached for a day; rename the file to change it at once.
        source: "/w/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=2592000" }],
      },
    ];
  },
};

export default nextConfig;
