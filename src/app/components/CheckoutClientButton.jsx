"use client";

import Link from "next/link";

export default function CheckoutClientButton({ slug, records }) {
  const href = `/checkout/crypto?slug=${encodeURIComponent(slug || "")}&records=${encodeURIComponent(records || "")}`;

  return (
    <div className="space-y-3">
      <Link
        href={href}
        prefetch={false}
        className="btn btn-primary"
      >
        Continue to crypto payment
      </Link>
    </div>
  );
}
