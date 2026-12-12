// next.config.mjs
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  // Runtime storage paths are dynamic. Keep local workspace data out of server traces.
  outputFileTracingExcludes: {
    "/**": [
      "codex-chat-history/**", ".archive/**", ".design/**", ".codex/**", "db/**",
      "storage/**", "storage-dev/**", "backups/**", "public/uploads/**", "tests/**",
      "src/**", "scripts/**", "deploy/**", "coverage/**", "CLEANUP.md", "README.md",
      "Dockerfile", "docker-compose*.yml", "*.log", "*.tsbuildinfo", ".env*",
    ],
  },
  devIndicators: false,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" }, // hero & catalog photos
      { protocol: "https", hostname: "cdn.jsdelivr.net" },    // tabler icons (SVG pass-through)
    ],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-DNS-Prefetch-Control", value: "on" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "X-Robots-Tag", value: "index, follow" },
        ],
      },
      {
        source: "/order/status/:path*",
        headers: [
          { key: "Cache-Control", value: "private, no-store" },
          { key: "Referrer-Policy", value: "no-referrer" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
    ];
  },
};

export default nextConfig;
