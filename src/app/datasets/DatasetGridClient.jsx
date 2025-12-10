"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const gridStagger = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { staggerChildren: 0.06, delayChildren: 0.05 },
  },
};

const cardVariant = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

const IconDownload = (p) => (
  <svg viewBox="0 0 24 24" width="18" height="18" {...p}>
    <path
      d="M12 3v12m0 0l-4-4m4 4l4-4M4 21h16"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);

const IconTag = (p) => (
  <svg viewBox="0 0 24 24" width="16" height="16" {...p}>
    <path
      d="M20 12l-8 8-9-9V3h8z"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      strokeLinejoin="round"
    />
    <circle cx="7" cy="7" r="1.5" fill="currentColor" />
  </svg>
);

const IconClock = (p) => (
  <svg viewBox="0 0 24 24" width="18" height="18" {...p}>
    <circle
      cx="12"
      cy="12"
      r="9"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
    />
    <path
      d="M12 7v5l3 2"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);

const IconPrice = (p) => (
  <svg viewBox="0 0 24 24" width="18" height="18" {...p}>
    <path
      d="M12 1v22M7 6h8a4 4 0 0 1 0 8H9a4 4 0 0 0 0 8h8"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);

export default function DatasetGridClient({ items = [] }) {
  return (
    <motion.div
      variants={gridStagger}
      initial="hidden"
      animate="show"
      className="grid gap-7 md:grid-cols-2 lg:grid-cols-3"
    >
      {items.map((ds) => (
        <motion.article
          key={ds.slug}
          variants={cardVariant}
          whileHover={{
            y: -8,
            scale: 1.02,
            rotateX: 1.5,
            rotateY: -1.5,
            transition: { type: "spring", stiffness: 220, damping: 18 },
          }}
          whileTap={{ scale: 0.99, y: 0 }}
          style={{ transformPerspective: 900 }}
          className="group relative flex min-h-[380px] flex-col rounded-3xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] overflow-hidden transition-colors shadow-[0_18px_48px_rgba(0,0,0,0.22)] hover:border-[color:var(--brand-primary)]/80"
        >
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            animate={{
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            style={{
              backgroundImage:
                "radial-gradient(circle at 20% 20%, rgba(124,209,190,0.14), transparent 32%), radial-gradient(circle at 80% 20%, rgba(56,189,248,0.12), transparent 32%), linear-gradient(135deg, rgba(124,209,190,0.15), rgba(56,189,248,0.08), transparent)",
              backgroundSize: "200% 200%",
            }}
          />
          <div className="w-full h-32 bg-gradient-to-br from-emerald-200 via-teal-200 to-indigo-300 dark:from-emerald-900/80 dark:via-teal-900/80 dark:to-indigo-900/85" />

          <div className="p-6 md:p-7 flex-1 flex flex-col gap-5">
            <div>
              <Link
                href={`/datasets/${encodeURIComponent(ds.slug)}`}
                className="inline-flex items-center gap-2 hover:underline"
              >
                <h2 className="text-lg font-semibold">{ds.title}</h2>
              </Link>
              <p className="mt-1 text-xs text-[color:var(--muted)]">
                File: {ds.fileName}
              </p>
              {ds.description && (
                <p className="mt-1 text-sm text-[color:var(--muted)]">
                  {ds.description}
                </p>
              )}
            </div>

            {ds.tags && ds.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {ds.tags.map((t, i) => (
                  <span
                    key={`${t}-${i}`}
                    className="inline-flex items-center gap-1 rounded-full border px-3 py-1 text-[11px] leading-5 bg-[color:var(--panel)]"
                  >
                    <IconTag />
                    {t}
                  </span>
                ))}
              </div>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
              <div className="flex items-center gap-2">
                <IconClock className="text-[color:var(--primary,#b7d1c7)]" />
                <div>
                  <div className="text-[color:var(--muted)] text-xs">
                    File updated
                  </div>
                  <div className="font-semibold">{ds.updatedLabel}</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <IconPrice className="text-[color:var(--primary,#b7d1c7)]" />
                <div>
                  <div className="text-[color:var(--muted)] text-xs">Price</div>
                  <div className="font-semibold">{ds.priceLabel}</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="text-[color:var(--muted)] text-xs">Format</div>
                <div className="font-semibold">{ds.fileExt || "XLSX"}</div>
              </div>

              <div className="flex items-center gap-2">
                <div className="text-[color:var(--muted)] text-xs">Size</div>
                <div className="font-semibold">{ds.fileSizeLabel}</div>
              </div>
            </div>

            <p className="text-xs text-[color:var(--muted)]">
              Preview is from the sample file; full dataset is delivered
              instantly after checkout.
            </p>

            <div className="mt-auto space-y-3 pt-2 border-t border-[color:var(--divider)]/30">
              <div className="flex gap-3">
                <Link
                  href={`/datasets/${encodeURIComponent(ds.slug)}?preview=1`}
                  className="flex-1 inline-flex items-center justify-center rounded-full bg-[color:var(--brand-primary)] text-sm font-semibold text-white py-3 hover:bg-[color:var(--brand-primary-hover)]"
                >
                  Preview
                </Link>
                <Link
                  href={`/checkout?slug=${encodeURIComponent(ds.slug)}`}
                  className="inline-flex items-center justify-center rounded-full border border-[color:var(--card-border)] px-5 text-sm font-semibold"
                >
                  Buy
                </Link>
              </div>
              <a
                href={ds.sampleUrl}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold border border-[color:var(--card-border)] hover:border-[color:var(--brand-primary)]/70"
                download
              >
                <IconDownload />
                Download sample ({ds.fileExt || "XLSX"})
              </a>
            </div>
          </div>
        </motion.article>
      ))}

      {items.length === 0 && (
        <p className="text-sm text-[color:var(--muted)]">
          No datasets matched your filters. Try a different keyword or clear
          filters to see all datasets again.
        </p>
      )}
    </motion.div>
  );
}
