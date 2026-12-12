import { notFound } from "next/navigation";
import { getPublishedDatasetPage } from "@/server/catalog/service.mjs";
import { toDatasetCard } from "@/server/catalog/cards.mjs";
import HeroPreview from "./HeroPreview";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Homepage hero concepts",
  robots: { index: false, follow: false },
};

export default async function HeroPreviewPage({ searchParams }) {
  if (process.env.NODE_ENV !== "development") notFound();

  const params = await searchParams;
  const requested = Number(params?.design);
  const design = Number.isInteger(requested) && requested >= 1 && requested <= 5 ? requested : 1;
  const { datasets, total } = await getPublishedDatasetPage({ pageSize: 6 });

  return <HeroPreview design={design} items={datasets.map(toDatasetCard)} total={total} />;
}
