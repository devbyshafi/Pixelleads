// src/app/not-found.js — Custom 404 page with SEO metadata
// Retains users + passes link equity back to the site
import { Suspense } from "react";
import { MissingDatasetLink } from "./datasets/CatalogControls";
import Link from "next/link";

export const metadata = {
  title: "Page Not Found",
  description:
    "The page you're looking for doesn't exist or has been moved. Browse our datasets or return to the homepage.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <div className="w-full min-h-[60vh] flex items-center justify-center px-6">
      <div className="text-center max-w-lg space-y-8">
        {/* Error code */}
        <div className="relative">
          <span className="text-[10rem] font-black leading-none tracking-tighter text-[color:var(--brand-primary)]/10 select-none">
            404
          </span>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 rounded-full border-2 border-[color:var(--brand-primary)]/30 flex items-center justify-center">
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-[color:var(--brand-primary)]"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
                <path d="M8 11h6" />
              </svg>
            </div>
          </div>
        </div>

        {/* Message */}
        <div className="space-y-3">
          <h1 className="text-2xl md:text-3xl font-bold">
            Page not found
          </h1>
          <p className="text-[color:var(--muted)] text-base leading-relaxed">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
            Let&apos;s get you back on track.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5">
          <Suspense fallback={null}><MissingDatasetLink /></Suspense>
          <Link href="/datasets" className="btn btn-primary">Browse datasets</Link>
          <Link href="/" className="pl-link">Home</Link>
          <Link href="/contact" className="pl-link">Contact support</Link>
        </div>
      </div>
    </div>
  );
}
