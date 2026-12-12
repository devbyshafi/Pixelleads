// src/app/privacy/page.js — Server wrapper for SEO metadata
import PrivacyPage from "./PrivacyClient";

export const metadata = {
  title: "Privacy Policy — How We Handle Your Data",
  description:
    "Pixelleads privacy policy: how we collect, process, and protect your personal data. Learn about our privacy-first approach to data sourcing and user information.",
  openGraph: {
    title: "Privacy Policy — Pixelleads",
    description:
      "Our commitment to privacy-first data practices and how we protect your information.",
    type: "website",
    url: "https://pixelleads.store/privacy",
  },
  twitter: {
    card: "summary",
    title: "Privacy Policy — Pixelleads",
    description:
      "Our commitment to privacy-first data practices and how we protect your information.",
  },
  alternates: {
    canonical: "https://pixelleads.store/privacy",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function Page() {
  return <PrivacyPage />;
}
