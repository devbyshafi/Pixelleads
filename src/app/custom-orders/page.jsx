// src/app/custom-orders/page.js — Server wrapper for SEO metadata
import CustomOrderRequestPage from "../components/CustomOrderRequestPage";

export const metadata = {
  title: "Custom Dataset Orders — Tailored Data for Your Needs",
  description:
    "Request a custom dataset built to your exact specifications. Choose region, industry, job titles, company size, and more. Confirm pricing and delivery before payment.",
  openGraph: {
    title: "Custom Dataset Orders — Pixelleads",
    description:
      "Request bespoke B2B & B2C datasets built to your exact targeting criteria. Confirm pricing and delivery before payment.",
    type: "website",
    url: "https://pixelleads.store/custom-orders",
  },
  twitter: {
    card: "summary",
    title: "Custom Dataset Orders — Pixelleads",
    description:
      "Request bespoke B2B & B2C datasets built to your exact targeting criteria. Confirm pricing and delivery before payment.",
  },
  alternates: {
    canonical: "https://pixelleads.store/custom-orders",
  },
};

export default async function Page({ searchParams }) {
  const params = await searchParams;
  const fields = ["industry", "leadType", "quantity", "budget", "plan", "price", "intent"];
  const prefill = Object.fromEntries(fields.map((field) => {
    const value = params?.[field];
    return [field, (Array.isArray(value) ? value[0] : value) || ""];
  }));
  if (prefill.plan && ["daily", "monthly", "yearly"].includes(params?.frequency)) {
    prefill.plan += ` (${params.frequency})`;
  }
  return <CustomOrderRequestPage key={JSON.stringify(prefill)} prefill={prefill} />;
}
