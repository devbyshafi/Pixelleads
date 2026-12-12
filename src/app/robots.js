// src/app/robots.js
// Next.js App Router robots.txt generator
// https://nextjs.org/docs/app/api-reference/file-conventions/metadata/robots

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/admin",
          "/admin/",
          "/api/",
          "/account",
          "/account/",
          "/checkout",
          "/checkout/",
          "/order",
          "/order/",
          "/login",
          "/signup",
          "/reset-password",
          "/invite",
          "/library",
          "/cart",
          "/quotes",
          "/unsubscribe",
          "/forgot-password",
        ],
      },
    ],
    sitemap: "https://pixelleads.store/sitemap.xml",
    host: "https://pixelleads.store",
  };
}
