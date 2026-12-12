// src/app/contact/page.js — Server wrapper for SEO metadata
import ContactPage from "./ContactClient";
import JsonLd from "../components/JsonLd";

export const metadata = {
  title: "Contact Us — Get in Touch with Pixelleads",
  description: "Ask the Pixelleads team about dataset coverage, custom quotes and order support.",
  openGraph: {
    title: "Contact Pixelleads — Fast Support & Custom Orders",
    description: "Ask the Pixelleads team about dataset coverage, custom quotes and order support.",
    type: "website",
    url: "https://pixelleads.store/contact",
  },
  twitter: {
    card: "summary",
    title: "Contact Pixelleads — Fast Support & Custom Orders",
    description: "Ask the Pixelleads team about dataset coverage, custom quotes and order support.",
  },
  alternates: {
    canonical: "https://pixelleads.store/contact",
  },
};

export default async function Page({ searchParams }) {
  const accountHelp = (await searchParams)?.topic === "account";
  return (
    <>
      <JsonLd
        data={{
          "@type": "ContactPage",
          name: "Contact Pixelleads",
          url: "https://pixelleads.store/contact",
          mainEntity: {
            "@type": "Organization",
            name: "Pixelleads",
            url: "https://pixelleads.store",
            email: "orders@pixelleads.store",
            sameAs: [
              "https://usa.pixelleads.store",
              "https://t.me/pixelleadsusa",
              "https://t.me/Maximize_ruud",
              "https://linkedin.com/company/pixelleads",
            ],
            areaServed: [
              { "@type": "Country", name: "Malaysia" },
              { "@type": "Country", name: "United States" },
            ],
            location: [
              {
                "@type": "Place",
                name: "Pixelleads Malaysia (HQ)",
                address: {
                  "@type": "PostalAddress",
                  addressCountry: "MY",
                },
              },
              {
                "@type": "Place",
                name: "Pixelleads USA",
                address: {
                  "@type": "PostalAddress",
                  addressLocality: "New York",
                  addressRegion: "NY",
                  addressCountry: "US",
                },
              },
            ],
            contactPoint: [
              {
                "@type": "ContactPoint",
                contactType: "customer service",
                email: "orders@pixelleads.store",
                telephone: "+1-213-495-7352",
                availableLanguage: ["English"],
                areaServed: ["MY", "US"],
              },
            ],
          },
        }}
      />
      <ContactPage accountHelp={accountHelp} />
    </>
  );
}
