// src/app/layout.js
import "./globals.css";
import { Inter, Manrope } from "next/font/google";
import { ThemeProvider } from "./components/ThemeProvider";
import { applyPageTheme } from "./components/pageTheme";
import AuthSessionProvider from "./components/AuthSessionProvider";

import AppFrame from "./components/AppFrame";

export const metadata = {
  metadataBase: new URL("https://pixelleads.store"),
  title: {
    default: "Pixelleads — B2B & B2C datasets and custom lists",
    template: "%s | Pixelleads",
  },
  description:
    "Browse datasets by region and industry, preview fields and pricing, or request a custom list. We review crypto payments before delivery.",
  keywords: [
    "datasets", "B2B data", "B2C data", "lead generation", "Malaysia datasets",
    "USA datasets", "US data provider", "contact database", "email lists",
    "sales leads", "marketing data", "campaign-ready data", "data samples",
    "data marketplace", "business intelligence", "data provider Malaysia",
    "data provider USA", "New York data", "lead generation USA",
    "B2B leads United States", "Asia Pacific data",
  ],
  authors: [{ name: "Pixelleads", url: "https://pixelleads.store" }],
  creator: "Pixelleads",
  publisher: "Pixelleads",
  category: "Technology",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/pixelleads-p.svg", type: "image/svg+xml", sizes: "any" },
      { url: "/favicon.ico", type: "image/x-icon", sizes: "32x32" },
    ],
    shortcut: "/pixelleads-p.svg",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/manifest.json",
  // TODO: Replace with your Google Search Console verification code
  // verification: {
  //   google: "YOUR_GOOGLE_VERIFICATION_CODE",
  // },
  openGraph: {
    title: "Pixelleads — Datasets and custom lists",
    description:
      "Explore the catalog, review masked samples and request custom datasets.",
    url: "https://pixelleads.store",
    siteName: "Pixelleads",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://pixelleads.store/og-image.png",
        width: 1200,
        height: 630,
        alt: "Pixelleads — Malaysia's Fastest Dataset Delivery Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pixelleads — Datasets and custom lists",
    description:
      "Explore the catalog, review masked samples and request custom datasets.",
    images: [
      "https://pixelleads.store/og-image.png",
    ],
  },
  alternates: {
    canonical: "https://pixelleads.store",
    languages: {
      "en-MY": "https://pixelleads.store",
      "en-US": "https://usa.pixelleads.store",
    },
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  preload: false,
  variable: "--font-manrope",
});

const initialThemeScript = `(${applyPageTheme.toString()})(window.location.pathname);
document.documentElement.dataset.js = "true";
try {
  if (["granted","denied"].includes(localStorage.getItem("pixelleads_analytics_consent"))) {
    document.documentElement.dataset.consentSaved = "true";
  }
} catch {}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full light" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#f7faf9" suppressHydrationWarning />
        <script dangerouslySetInnerHTML={{ __html: initialThemeScript }} />
      </head>
      <body
        className={`${inter.variable} ${manrope.variable} h-full bg-[var(--bg)] text-[var(--text)]
                    antialiased pb-2`}
        suppressHydrationWarning
      >
        <AuthSessionProvider>
          <ThemeProvider>
            <AppFrame>{children}</AppFrame>
          </ThemeProvider>
        </AuthSessionProvider>
      </body>
    </html>
  );
}
