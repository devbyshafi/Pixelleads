// Server Component (NO "use client" here)
import AboutClient from "./AboutClient";
import JsonLd from "../components/JsonLd";

export const metadata = {
  title: "About — PixelLeads",
  description: "Learn about the Pixelleads catalog, masked dataset samples and custom requests.",
  openGraph: {
    title: "About — PixelLeads",
    description: "Learn about the Pixelleads catalog, masked dataset samples and custom requests.",
    type: "website",
    url: "https://pixelleads.store/about",
  },
  twitter: {
    card: "summary_large_image",
    title: "About — PixelLeads",
    description: "Learn about the Pixelleads catalog, masked dataset samples and custom requests.",
  },
  alternates: {
    canonical: "https://pixelleads.store/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={{
          "@type": "Organization",
          name: "Pixelleads",
          url: "https://pixelleads.store",
          logo: "https://pixelleads.store/favicon.ico",
          description: "Learn about the Pixelleads catalog, masked dataset samples and custom requests.",
          foundingDate: "2024",
          sameAs: ["https://usa.pixelleads.store"],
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
              availableLanguage: ["English"],
              areaServed: ["MY", "US"],
            },
          ],
        }}
      />
      <AboutClient />
    </>
  );
}

