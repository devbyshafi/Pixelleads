// src/app/components/JsonLd.jsx
// Reusable JSON-LD structured data component for SEO rich results.
// Usage: <JsonLd data={{ "@type": "Organization", ... }} />

export default function JsonLd({ data }) {
  if (!data) return null;

  const jsonLd = {
    "@context": "https://schema.org",
    ...data,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replaceAll("<", "\\u003c") }}
    />
  );
}
