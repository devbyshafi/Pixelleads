"use client";

import { useMemo } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Sidebar from "../components/Sidebar";

/* Animation helper – same as other pages */
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay },
  viewport: { once: true, amount: 0.2 },
});

export default function TermsPage() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const sections = useMemo(
    () => [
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
    ],
    []
  );

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text)] transition-colors">
      {/* Progress bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 h-[3px] origin-left bg-teal-400/80 z-[100]"
      />

      <Navbar />

      {/* Body grid */}
      <div className="lg:grid lg:grid-cols-[240px_1fr]">
        <Sidebar />

        {/* Content */}
        <div className="w-full">
          {/* Header */}
          <section className="max-w-8xl mx-auto px-6 md:px-10 pt-6 md:pt-8 pb-4">
            <div className="rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-6 md:p-8 transition-colors">
              <motion.h1 {...fadeUp()} className="text-3xl md:text-5xl font-extrabold tracking-tight">
                Terms & <span className="text-teal-400">Conditions</span>
              </motion.h1>
              <motion.p {...fadeUp(0.05)} className="text-[color:var(--muted)] mt-3 max-w-3xl">
                These Terms govern your use of PixelLeads services, products, and website (pixelleads.store).
                By accessing or purchasing from us, you agree to these Terms. If you’re accepting on behalf of a
                company, you confirm you have authority to bind that company to these Terms.
              </motion.p>
              <motion.p {...fadeUp(0.07)} className="text-xs text-[color:var(--muted)] mt-3">
                Last updated: {new Date().toLocaleDateString()}
              </motion.p>
            </div>
          </section>

          {/* Content + TOC */}
          <section className="max-w-8xl mx-auto px-6 md:px-10 pb-24">
            <div className="grid lg:grid-cols-3 gap-6">
              {/* TOC */}
              <motion.aside
                {...fadeUp(0.02)}
                className="rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-6 transition-colors h-max lg:sticky lg:top-24"
              >
                <h2 className="font-semibold">Table of Contents</h2>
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
                  <a href="/privacy" className="text-teal-400 underline">Privacy Policy</a> and{" "}
                  <a href="/refund" className="text-teal-400 underline">Refund Policy</a>.
                </p>
              </motion.aside>

              {/* Articles */}
              <div className="lg:col-span-2 space-y-6">
                {/* OVERVIEW */}
                <motion.article
                  id="overview"
                  {...fadeUp(0.03)}
                  className="rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-0 md:p-0 overflow-hidden"
                >
                  <div className="grid md:grid-cols-2 gap-0">
                    <div className="p-6 md:p-7">
                      <h3 className="font-semibold mb-2">Overview</h3>
                      <p className="text-sm text-[color:var(--muted)]">
                        PixelLeads (“we”, “us”, or “our”) provides downloadable business datasets and custom
                        data services for legitimate B2B outreach and research. These Terms form a legally
                        binding agreement between you (“Customer”) and PixelLeads regarding your use of our
                        site, account, orders, and downloads.
                      </p>
                      <ul className="list-disc pl-5 mt-4 text-sm text-[color:var(--muted)] space-y-2">
                        <li><span className="text-[color:var(--text)] font-medium">Scope:</span> applies to all purchases, subscriptions, accounts, trials, and custom briefs.</li>
                        <li><span className="text-[color:var(--text)] font-medium">Updates:</span> we may revise Terms; material changes will be highlighted on this page.</li>
                        <li><span className="text-[color:var(--text)] font-medium">Conflicts:</span> if a written contract with PixelLeads conflicts with these Terms, that contract prevails.</li>
                      </ul>
                    </div>
                    <div className="relative min-h-[220px]">
                      <Image
                        src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1600&q=80"
                        alt="Data collaboration and compliance"
                        fill
                        sizes="(min-width:1024px) 50vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </motion.article>

                {/* USE OF SERVICE */}
                <motion.article id="use" {...fadeUp(0.04)} className="rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-6 md:p-7">
                  <h3 className="font-semibold mb-2">Use of Our Service</h3>
                  <p className="text-sm text-[color:var(--muted)]">
                    You agree to use PixelLeads responsibly and in compliance with all applicable laws. We do not
                    permit abusive or illegal activity and may suspend access to protect the platform or third parties.
                  </p>
                  <div className="grid md:grid-cols-2 gap-4 mt-4">
                    <div>
                      <p className="text-xs uppercase tracking-wide text-[color:var(--muted)] mb-2">Allowed</p>
                      <ul className="list-disc pl-5 text-sm text-[color:var(--muted)] space-y-2">
                        <li>B2B prospecting, market research, lead scoring, and segmentation within your company.</li>
                        <li>Importing into your own CRM/marketing stack for lawful, opt-out compliant outreach.</li>
                        <li>Creating derived insights/analytics for internal use.</li>
                      </ul>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wide text-[color:var(--muted)] mb-2">Not Allowed</p>
                      <ul className="list-disc pl-5 text-sm text-[color:var(--muted)] space-y-2">
                        <li>Spam, harassment, scams, or unlawful discrimination.</li>
                        <li>Automated scraping of our files, directory brute force, or account sharing.</li>
                        <li>Resale/redistribution of raw data without a separate license.</li>
                      </ul>
                    </div>
                  </div>
                </motion.article>

                {/* ACCOUNTS */}
                <motion.article id="accounts" {...fadeUp(0.05)} className="rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-6 md:p-7">
                  <h3 className="font-semibold mb-2">Accounts & Access</h3>
                  <p className="text-sm text-[color:var(--muted)]">
                    To place orders or download files you may need an account. You are responsible for all activity
                    under your account and must keep credentials confidential.
                  </p>
                  <ul className="list-disc pl-5 mt-3 text-sm text-[color:var(--muted)] space-y-2">
                    <li>Use a strong, unique password and enable any additional security controls we provide.</li>
                    <li>Notify us immediately if you suspect unauthorized access or a breach of security.</li>
                    <li>We may require identity or company verification for large/custom orders.</li>
                  </ul>
                </motion.article>

                {/* LICENSE */}
                <motion.article id="license" {...fadeUp(0.06)} className="rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-0 overflow-hidden">
                  <div className="grid md:grid-cols-2 gap-0">
                    <div className="relative min-h-[220px]">
                      <Image
                        src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80"
                        alt="License use illustration"
                        fill
                        sizes="(min-width:1024px) 50vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="p-6 md:p-7">
                      <h3 className="font-semibold mb-2">License & Restrictions</h3>
                      <p className="text-sm text-[color:var(--muted)]">
                        Upon purchase, you receive a non-exclusive, non-transferable license to use the dataset
                        internally within your organization. Unless you obtain extended rights, you may not share
                        files outside your company or include them in public products.
                      </p>
                      <ul className="list-disc pl-5 mt-3 text-sm text-[color:var(--muted)] space-y-2">
                        <li><span className="text-[color:var(--text)] font-medium">Permitted:</span> use by your employees/contractors for your company’s sales/marketing/research.</li>
                        <li><span className="text-[color:var(--text)] font-medium">Restricted:</span> resell, rent, sublicense, publish raw records, or seed competing datasets.</li>
                        <li>Contact us for OEM/Reseller or embedded use licenses.</li>
                      </ul>
                    </div>
                  </div>
                </motion.article>

                {/* PURCHASES & PAYMENTS */}
                <motion.article id="purchases" {...fadeUp(0.07)} className="rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-6 md:p-7">
                  <h3 className="font-semibold mb-2">Purchases & Payments</h3>
                  <p className="text-sm text-[color:var(--muted)]">
                    Prices are shown in USD unless specified. Taxes may apply based on your billing region. Transactions
                    are processed via our payment gateway; we do not store full card numbers.
                  </p>
                  <div className="grid md:grid-cols-3 gap-4 mt-3">
                    {[
                      {
                        title: "Instant Delivery",
                        desc:
                          "Standard packs are available for download immediately after successful payment. You also receive an email receipt with your links.",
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
                        className="rounded-xl border border-[color:var(--card-border)] bg-[color:var(--panel)] p-4"
                      >
                        <div className="font-medium">{c.title}</div>
                        <p className="text-sm text-[color:var(--muted)] mt-1">{c.desc}</p>
                      </div>
                    ))}
                  </div>
                </motion.article>

                {/* REFUNDS */}
                <motion.article id="refunds" {...fadeUp(0.08)} className="rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-6 md:p-7">
                  <h3 className="font-semibold mb-2">Refund Policy</h3>
                  <p className="text-sm text-[color:var(--muted)]">
                    Because data becomes accessible immediately after purchase, refunds are limited. We aim to be fair
                    and practical—our goal is your successful campaign.
                  </p>
                  <ul className="list-disc pl-5 mt-3 text-sm text-[color:var(--muted)] space-y-2">
                    <li><span className="text-[color:var(--text)] font-medium">Eligible:</span> corrupted files, duplicate purchases, download issues, or materially incorrect product listing.</li>
                    <li><span className="text-[color:var(--text)] font-medium">Process:</span> contact support within 7 days; provide order ID and a brief description. We may offer replacement, complementing segments, or store credit.</li>
                    <li><span className="text-[color:var(--text)] font-medium">Not Eligible:</span> results that vary by campaign, post-download change of mind, or misuse of data against these Terms.</li>
                  </ul>
                  <p className="text-sm text-[color:var(--muted)] mt-3">
                    See the dedicated <a href="/refund" className="text-teal-400 underline">Refund Policy</a> for examples and edge cases.
                  </p>
                </motion.article>

                {/* DATA ACCURACY */}
                <motion.article id="data" {...fadeUp(0.09)} className="rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-6 md:p-7">
                  <h3 className="font-semibold mb-2">Data Accuracy & Responsibility</h3>
                  <p className="text-sm text-[color:var(--muted)]">
                    We run validations (syntax, MX checks, de-duplication, role filters) and frequent spot QA.
                    However, no dataset is perfect—businesses change, domains expire, people move roles.
                  </p>
                  <ul className="list-disc pl-5 mt-3 text-sm text-[color:var(--muted)] space-y-2">
                    <li>Performance varies by message, offer, timing, deliverability stack, and targeting quality.</li>
                    <li>You are responsible for lawful usage and honoring opt-outs/unsubscribe requests.</li>
                    <li>Where required, you must run your own compliance screening (e.g., GDPR/PDPA/CAN-SPAM).</li>
                  </ul>
                </motion.article>

                {/* IP */}
                <motion.article id="intellectual" {...fadeUp(0.1)} className="rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-6 md:p-7">
                  <h3 className="font-semibold mb-2">Intellectual Property</h3>
                  <p className="text-sm text-[color:var(--muted)]">
                    The website, brand assets, content, and compiled datasets are protected by intellectual property
                    laws. You may not copy site design or repackage our data as a competing product.
                  </p>
                  <ul className="list-disc pl-5 mt-3 text-sm text-[color:var(--muted)] space-y-2">
                    <li>Logos, trademarks, and artwork remain the property of their respective owners.</li>
                    <li>We grant no rights except those expressly stated in these Terms or a written license.</li>
                  </ul>
                </motion.article>

                {/* LIMITATION */}
                <motion.article id="limitation" {...fadeUp(0.11)} className="rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-6 md:p-7">
                  <h3 className="font-semibold mb-2">Limitation of Liability</h3>
                  <p className="text-sm text-[color:var(--muted)]">
                    To the maximum extent permitted by law, PixelLeads will not be liable for indirect, incidental,
                    special, consequential, or punitive damages, or any loss of profits, data, or goodwill, even if we
                    have been advised of the possibility of such damages.
                  </p>
                  <p className="text-sm text-[color:var(--muted)] mt-3">
                    In any case, our aggregate liability relating to a specific order will not exceed the amount you
                    paid for that order.
                  </p>
                </motion.article>

                {/* TERMINATION */}
                <motion.article id="termination" {...fadeUp(0.12)} className="rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-6 md:p-7">
                  <h3 className="font-semibold mb-2">Termination</h3>
                  <p className="text-sm text-[color:var(--muted)]">
                    We may suspend or terminate accounts that violate these Terms, engage in abuse, or present risk
                    to the platform or third parties. If terminated for cause, your license to any downloaded data is
                    revoked and you must delete local copies.
                  </p>
                </motion.article>

                {/* GOVERNING LAW */}
                <motion.article id="governing" {...fadeUp(0.13)} className="rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-6 md:p-7">
                  <h3 className="font-semibold mb-2">Governing Law</h3>
                  <p className="text-sm text-[color:var(--muted)]">
                    These Terms are governed by the laws of Malaysia (unless a different jurisdiction is specified in
                    an order form or separate agreement). Venue and jurisdiction shall lie with the appropriate courts.
                  </p>
                </motion.article>

                {/* CHANGES */}
                <motion.article id="changes" {...fadeUp(0.14)} className="rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-6 md:p-7">
                  <h3 className="font-semibold mb-2">Changes to Terms</h3>
                  <p className="text-sm text-[color:var(--muted)]">
                    We may revise these Terms to reflect feature updates, legal requirements, or operational needs.
                    Continued use after an update constitutes acceptance. Material changes will be summarized at the top
                    of this page.
                  </p>
                </motion.article>

                {/* CONTACT */}
                <motion.article id="contact" {...fadeUp(0.15)} className="rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-6 md:p-7">
                  <h3 className="font-semibold mb-2">Contact</h3>
                  <p className="text-sm text-[color:var(--muted)]">
                    Questions regarding these Terms?
                    Email{" "}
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
