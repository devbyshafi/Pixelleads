import { notFound } from "next/navigation";
import { getPublishedDatasetPage } from "@/server/catalog/service.mjs";
import ConnectedPath from "../components/ConnectedPath";
import CustomRequestPreview from "./CustomRequestPreview";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Custom dataset section concepts",
  robots: { index: false, follow: false },
};

export default async function CustomRequestPreviewPage({ searchParams }) {
  if (process.env.NODE_ENV !== "development") notFound();

  const params = await searchParams;
  const requested = Number(params?.design);
  const design = Number.isInteger(requested) && requested >= 1 && requested <= 5 ? requested : 1;
  const { datasets } = await getPublishedDatasetPage({ pageSize: 6 });
  const sampleSlug = datasets.findLast((item) => item.sampleDownloadUrl)?.slug;

  return (
    <CustomRequestPreview design={design}>
      <ConnectedPath sampleSlug={sampleSlug} motion={false} />
    </CustomRequestPreview>
  );
}
