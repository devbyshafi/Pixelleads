// src/app/pricing/page.js — Server wrapper for SEO metadata
import PricingPage from "./PricingClient";

export const metadata = {
  title: "Pricing — Transparent Dataset Pricing",
  description: "Compare daily, monthly and yearly custom dataset quotes or browse the catalog for one-time prices.",
  openGraph: {
    title: "Pricing — Pixelleads Dataset Plans",
    description: "Compare daily, monthly and yearly custom dataset quotes or browse the catalog for one-time prices.",
    type: "website",
    url: "https://pixelleads.store/pricing",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pricing — Pixelleads Dataset Plans",
    description: "Compare daily, monthly and yearly custom dataset quotes or browse the catalog for one-time prices.",
  },
  alternates: {
    canonical: "https://pixelleads.store/pricing",
  },
};

export default function Page() {
  return <PricingPage />;
}
