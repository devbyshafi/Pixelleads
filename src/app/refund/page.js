// src/app/refund/page.js — Server wrapper for SEO metadata
import RefundPage from "./RefundClient";

export const metadata = {
  title: "Refund policy",
  description: "Review refund eligibility, how to report an issue and how to contact support about your order.",
  openGraph: {
    title: "Refund Policy — Pixelleads",
    description: "Review refund eligibility, how to report an issue and how to contact support about your order.",
    type: "website",
    url: "https://pixelleads.store/refund",
  },
  twitter: {
    card: "summary",
    title: "Refund Policy — Pixelleads",
    description: "Review refund eligibility, how to report an issue and how to contact support about your order.",
  },
  alternates: {
    canonical: "https://pixelleads.store/refund",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function Page() {
  return <RefundPage />;
}
