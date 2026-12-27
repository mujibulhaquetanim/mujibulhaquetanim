import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  poweredByHeader: false,
  experimental: {
    // The persistent caches served a stale globals.css.
    turbopackFileSystemCacheForDev: false,
    turbopackFileSystemCacheForBuild: false,
    agentUpgrade: "security",
  },
  // used by GET /api/notify
  env: { BUILD_COMMIT: process.env.COMMIT_REF ?? "local" },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "unavatar.io",
        pathname: "/linkedin/mujibulhaquetanim",
        search: `?fallback=${encodeURIComponent("https://avatars.githubusercontent.com/u/70325279?v=4")}`,
      },
      { protocol: "https", hostname: "avatars.githubusercontent.com", pathname: "/u/70325279", search: "?v=4" },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async rewrites() {
    return [{ source: "/admin", destination: "/admin/index.html" }];
  },
  // old Vite site URLs
  async redirects() {
    return [
      { source: "/projects", destination: "/work", permanent: true },
      { source: "/projects/:path*", destination: "/work", permanent: true },
      { source: "/tech-stack", destination: "/about#toolbox", permanent: true },
      { source: "/blogs", destination: "/writing", permanent: true },
      { source: "/work-updates", destination: "/", permanent: true },
      { source: "/coming-soon", destination: "/work", permanent: true },
      // /work/* redirects are in src/proxy.ts, the proxy runs first on Netlify
    ];
  },
};

export default nextConfig;
