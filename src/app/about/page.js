// Server Component (NO "use client" here)
import AboutClient from "./AboutClient";

export const metadata = {
  title: "About — PixelLeads",
  description:
    "Learn how PixelLeads sources, validates, and ships campaign-ready B2B & B2C datasets with instant access, transparent pricing, and human support.",
  openGraph: {
    title: "About — PixelLeads",
    description:
      "Privacy-first data studio building accurate, compliant datasets for founders, marketers, and sales teams.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About — PixelLeads",
    description:
      "Privacy-first data studio building accurate, compliant datasets for founders, marketers, and sales teams.",
  },
};

export default function AboutPage() {
  // Render the animated client component
  return <AboutClient />;
}
