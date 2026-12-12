# Pixelleads marketplace update

This is a local PC implementation. Start the app with `npm run dev` and the local worker with `node --env-file=.env src/worker/index.mjs`. The local database has the migration `20261213171000_marketplace` applied. No production changes were made.

## What to review

- [Catalog](http://localhost:3000/datasets) and [Explore](http://localhost:3000/explore). The 296 published listings have unique display names and descriptions. The generated copy uses public headings and sample counts. It does not certify the age, accuracy or size of the full file.
- [Catalog management](http://localhost:3000/admin/datasets) and [Pricing](http://localhost:3000/admin/pricing). Review inferred labels and dates before treating them as verified. Eight ambiguous listings were left without a country. Grouping uses existing titles and labels when explicit values are missing. No verification dates were invented.
- [Admin preview](../.design/Pixelleads-marketplace-admin.html) shows screenshots from an isolated test store. The numbers and wallets in this preview are synthetic.
- [Sales](http://localhost:3000/admin/insights), [alerts](http://localhost:3000/admin/activity) and [support](http://localhost:3000/admin/support) are available to authorized staff. Incoming email replies still go to the configured mailbox. Staff handle refunds manually.

## Checklist

| Items | What changed |
| --- | --- |
| 01–02, 05–06 | Category suggestions, explanatory copy, readable public titles, original URLs and independent price groups. All 888 original quantities and amounts matched after migration. |
| 03–04, 08–11 | Word order, punctuation, spelling, country aliases, autocomplete, filters and dedicated country and industry pages. |
| 07 | The release check and admin alerts report missing wallets. The local database has no active payment methods. No address was invented. |
| 12–15 | Compare up to three datasets. Up to 40 saved and 12 recent listings persist on the current browser. Related datasets use market, industry and audience. |
| 16–17 | Staff can record a verification date. Sample structure, coverage caveats and the order quantity remain separate. |
| 18–20 | Cart prices are recalculated by the server. Signed-in customers can review fulfilled purchases. Reviews require moderation. Empty searches carry over to custom requests. |
| 21–24 | Autocomplete, card field summaries and hover effects, full-screen masked tables and a clickable world map with a matching list. |
| 25–30 | Scoped loading placeholders, checkout progress, order tracking, action feedback, the mobile menu and brief transitions. Reduced-motion preferences are respected. |
| 31–35, 42 | Edit metadata, approve suggestions, upload multiple files, review incomplete entries, set category-wide tiers and pin six homepage listings. Prices are editable by owners, admins and finance staff. |
| 36–40 | Quote drafting and approval, support and refund conversations, campaigns, opt-outs, admin alerts, review moderation and recorded staff actions. |
| 41, 43–45 | CSV export, UTC revenue by day, month and year, search misses and a consent-based conversion report. Purchases use the most recent matching checkout within the 24 hours before an order. Reports are estimates when visitors decline tracking or use multiple devices. |
| 46–48 | Optional Ethereum mainnet lookup on proof review. Staff retain approval. Time-limited payment instructions, order progress, printable HTML invoices and receipts. |
| 49–52 | Transactional mail, password recovery and quote checkout. Exact matching full files can be delivered after payment verification. Staff prepare unmatched items. Samples never substitute for purchased data. |
| 53–56 | Listing metadata, collection routes, sitemap, Dataset, Product and BreadcrumbList schemas, and listing-specific social preview images. |
| 57–60 | Catalog metadata caching with database revision checks, application error counts, verified development backups and automated release checks. |

## Operations

- `npm run check:catalog` reports local readiness. `npm run check:release` runs lint, isolated tests, build, packaging checks and the strict setup checks. It never deploys. The strict command exits nonzero in this environment because the wallet is absent and delivery of real email is disabled.
- The local worker checks hourly and creates a database backup once per Dhaka calendar day while running. Windows uses PostgreSQL tools in WSL. Each backup is restored in a temporary cluster and queried before being marked verified. Run `npm run backup:verified` to take an additional backup. The default directory is `%USERPROFILE%\Pixelleads Backups`. Set `PIXELLEADS_LOCAL_BACKUP=off` to disable the automatic local check. No old backups are removed. This backs up PostgreSQL only. Store uploaded files separately.
- `npm run catalog:enrich` previews missing display data. `npm run catalog:enrich -- --apply` fills missing entries on the local database. It preserves URLs, custom descriptions, assigned prices and verification dates. The local copy is already populated.
- [Customer communications](customer-communications.md) covers preview mode, the queue and provider configuration. No live email or payment was sent in testing. Optional `PIXELLEADS_ETHEREUM_RPC_URL` takes an HTTPS endpoint. Other networks keep manual review. Recheck the real wallet, network, delivery files, mail provider and worker in the deployment environment before accepting live orders.
- For a future publish, preserve the live database, uploads and server configuration. Use a backup, apply the included migration to the target database and review its own catalog. Local enriched data and test accounts are not deployment artifacts. No deployment or server backup schedule was configured here.

## Design and assets

The search-first hero, Pine newsletter, shared cards and green storefront palette follow the owner's existing selections. Map paths were generated from [Natural Earth country outlines](https://github.com/nvkelso/natural-earth-vector/tree/master/geojson) under its [public domain terms](https://www.naturalearthdata.com/about/terms-of-use/). The list also covers smaller markets that have no separate shape at this scale. Flag artwork comes from [flag-icons 7.3.2](https://github.com/lipis/flag-icons) with its license at `public/flags/LICENSE`.
