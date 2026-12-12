import HomeContent from "./HomeContent";
import { getPublishedDatasetPage } from "@/server/catalog/service.mjs";
import JsonLd from "./components/JsonLd";

export const dynamic = "force-dynamic";

export const metadata = {
  description: "Browse B2B and B2C datasets by industry and region, inspect available samples, or request data for your own criteria.",
};

export default async function Page() {
  const { datasets, total } = await getPublishedDatasetPage({ pageSize: 6, featured: true });

  return (
    <>
      <JsonLd
        data={{
          "@type": "Organization",
          name: "Pixelleads",
          url: "https://pixelleads.store",
          logo: "https://pixelleads.store/favicon.ico",
          description:
            "Pixelleads provides business and consumer datasets and custom data requests in Malaysia and the United States.",
          sameAs: [
            "https://usa.pixelleads.store",
          ],
          areaServed: [
            {
              "@type": "Country",
              name: "Malaysia",
            },
            {
              "@type": "Country",
              name: "United States",
            },
          ],
          location: [
            {
              "@type": "Place",
              name: "Pixelleads Malaysia (HQ)",
              address: {
                "@type": "PostalAddress",
                addressCountry: "MY",
                addressLocality: "Malaysia",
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
              areaServed: "MY",
            },
            {
              "@type": "ContactPoint",
              contactType: "customer service",
              email: "orders@pixelleads.store",
              availableLanguage: ["English"],
              areaServed: "US",
            },
          ],
        }}
      />
      <JsonLd
        data={{
          "@type": "WebSite",
          name: "Pixelleads",
          url: "https://pixelleads.store",
          potentialAction: {
            "@type": "SearchAction",
            target: {
              "@type": "EntryPoint",
              urlTemplate: "https://pixelleads.store/datasets?q={search_term_string}",
            },
            "query-input": "required name=search_term_string",
          },
        }}
      />
      <HomeContent datasets={datasets} catalogCount={total} />
    </>
  );
}

