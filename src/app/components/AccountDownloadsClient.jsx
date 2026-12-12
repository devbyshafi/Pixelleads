"use client";

import Link from "next/link";
import { FiDownload } from "react-icons/fi";
import AccountList from "./AccountList";

export default function AccountDownloadsClient() {
  return (
    <AccountList resource="downloads">
      {(download) => (
        <article key={download.id} className="pl-panel">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="min-w-0">
              <h2 className="text-xl font-bold">{download.datasetTitle}</h2>
              <p className="mt-1 text-sm text-[color:var(--pl-quiet)]">{download.fileName}</p>
            </div>
            {download.accessUrl ? (
              <a href={download.accessUrl} className="btn btn-primary gap-2"><FiDownload aria-hidden="true" /> Download</a>
            ) : <Link className="pl-link" href="/contact">Get help with this download</Link>}
          </div>
          <p className="mt-5 border-t border-[color:var(--pl-line)] pt-4 text-sm text-[color:var(--pl-quiet)]">
            {download.downloadCount}/{download.maxDownloads} downloads used
            {download.accessExpiresAt && <> · Link expires <time dateTime={download.accessExpiresAt}>{new Date(download.accessExpiresAt).toLocaleString()}</time></>}
          </p>
        </article>
      )}
    </AccountList>
  );
}
