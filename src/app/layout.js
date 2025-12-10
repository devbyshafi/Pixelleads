// src/app/layout.js
import "./globals.css";
import { Inter } from "next/font/google";
import { ThemeProvider } from "./components/ThemeProvider"; // ✅ global theme

import PageTransition from "./components/PageTransition";
import ScrollProgress from "./components/ScrollProgress";
import NightShade from "./components/NightShade";
import ThemeSplash from "./components/ThemeSplash";
import MouseGlow from "./components/MouseGlow";

export const metadata = {
  metadataBase: new URL("https://pixelleads.store"),
  title: {
    default: "Pixelleads — Malaysia’s Fastest Dataset Delivery Platform",
    template: "%s | Pixelleads",
  },
  description:
    "Accurate, campaign-ready B2B & B2C datasets with instant access and clear pricing. Built for marketers, founders, and sales teams.",
  icons: { icon: "/favicon.ico" },
  openGraph: {
    title: "Pixelleads — Fast, Verified Datasets",
    description:
      "Instant download, verified records, privacy-first data sourcing for your growth.",
    url: "https://pixelleads.store",
    siteName: "Pixelleads",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=80",
        width: 1600,
        height: 900,
        alt: "Pixelleads dashboard preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pixelleads — Fast, Verified Datasets",
    description:
      "Instant download, verified records, privacy-first data sourcing for your growth.",
    images: [
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=80",
    ],
  },
  alternates: {
    canonical: "https://pixelleads.store",
  },
};

export const viewport = {
  themeColor: "#0b1511",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
};

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full" suppressHydrationWarning>
      <body
        className={`${inter.variable} h-full bg-[var(--bg)] text-[var(--text)]
                    antialiased selection:bg-teal-300/40 selection:text-white
                    transition-colors duration-300 pb-8`}
        suppressHydrationWarning
      >
        {/* ✅ Global Theme Provider makes dark/light toggle work sitewide */}
        <ThemeProvider>
          <ThemeSplash />
          <NightShade />
          <ScrollProgress />
          <MouseGlow />
          <PageTransition>{children}</PageTransition>
        </ThemeProvider>
      </body>
    </html>
  );
}
