export const images = {
  domains: ["images.unsplash.com", "cdn.jsdelivr.net"],
};



// next.config.mjs
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" }, // hero & catalog photos
      { protocol: "https", hostname: "cdn.jsdelivr.net" },    // tabler icons (SVG pass-through)
    ],
  },
};

export default nextConfig;


