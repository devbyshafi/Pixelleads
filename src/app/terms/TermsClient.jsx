import Link from "next/link";
import PolicyContents from "../components/PolicyContents";

const sections = [
  { id: "overview", title: "Overview" },
  { id: "use", title: "Use of Our Service" },
  { id: "accounts", title: "Accounts & Access" },
  { id: "license", title: "License & Restrictions" },
  { id: "purchases", title: "Purchases & Payments" },
  { id: "refunds", title: "Refund Policy" },
  { id: "data", title: "Data Accuracy & Responsibility" },
  { id: "intellectual", title: "Intellectual Property" },
  { id: "limitation", title: "Limitation of Liability" },
  { id: "termination", title: "Termination" },
  { id: "governing", title: "Governing Law" },
  { id: "changes", title: "Changes to Terms" },
  { id: "contact", title: "Contact" },
];

export default function TermsPage() {
  return (
    <div className="pl-page max-w-7xl">
      <h1>Terms & Conditions</h1>
      <p className="mt-4 max-w-3xl leading-relaxed text-[color:var(--pl-quiet)]">These Terms govern your use of PixelLeads services, products, and website (pixelleads.store). By accessing or purchasing from us, you agree to these Terms. If you’re accepting on behalf of a company, you confirm you have authority to bind that company to these Terms.</p>
      <div className="mt-8 grid gap-6 lg:grid-cols-[16rem_minmax(0,1fr)]">
        <PolicyContents sections={sections} relatedHref="/privacy" relatedTitle="Privacy policy" />
        <div className="pl-panel min-w-0 divide-y divide-[color:var(--pl-line)]">
          <article id="overview" tabIndex={-1} className="py-6 first:pt-0 last:pb-0">
            <h2 className="mb-2 text-xl font-bold">Overview</h2>
            <p className="leading-relaxed text-[color:var(--pl-quiet)]">
              PixelLeads (“we”, “us”, or “our”) provides downloadable business datasets and custom
              data services for legitimate B2B outreach and research. These Terms form a legally
              binding agreement between you (“Customer”) and PixelLeads regarding your use of our
              site, account, orders, and downloads.
            </p>
            <ul className="list-disc pl-5 mt-4 leading-relaxed text-[color:var(--pl-quiet)] space-y-2">
              <li><span className="text-[color:var(--text)] font-medium">Scope:</span> applies to all purchases, subscriptions, accounts, trials, and custom briefs.</li>
              <li><span className="text-[color:var(--text)] font-medium">Updates:</span> we may revise Terms; material changes will be highlighted on this page.</li>
              <li><span className="text-[color:var(--text)] font-medium">Conflicts:</span> if a written contract with PixelLeads conflicts with these Terms, that contract prevails.</li>
            </ul>
          </article>

          <article id="use" tabIndex={-1} className="py-6 first:pt-0 last:pb-0">
            <h2 className="mb-2 text-xl font-bold">Use of Our Service</h2>
            <p className="leading-relaxed text-[color:var(--pl-quiet)]">
              You agree to use PixelLeads responsibly and in compliance with all applicable laws. We do not
              permit abusive or illegal activity and may suspend access to protect the platform or third parties.
            </p>
            <div className="grid md:grid-cols-2 gap-4 mt-4">
              <div>
                <p className="text-xs uppercase tracking-wide text-[color:var(--pl-quiet)] mb-2">Allowed</p>
                <ul className="list-disc pl-5 leading-relaxed text-[color:var(--pl-quiet)] space-y-2">
                  <li>B2B prospecting, market research, lead scoring, and segmentation within your company.</li>
                  <li>Importing into your own CRM/marketing stack for lawful, opt-out compliant outreach.</li>
                  <li>Creating derived insights/analytics for internal use.</li>
                </ul>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-[color:var(--pl-quiet)] mb-2">Not Allowed</p>
                <ul className="list-disc pl-5 leading-relaxed text-[color:var(--pl-quiet)] space-y-2">
                  <li>Spam, harassment, scams, or unlawful discrimination.</li>
                  <li>Automated scraping of our files, directory brute force, or account sharing.</li>
                  <li>Resale/redistribution of raw data without a separate license.</li>
                </ul>
              </div>
            </div>
          </article>

          <article id="accounts" tabIndex={-1} className="py-6 first:pt-0 last:pb-0">
            <h2 className="mb-2 text-xl font-bold">Accounts & Access</h2>
            <p className="leading-relaxed text-[color:var(--pl-quiet)]">
              To place orders or download files you may need an account. You are responsible for all activity
              under your account and must keep credentials confidential.
            </p>
            <ul className="list-disc pl-5 mt-3 leading-relaxed text-[color:var(--pl-quiet)] space-y-2">
              <li>Use a strong, unique password and enable any additional security controls we provide.</li>
              <li>Notify us immediately if you suspect unauthorized access or a breach of security.</li>
              <li>We may require identity or company verification for large/custom orders.</li>
            </ul>
          </article>

          <article id="license" tabIndex={-1} className="py-6 first:pt-0 last:pb-0">
            <h2 className="mb-2 text-xl font-bold">License & Restrictions</h2>
            <p className="leading-relaxed text-[color:var(--pl-quiet)]">
              Upon purchase, you receive a non-exclusive, non-transferable license to use the dataset
              internally within your organization. Unless you obtain extended rights, you may not share
              files outside your company or include them in public products.
            </p>
            <ul className="list-disc pl-5 mt-3 leading-relaxed text-[color:var(--pl-quiet)] space-y-2">
              <li><span className="text-[color:var(--text)] font-medium">Permitted:</span> use by your employees/contractors for your company’s sales/marketing/research.</li>
              <li><span className="text-[color:var(--text)] font-medium">Restricted:</span> resell, rent, sublicense, publish raw records, or seed competing datasets.</li>
              <li>Contact us for OEM/Reseller or embedded use licenses.</li>
            </ul>
          </article>

          <article id="purchases" tabIndex={-1} className="py-6 first:pt-0 last:pb-0">
            <h2 className="mb-2 text-xl font-bold">Purchases & Payments</h2>
            <p className="leading-relaxed text-[color:var(--pl-quiet)]">
              Prices are shown in USD unless specified. Taxes may apply based on your billing region. We review crypto payment proof before releasing an order.
            </p>
            <div className="grid xl:grid-cols-3 gap-4 mt-3">
              {[
                {
                  title: "File delivery",
                  desc:
                    "After payment verification, we prepare your order. Check your order status page for download availability.",
                },
                {
                  title: "Invoices",
                  desc:
                    "Business invoices include company name, address, tax ID (if provided), product, quantity, and paid status. Contact support for edits.",
                },
                {
                  title: "Failed Payments",
                  desc:
                    "If a payment fails or is flagged for review, access may be paused until verification is complete to prevent fraud/chargebacks.",
                },
              ].map((c) => (
                <div
                  key={c.title}
                  className="rounded-xl border border-[color:var(--pl-line)] bg-[color:var(--pl-tint)] p-4"
                >
                  <div className="font-medium">{c.title}</div>
                  <p className="leading-relaxed text-[color:var(--pl-quiet)] mt-1">{c.desc}</p>
                </div>
              ))}
            </div>
          </article>

          <article id="refunds" tabIndex={-1} className="py-6 first:pt-0 last:pb-0">
            <h2 className="mb-2 text-xl font-bold">Refund Policy</h2>
            <p className="leading-relaxed text-[color:var(--pl-quiet)]">
              Because data becomes accessible immediately after purchase, refunds are limited. We aim to be fair
              and practical—our goal is your successful campaign.
            </p>
            <ul className="list-disc pl-5 mt-3 leading-relaxed text-[color:var(--pl-quiet)] space-y-2">
              <li><span className="text-[color:var(--text)] font-medium">Eligible:</span> corrupted files, duplicate purchases, download issues, or materially incorrect product listing.</li>
              <li><span className="text-[color:var(--text)] font-medium">Process:</span> contact support within 7 days; provide order ID and a brief description. We may offer replacement, complementing segments, or store credit.</li>
              <li><span className="text-[color:var(--text)] font-medium">Not Eligible:</span> results that vary by campaign, post-download change of mind, or misuse of data against these Terms.</li>
            </ul>
            <p className="leading-relaxed text-[color:var(--pl-quiet)] mt-3">
              See the dedicated <Link href="/refund" className="pl-link">Refund Policy</Link> for examples and edge cases.
            </p>
          </article>

          <article id="data" tabIndex={-1} className="py-6 first:pt-0 last:pb-0">
            <h2 className="mb-2 text-xl font-bold">Data Accuracy & Responsibility</h2>
            <p className="leading-relaxed text-[color:var(--pl-quiet)]">
              We run validations (syntax, MX checks, de-duplication, role filters) and frequent spot QA.
              However, no dataset is perfect—businesses change, domains expire, people move roles.
            </p>
            <ul className="list-disc pl-5 mt-3 leading-relaxed text-[color:var(--pl-quiet)] space-y-2">
              <li>Performance varies by message, offer, timing, deliverability stack, and targeting quality.</li>
              <li>You are responsible for lawful usage and honoring opt-outs/unsubscribe requests.</li>
              <li>Where required, you must run your own compliance screening (e.g., GDPR/PDPA/CAN-SPAM).</li>
            </ul>
          </article>

          <article id="intellectual" tabIndex={-1} className="py-6 first:pt-0 last:pb-0">
            <h2 className="mb-2 text-xl font-bold">Intellectual Property</h2>
            <p className="leading-relaxed text-[color:var(--pl-quiet)]">
              The website, brand assets, content, and compiled datasets are protected by intellectual property
              laws. You may not copy site design or repackage our data as a competing product.
            </p>
            <ul className="list-disc pl-5 mt-3 leading-relaxed text-[color:var(--pl-quiet)] space-y-2">
              <li>Logos, trademarks, and artwork remain the property of their respective owners.</li>
              <li>We grant no rights except those expressly stated in these Terms or a written license.</li>
            </ul>
          </article>

          <article id="limitation" tabIndex={-1} className="py-6 first:pt-0 last:pb-0">
            <h2 className="mb-2 text-xl font-bold">Limitation of Liability</h2>
            <p className="leading-relaxed text-[color:var(--pl-quiet)]">
              To the maximum extent permitted by law, PixelLeads will not be liable for indirect, incidental,
              special, consequential, or punitive damages, or any loss of profits, data, or goodwill, even if we
              have been advised of the possibility of such damages.
            </p>
            <p className="leading-relaxed text-[color:var(--pl-quiet)] mt-3">
              In any case, our aggregate liability relating to a specific order will not exceed the amount you
              paid for that order.
            </p>
          </article>

          <article id="termination" tabIndex={-1} className="py-6 first:pt-0 last:pb-0">
            <h2 className="mb-2 text-xl font-bold">Termination</h2>
            <p className="leading-relaxed text-[color:var(--pl-quiet)]">
              We may suspend or terminate accounts that violate these Terms, engage in abuse, or present risk
              to the platform or third parties. If terminated for cause, your license to any downloaded data is
              revoked and you must delete local copies.
            </p>
          </article>

          <article id="governing" tabIndex={-1} className="py-6 first:pt-0 last:pb-0">
            <h2 className="mb-2 text-xl font-bold">Governing Law</h2>
            <p className="leading-relaxed text-[color:var(--pl-quiet)]">
              These Terms are governed by the laws of Malaysia (unless a different jurisdiction is specified in
              an order form or separate agreement). Venue and jurisdiction shall lie with the appropriate courts.
            </p>
          </article>

          <article id="changes" tabIndex={-1} className="py-6 first:pt-0 last:pb-0">
            <h2 className="mb-2 text-xl font-bold">Changes to Terms</h2>
            <p className="leading-relaxed text-[color:var(--pl-quiet)]">
              We may revise these Terms to reflect feature updates, legal requirements, or operational needs.
              Continued use after an update constitutes acceptance. Material changes will be summarized at the top
              of this page.
            </p>
          </article>

          <article id="contact" tabIndex={-1} className="py-6 first:pt-0 last:pb-0">
            <h2 className="mb-2 text-xl font-bold">Contact</h2>
            <p className="leading-relaxed text-[color:var(--pl-quiet)]">
              Questions regarding these Terms?
              Email{" "}
              <a href="mailto:support@pixelleads.store" className="pl-link">
                support@pixelleads.store
              </a>{" "}
              or WhatsApp{" "}
              <a
                href="https://wa.me/17794296171?text=Hi%20Pixelleads%2C%20I%27m%20interested%20in%20lead%20data%20and%20custom%20dataset%20support.%20Can%20you%20help%20me%3F"
                target="_blank"
                rel="noreferrer"
                className="pl-link"
              >
                +1 (779) 429-6171
              </a>.
            </p>
          </article>
        </div>
      </div>
    </div>
  );
}
