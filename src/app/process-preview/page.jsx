import { notFound } from "next/navigation";
import { getPublishedDatasetPage } from "@/server/catalog/service.mjs";
import { toDatasetCard } from "@/server/catalog/cards.mjs";
import DatasetGridClient from "../datasets/DatasetGridClient";
import ProcessPreview from "./ProcessPreview";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "How it works concepts",
  robots: { index: false, follow: false },
};

export default async function ProcessPreviewPage({ searchParams }) {
  if (process.env.NODE_ENV !== "development") notFound();

  const params = await searchParams;
  const requested = Number(params?.design);
  const design = Number.isInteger(requested) && requested >= 1 && requested <= 5 ? requested : 1;
  const { datasets, total } = await getPublishedDatasetPage({ pageSize: 6 });
  const cards = datasets.map(toDatasetCard);
  const lastRow = cards.slice(Math.floor(Math.max(cards.length - 1, 0) / 3) * 3);
  const sample = cards.findLast((item) => item.sampleUrl);

  return (
    <ProcessPreview design={design} sample={sample} total={total}>
      {lastRow.length ? <DatasetGridClient items={lastRow} featured /> : null}
    </ProcessPreview>
  );
}
