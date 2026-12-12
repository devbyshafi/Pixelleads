// src/app/terms/page.js — Server wrapper for SEO metadata
import TermsPage from "./TermsClient";

export const metadata = {
  title: "Terms of Service — Usage & License Agreement",
  description:
    "Pixelleads terms of service covering dataset licensing, permitted use, restrictions, refund eligibility, and user responsibilities for all purchased data.",
  openGraph: {
    title: "Terms of Service — Pixelleads",
    description:
      "Dataset licensing, permitted use, restrictions, and user responsibilities.",
    type: "website",
    url: "https://pixelleads.store/terms",
  },
  twitter: {
    card: "summary",
    title: "Terms of Service — Pixelleads",
    description:
      "Dataset licensing, permitted use, restrictions, and user responsibilities.",
  },
  alternates: {
    canonical: "https://pixelleads.store/terms",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function Page() {
  return <TermsPage />;
}
