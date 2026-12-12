import Link from "next/link";
import CheckoutSteps from "../components/CheckoutSteps";
import { datasetOffer, formatDatasetPrice } from "@/lib/dataset-pricing";
import CheckoutClientButton from "../components/CheckoutClientButton";

export default function CheckoutDetail({ dataset, selectedRecords }) {
  const { options, currency } = datasetOffer(dataset);
  const price = options.find((option) => option.records === selectedRecords).amount;
  return (
    <div className="pl-page max-w-3xl">
      <h1>Review your order</h1>
      <CheckoutSteps step={0} />
      <div className="pl-panel mt-6">
        <h2 className="mb-4 text-2xl font-bold">{dataset.title}</h2>
        <dl className="grid grid-cols-[1fr_auto] gap-4">
          <dt>Order quantity</dt><dd className="font-bold">{selectedRecords.toLocaleString("en-US")} records</dd>
          {dataset.hasPreview && dataset.sampleFile && dataset.version?.rowCount > 0 && <>
            <dt>Sample size</dt><dd>{dataset.version.rowCount.toLocaleString("en-US")} rows</dd>
          </>}
          <dt className="text-xl font-bold">Total</dt>
          <dd className="text-right text-xl font-bold">{formatDatasetPrice(price, currency)} {currency}</dd>
        </dl>
        <p className="my-5 border-t border-[color:var(--pl-line)] pt-5 text-[color:var(--pl-quiet)]">
          {dataset.readyQuantity === selectedRecords ? "We check your payment and order quantity before releasing the file." : "We prepare your selected quantity after verifying your crypto payment."} Save your order status page to check delivery and download the file.
        </p>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link className="pl-link inline-flex min-h-11 items-center" href={`/datasets/${encodeURIComponent(dataset.slug)}?records=${selectedRecords}`}>Change quantity</Link>
          <CheckoutClientButton slug={dataset.slug} records={selectedRecords} />
        </div>
      </div>
    </div>
  );
}
