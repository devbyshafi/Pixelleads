import PolicyContents from "../components/PolicyContents";

const sections = [
  { id: "intro", title: "Introduction" },
  { id: "data-we-collect", title: "Data We Collect" },
  { id: "how-we-use", title: "How We Use Data" },
  { id: "legal-basis", title: "Legal Basis" },
  { id: "cookies", title: "Cookies & Analytics" },
  { id: "emails", title: "Emails & Communications" },
  { id: "sharing", title: "Sharing with Third Parties" },
  { id: "retention", title: "Data Retention" },
  { id: "security", title: "Security" },
  { id: "your-rights", title: "Your Rights" },
  { id: "intl", title: "International Transfers" },
  { id: "children", title: "Children’s Privacy" },
  { id: "dns", title: "Do Not Sell / Share" },
  { id: "requests", title: "Access/Deletion Requests" },
  { id: "changes", title: "Changes to this Policy" },
  { id: "contact", title: "Contact Us" },
];

export default function PrivacyPage() {
  return (
    <div className="pl-page max-w-7xl">
      <h1>Privacy Policy</h1>
      <p className="mt-4 max-w-3xl leading-relaxed text-[color:var(--pl-quiet)]">This policy explains what information PixelLeads collects, how we use it, and your choices. It applies to pixelleads.store and related services.</p>
      <div className="mt-8 grid gap-6 lg:grid-cols-[16rem_minmax(0,1fr)]">
        <PolicyContents sections={sections} relatedHref="/terms" relatedTitle="Terms" />
        <div className="pl-panel min-w-0 divide-y divide-[color:var(--pl-line)]">
          <article id="intro" tabIndex={-1} className="py-6 first:pt-0 last:pb-0">
            <p className="text-[color:var(--pl-quiet)]">
              We respect your privacy. We collect only what is needed to operate our site, process
              orders, prevent abuse, and provide support. By using our services, you agree to the
              collection and use of information in accordance with this policy.
            </p>
          </article>

          <article id="data-we-collect" tabIndex={-1} className="py-6 first:pt-0 last:pb-0">
            <h2 className="mb-2 text-xl font-bold">Data We Collect</h2>
            <ul className="list-disc pl-5 mt-3 leading-relaxed text-[color:var(--pl-quiet)] space-y-2">
              <li><span className="text-[color:var(--text)] font-medium">Account:</span> name, email, password hash, company details.</li>
              <li><span className="text-[color:var(--text)] font-medium">Orders:</span> purchased packs, download history, invoices.</li>
              <li><span className="text-[color:var(--text)] font-medium">Payments:</span> we store the payment screenshot, selected coin and network, order amount, review status and any transaction reference you provide.</li>
              <li><span className="text-[color:var(--text)] font-medium">Support:</span> messages, tickets, attachments.</li>
              <li><span className="text-[color:var(--text)] font-medium">Technical:</span> hashed or truncated network identifiers, device/browser labels, pages visited, referrer, first-party analytics cookies, and basic traffic analytics.</li>
            </ul>
          </article>

          <article id="how-we-use" tabIndex={-1} className="py-6 first:pt-0 last:pb-0">
            <h2 className="mb-2 text-xl font-bold">How We Use Data</h2>
            <ul className="list-disc pl-5 mt-3 leading-relaxed text-[color:var(--pl-quiet)] space-y-2">
              <li>Provide and improve the catalog, downloads, and account features.</li>
              <li>Review payment proof and provide files when orders are ready.</li>
              <li>Detect fraud/abuse and enforce licensing and terms.</li>
              <li>Offer support, order confirmations, and service messages.</li>
              <li>Send optional product updates or offers (you can unsubscribe anytime).</li>
            </ul>
          </article>

          <article id="legal-basis" tabIndex={-1} className="py-6 first:pt-0 last:pb-0">
            <h2 className="mb-2 text-xl font-bold">Legal Basis</h2>
            <p className="leading-relaxed text-[color:var(--pl-quiet)] mt-3">
              Where applicable (e.g., GDPR), we process data under: performance of a contract
              (fulfilling orders/support), legitimate interests (site security, product improvement),
              legal obligations (tax/accounting), and consent (marketing emails, certain cookies).
            </p>
          </article>

          <article id="cookies" tabIndex={-1} className="py-6 first:pt-0 last:pb-0">
            <h2 className="mb-2 text-xl font-bold">Cookies & Analytics</h2>
            <p className="leading-relaxed text-[color:var(--pl-quiet)] mt-3">
              We use essential cookies for sign-in, cart, checkout, and downloads. Optional first-party
              analytics cookies help us understand public page traffic, live visitor counts, top pages,
              and referrers. If you allow analytics, we store a visitor identifier and session identifier.
              We only link analytics to your email when you log in, check out, or submit a Pixelleads form.
              You can change your choice at any time using Analytics preferences in the footer.
            </p>
          </article>

          <article id="emails" tabIndex={-1} className="py-6 first:pt-0 last:pb-0">
            <h2 className="mb-2 text-xl font-bold">Emails & Communications</h2>
            <p className="leading-relaxed text-[color:var(--pl-quiet)] mt-3">
              We send transactional emails (receipts, downloads, support replies). Marketing emails are
              optional—each message includes an unsubscribe link. We may also message you about important
              policy or security updates.
            </p>
          </article>

          <article id="sharing" tabIndex={-1} className="py-6 first:pt-0 last:pb-0">
            <h2 className="mb-2 text-xl font-bold">Sharing with Third Parties</h2>
            <p className="leading-relaxed text-[color:var(--pl-quiet)] mt-3">
              We share data with trusted processors strictly to operate the service: payment gateways,
              cloud storage/CDN, analytics, email providers, anti-abuse tools, and customer support software.
              We do not sell personal information.
            </p>
          </article>

          <article id="retention" tabIndex={-1} className="py-6 first:pt-0 last:pb-0">
            <h2 className="mb-2 text-xl font-bold">Data Retention</h2>
            <p className="leading-relaxed text-[color:var(--pl-quiet)] mt-3">
              Account and order records are kept while your account is active and as required by law.
              Traffic analytics may be retained for long-term operational reporting, while raw sensitive
              identifiers are minimized. We delete or anonymize data when it is no longer needed or when
              required by law.
            </p>
          </article>

          <article id="security" tabIndex={-1} className="py-6 first:pt-0 last:pb-0">
            <h2 className="mb-2 text-xl font-bold">Security</h2>
            <p className="leading-relaxed text-[color:var(--pl-quiet)] mt-3">
              We use modern security practices, HTTPS, access controls, backups, and monitoring. No method
              is 100% secure; please use strong passwords and keep your credentials confidential.
            </p>
          </article>

          <article id="your-rights" tabIndex={-1} className="py-6 first:pt-0 last:pb-0">
            <h2 className="mb-2 text-xl font-bold">Your Rights</h2>
            <p className="leading-relaxed text-[color:var(--pl-quiet)] mt-3">
              Depending on your region, you may request access, correction, deletion, portability,
              restriction, or objection to processing. You can also withdraw consent where relied upon.
            </p>
          </article>

          <article id="intl" tabIndex={-1} className="py-6 first:pt-0 last:pb-0">
            <h2 className="mb-2 text-xl font-bold">International Transfers</h2>
            <p className="leading-relaxed text-[color:var(--pl-quiet)] mt-3">
              We may process data in countries different from yours. Where required, we use safeguards
              like standard contractual clauses with our processors.
            </p>
          </article>

          <article id="children" tabIndex={-1} className="py-6 first:pt-0 last:pb-0">
            <h2 className="mb-2 text-xl font-bold">Children’s Privacy</h2>
            <p className="leading-relaxed text-[color:var(--pl-quiet)] mt-3">
              Our services are not directed to children under 13 (or the age required in your region).
              We do not knowingly collect their data. If you believe a child provided data, contact us.
            </p>
          </article>

          <article id="dns" tabIndex={-1} className="py-6 first:pt-0 last:pb-0">
            <h2 className="mb-2 text-xl font-bold">Do Not Sell / Share</h2>
            <p className="leading-relaxed text-[color:var(--pl-quiet)] mt-3">
              We do not sell personal information. Where “share” is defined under local law for targeted
              advertising, you may opt out via cookie preferences or by emailing us.
            </p>
          </article>

          <article id="requests" tabIndex={-1} className="py-6 first:pt-0 last:pb-0">
            <h2 className="mb-2 text-xl font-bold">Access/Deletion Requests</h2>
            <p className="leading-relaxed text-[color:var(--pl-quiet)] mt-3">
              To exercise your rights, email{" "}
              <a href="mailto:support@pixelleads.store" className="pl-link">
                support@pixelleads.store
              </a>. We will verify your request and respond within applicable timelines.
            </p>
          </article>

          <article id="changes" tabIndex={-1} className="py-6 first:pt-0 last:pb-0">
            <h2 className="mb-2 text-xl font-bold">Changes to this Policy</h2>
            <p className="leading-relaxed text-[color:var(--pl-quiet)] mt-3">
              We may update this policy to reflect changes to our practices or legal requirements.
              Significant changes will be highlighted on this page.
            </p>
          </article>

          <article id="contact" tabIndex={-1} className="py-6 first:pt-0 last:pb-0">
            <h2 className="mb-2 text-xl font-bold">Contact Us</h2>
            <p className="leading-relaxed text-[color:var(--pl-quiet)] mt-3">
              Questions about this policy? Email{" "}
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
