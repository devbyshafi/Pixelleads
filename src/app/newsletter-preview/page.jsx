import { notFound } from "next/navigation";
import QuoteNote from "../components/QuoteNote";
import NewsletterPreview from "./NewsletterPreview";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Newsletter section concepts",
  robots: { index: false, follow: false },
};

export default async function NewsletterPreviewPage({ searchParams }) {
  if (process.env.NODE_ENV !== "development") notFound();

  const params = await searchParams;
  const requested = Number(params?.design);
  const design = Number.isInteger(requested) && requested >= 1 && requested <= 5 ? requested : 1;

  return (
    <NewsletterPreview design={design}>
      <QuoteNote />
    </NewsletterPreview>
  );
}
