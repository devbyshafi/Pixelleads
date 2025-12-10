"use client";

import { useMemo } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Sidebar from "../components/Sidebar";

/* Animation helper – matches your home page */
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay },
  viewport: { once: true, amount: 0.2 },
});

export default function PrivacyPage() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const sections = useMemo(
    () => [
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
    ],
    []
  );

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text)] transition-colors">
      {/* top progress bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 h-[3px] origin-left bg-teal-400/80 z-[100]"
      />

      <Navbar />

      {/* Body grid: Sidebar + Content */}
      <div className="lg:grid lg:grid-cols-[240px_1fr]">
        <Sidebar />

        {/* Content */}
        <div className="w-full">
          {/* Header */}
          <section className="max-w-8xl mx-auto px-6 md:px-10 pt-6 md:pt-8 pb-4">
            <div className="rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-6 md:p-8 transition-colors">
              <motion.h1 {...fadeUp()} className="text-3xl md:text-5xl font-extrabold tracking-tight">
                Privacy <span className="text-teal-400">Policy</span>
              </motion.h1>
              <motion.p {...fadeUp(0.05)} className="text-[color:var(--muted)] mt-3">
                This policy explains what information PixelLeads collects, how we use it, and your choices.
                It applies to pixelleads.store and related services.
              </motion.p>
              <motion.p {...fadeUp(0.07)} className="text-xs text-[color:var(--muted)] mt-3">
                Last updated: {new Date().toLocaleDateString()}
              </motion.p>
            </div>
          </section>

          {/* Body + TOC */}
          <section className="max-w-8xl mx-auto px-6 md:px-10 pb-24">
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Sticky TOC */}
              <motion.aside
                {...fadeUp(0.02)}
                className="rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-6 transition-colors h-max lg:sticky lg:top-24"
              >
                <h2 className="font-semibold">On this page</h2>
                <nav className="mt-3 space-y-2 text-sm">
                  {sections.map((s) => (
                    <a
                      key={s.id}
                      href={`#${s.id}`}
                      className="block text-[color:var(--muted)] hover:text-teal-400"
                    >
                      {s.title}
                    </a>
                  ))}
                </nav>
                <div className="h-px my-5 bg-[color:var(--divider)]" />
                <p className="text-sm text-[color:var(--muted)]">
                  Also see our{" "}
                  <a href="/terms" className="text-teal-400 underline">Terms</a> and{" "}
                  <a href="/refund" className="text-teal-400 underline">Refund Policy</a>.
                </p>
              </motion.aside>

              {/* Main content */}
              <div className="lg:col-span-2 space-y-6">
                <motion.article
                  id="intro"
                  {...fadeUp(0.03)}
                  className="rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-6 md:p-7 transition-colors"
                >
                  <p className="text-[color:var(--muted)]">
                    We respect your privacy. We collect only what is needed to operate our site, process
                    orders, prevent abuse, and provide support. By using our services, you agree to the
                    collection and use of information in accordance with this policy.
                  </p>
                </motion.article>

                <motion.article
                  id="data-we-collect"
                  {...fadeUp(0.04)}
                  className="rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-6 md:p-7"
                >
                  <h3 className="font-semibold">Data We Collect</h3>
                  <ul className="list-disc pl-5 mt-3 text-sm text-[color:var(--muted)] space-y-2">
                    <li><span className="text-[color:var(--text)] font-medium">Account:</span> name, email, password hash, company details.</li>
                    <li><span className="text-[color:var(--text)] font-medium">Orders:</span> purchased packs, download history, invoices.</li>
                    <li><span className="text-[color:var(--text)] font-medium">Payments:</span> handled by our payment processor; we receive status and last-4/card type but not full card data.</li>
                    <li><span className="text-[color:var(--text)] font-medium">Support:</span> messages, tickets, attachments.</li>
                    <li><span className="text-[color:var(--text)] font-medium">Technical:</span> IP, device/browser, pages visited, referrer, cookies, and basic analytics.</li>
                  </ul>
                </motion.article>

                <motion.article
                  id="how-we-use"
                  {...fadeUp(0.05)}
                  className="rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-6 md:p-7"
                >
                  <h3 className="font-semibold">How We Use Data</h3>
                  <ul className="list-disc pl-5 mt-3 text-sm text-[color:var(--muted)] space-y-2">
                    <li>Provide and improve the catalog, downloads, and account features.</li>
                    <li>Process payments and deliver files instantly after purchase.</li>
                    <li>Detect fraud/abuse and enforce licensing and terms.</li>
                    <li>Offer support, order confirmations, and service messages.</li>
                    <li>Send optional product updates or offers (you can unsubscribe anytime).</li>
                  </ul>
                </motion.article>

                <motion.article
                  id="legal-basis"
                  {...fadeUp(0.06)}
                  className="rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-6 md:p-7"
                >
                  <h3 className="font-semibold">Legal Basis</h3>
                  <p className="text-sm text-[color:var(--muted)] mt-3">
                    Where applicable (e.g., GDPR), we process data under: performance of a contract
                    (fulfilling orders/support), legitimate interests (site security, product improvement),
                    legal obligations (tax/accounting), and consent (marketing emails, certain cookies).
                  </p>
                </motion.article>

                <motion.article
                  id="cookies"
                  {...fadeUp(0.07)}
                  className="rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-6 md:p-7"
                >
                  <h3 className="font-semibold">Cookies & Analytics</h3>
                  <p className="text-sm text-[color:var(--muted)] mt-3">
                    We use essential cookies for sign-in, cart, and downloads. Optional analytics cookies
                    help us understand traffic and improve UX. You can control cookies in your browser or
                    via our banner (where shown).
                  </p>
                </motion.article>

                <motion.article
                  id="emails"
                  {...fadeUp(0.08)}
                  className="rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-6 md:p-7"
                >
                  <h3 className="font-semibold">Emails & Communications</h3>
                  <p className="text-sm text-[color:var(--muted)] mt-3">
                    We send transactional emails (receipts, downloads, support replies). Marketing emails are
                    optional—each message includes an unsubscribe link. We may also message you about important
                    policy or security updates.
                  </p>
                </motion.article>

                <motion.article
                  id="sharing"
                  {...fadeUp(0.09)}
                  className="rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-6 md:p-7"
                >
                  <h3 className="font-semibold">Sharing with Third Parties</h3>
                  <p className="text-sm text-[color:var(--muted)] mt-3">
                    We share data with trusted processors strictly to operate the service: payment gateways,
                    cloud storage/CDN, analytics, email providers, anti-abuse tools, and customer support software.
                    We do not sell personal information.
                  </p>
                </motion.article>

                <motion.article
                  id="retention"
                  {...fadeUp(0.1)}
                  className="rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-6 md:p-7"
                >
                  <h3 className="font-semibold">Data Retention</h3>
                  <p className="text-sm text-[color:var(--muted)] mt-3">
                    Account and order records are kept while your account is active and as required by law.
                    Analytics data is retained for a limited period. We delete or anonymize data when it is
                    no longer needed.
                  </p>
                </motion.article>

                <motion.article
                  id="security"
                  {...fadeUp(0.11)}
                  className="rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-6 md:p-7"
                >
                  <h3 className="font-semibold">Security</h3>
                  <p className="text-sm text-[color:var(--muted)] mt-3">
                    We use modern security practices, HTTPS, access controls, backups, and monitoring. No method
                    is 100% secure; please use strong passwords and keep your credentials confidential.
                  </p>
                </motion.article>

                <motion.article
                  id="your-rights"
                  {...fadeUp(0.12)}
                  className="rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-6 md:p-7"
                >
                  <h3 className="font-semibold">Your Rights</h3>
                  <p className="text-sm text-[color:var(--muted)] mt-3">
                    Depending on your region, you may request access, correction, deletion, portability,
                    restriction, or objection to processing. You can also withdraw consent where relied upon.
                  </p>
                </motion.article>

                <motion.article
                  id="intl"
                  {...fadeUp(0.13)}
                  className="rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-6 md:p-7"
                >
                  <h3 className="font-semibold">International Transfers</h3>
                  <p className="text-sm text-[color:var(--muted)] mt-3">
                    We may process data in countries different from yours. Where required, we use safeguards
                    like standard contractual clauses with our processors.
                  </p>
                </motion.article>

                <motion.article
                  id="children"
                  {...fadeUp(0.14)}
                  className="rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-6 md:p-7"
                >
                  <h3 className="font-semibold">Children’s Privacy</h3>
                  <p className="text-sm text-[color:var(--muted)] mt-3">
                    Our services are not directed to children under 13 (or the age required in your region).
                    We do not knowingly collect their data. If you believe a child provided data, contact us.
                  </p>
                </motion.article>

                <motion.article
                  id="dns"
                  {...fadeUp(0.15)}
                  className="rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-6 md:p-7"
                >
                  <h3 className="font-semibold">Do Not Sell / Share</h3>
                  <p className="text-sm text-[color:var(--muted)] mt-3">
                    We do not sell personal information. Where “share” is defined under local law for targeted
                    advertising, you may opt out via cookie preferences or by emailing us.
                  </p>
                </motion.article>

                <motion.article
                  id="requests"
                  {...fadeUp(0.16)}
                  className="rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-6 md:p-7"
                >
                  <h3 className="font-semibold">Access/Deletion Requests</h3>
                  <p className="text-sm text-[color:var(--muted)] mt-3">
                    To exercise your rights, email{" "}
                    <a href="mailto:support@pixelleads.store" className="text-teal-400 underline">
                      support@pixelleads.store
                    </a>. We will verify your request and respond within applicable timelines.
                  </p>
                </motion.article>

                <motion.article
                  id="changes"
                  {...fadeUp(0.17)}
                  className="rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-6 md:p-7"
                >
                  <h3 className="font-semibold">Changes to this Policy</h3>
                  <p className="text-sm text-[color:var(--muted)] mt-3">
                    We may update this policy to reflect changes to our practices or legal requirements.
                    Significant changes will be highlighted on this page.
                  </p>
                </motion.article>

                <motion.article
                  id="contact"
                  {...fadeUp(0.18)}
                  className="rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-6 md:p-7"
                >
                  <h3 className="font-semibold">Contact Us</h3>
                  <p className="text-sm text-[color:var(--muted)] mt-3">
                    Questions about this policy? Email{" "}
                    <a href="mailto:support@pixelleads.store" className="text-teal-400 underline">
                      support@pixelleads.store
                    </a>{" "}
                    or WhatsApp{" "}
                    <a
                      href="https://wa.me/+601112907182?text=Hi, I'm looking for leads. Are you available?"
                      target="_blank"
                      rel="noreferrer"
                      className="text-teal-400 underline"
                    >
                      +60 1112 907 182
                    </a>.
                  </p>
                </motion.article>
              </div>
            </div>
          </section>

          <div className="h-10 md:h-0" />
        </div>
      </div>

      <Footer />
    </main>
  );
}
