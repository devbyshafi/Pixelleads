// src/app/faq/page.js — Server wrapper for SEO metadata + FAQ schema
import Link from "next/link";
import { FiChevronDown } from "react-icons/fi";
import JsonLd from "../components/JsonLd";

const faqItems = [
  { href: "/datasets", label: "Browse samples", q: "What does the sample show?", a: "The sample shows the fields and example rows for a listing. Pixelleads hides protected values in both the on-screen preview and the downloaded spreadsheet." },
  { href: "/datasets", label: "Compare datasets", q: "How many records will I receive?", a: "Choose a quantity on the dataset page. Your order summary shows the number of records you’re buying and the total price. The sample size is shown separately." },
  { href: "/contact", label: "Get payment help", q: "How do I pay?", a: "Choose an available coin and network at checkout. After making your transfer, submit a screenshot for manual review. If your connection drops, retry with the same details and proof." },
  { href: "/account/downloads", label: "Open downloads", q: "When can I download my order?", a: "We check your payment and prepare the selected quantity before releasing your file. Your status page shows when the download is ready. Contact us before ordering if you have a deadline." },
  { href: "/account/orders", label: "Check orders", q: "Where can I check my order?", a: "Open Orders in your account or save the status page after checkout. Guest access is tied to the browser used to submit payment proof." },
  { href: "/custom-orders", label: "Request a dataset", q: "How do I request a custom dataset?", a: "Send your target region, audience, quantity and budget using the custom request form. Include any exclusions or special fields. We’ll confirm timing and pricing before you pay." },
  { href: "/contact", label: "Ask about formats", q: "What formats are available?", a: "Check the file format on each listing. For custom requests, choose CSV, XLSX or JSON." },
  { href: "/refund", label: "View the refund policy", q: "What if I have a problem with my file?", a: "Contact support with your order reference and describe the issue. Check the refund policy for eligibility and how to submit a request." },
];

export const metadata = {
  title: "FAQ — Frequently Asked Questions",
  description:
    "Answers to common questions about Pixelleads datasets, delivery speed, data quality, compliance, pricing, formats, and support. Everything you need to know.",
  openGraph: {
    title: "FAQ — Pixelleads Dataset Questions Answered",
    description:
      "Everything you need to know about datasets, delivery, quality, pricing, and support.",
    type: "website",
    url: "https://pixelleads.store/faq",
  },
  twitter: {
    card: "summary",
    title: "FAQ — Pixelleads Dataset Questions Answered",
    description:
      "Everything you need to know about datasets, delivery, quality, pricing, and support.",
  },
  alternates: {
    canonical: "https://pixelleads.store/faq",
  },
};

export default function Page() {
  const faqSchema = {
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <>
      <JsonLd data={faqSchema} />
      <div className="pl-page max-w-4xl">
        <h1>Frequently asked questions</h1>
        <div className="mt-7 divide-y divide-[color:var(--pl-line)] border-y border-[color:var(--pl-line)]">
          {faqItems.map(({ q, a, href, label }) => <details key={q} className="group py-2">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-3 text-lg font-bold [&::-webkit-details-marker]:hidden">
              {q}<FiChevronDown aria-hidden="true" className="shrink-0 text-[color:var(--pl-accent)] group-open:rotate-180 motion-safe:transition-transform motion-safe:duration-[140ms]" />
            </summary>
            <p className="max-w-2xl leading-relaxed text-[color:var(--pl-quiet)]">{a}</p>
            <Link href={href} className="pl-link mt-1 inline-flex min-h-11 items-center text-sm">{label}</Link>
          </details>)}
        </div>
        <div className="mt-7 flex flex-wrap items-center gap-5">
          <Link className="btn btn-primary" href="/custom-orders">Request a dataset</Link>
          <Link className="pl-link" href="/contact">Contact support</Link>
          <Link className="pl-link" href="/refund">Refund policy</Link>
        </div>
      </div>
    </>
  );
}
