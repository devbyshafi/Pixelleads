"use client";

import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Sidebar from "../components/Sidebar";

// Font Awesome
import {
  FaWhatsapp,
  FaTelegramPlane,
  FaFacebook,
  FaLinkedin,
  FaMicrosoft, // <-- used for Teams fallback
  FaPhoneAlt,
  FaEnvelopeOpenText,
  FaClock,
  FaMapMarkedAlt,
  FaShieldAlt,
  FaUsers,
  FaBolt,
  FaHeadset,
  FaRegLightbulb,
} from "react-icons/fa";

// Simple Icons (avoid SiMicrosoftteams to prevent build error)
import {
  SiGmail,
  SiMinutemailer,
  SiGoogledrive,
  SiSlack,
  SiZoom,
} from "react-icons/si";

import { FiArrowRight } from "react-icons/fi";
import { useState } from "react";

/* Motion helpers */
const fade = (d = 0) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.45, delay: d, ease: "easeOut" },
});
const staggerContainer = {
  initial: {},
  animate: { transition: { staggerChildren: 0.06 } },
};

// Country calling codes (broad list)
const countryCodes = [
  ["Malaysia", "+60"],
  ["Singapore", "+65"],
  ["India", "+91"],
  ["United States / Canada", "+1"],
  ["United Kingdom", "+44"],
  ["Australia", "+61"],
  ["New Zealand", "+64"],
  ["Indonesia", "+62"],
  ["Philippines", "+63"],
  ["Thailand", "+66"],
  ["Vietnam", "+84"],
  ["China", "+86"],
  ["Hong Kong", "+852"],
  ["Macau", "+853"],
  ["Japan", "+81"],
  ["South Korea", "+82"],
  ["Taiwan", "+886"],
  ["Bangladesh", "+880"],
  ["Pakistan", "+92"],
  ["Sri Lanka", "+94"],
  ["Nepal", "+977"],
  ["Bhutan", "+975"],
  ["Myanmar", "+95"],
  ["Cambodia", "+855"],
  ["Laos", "+856"],
  ["Brunei", "+673"],
  ["Mongolia", "+976"],
  ["Afghanistan", "+93"],
  ["United Arab Emirates", "+971"],
  ["Saudi Arabia", "+966"],
  ["Qatar", "+974"],
  ["Kuwait", "+965"],
  ["Bahrain", "+973"],
  ["Oman", "+968"],
  ["Jordan", "+962"],
  ["Israel", "+972"],
  ["Palestine", "+970"],
  ["Lebanon", "+961"],
  ["Turkey", "+90"],
  ["Iran", "+98"],
  ["Iraq", "+964"],
  ["Yemen", "+967"],
  ["Egypt", "+20"],
  ["South Africa", "+27"],
  ["Nigeria", "+234"],
  ["Ghana", "+233"],
  ["Kenya", "+254"],
  ["Uganda", "+256"],
  ["Tanzania", "+255"],
  ["Ethiopia", "+251"],
  ["Morocco", "+212"],
  ["Algeria", "+213"],
  ["Tunisia", "+216"],
  ["Libya", "+218"],
  ["Senegal", "+221"],
  ["Cameroon", "+237"],
  ["DR Congo", "+243"],
  ["Sudan", "+249"],
  ["Rwanda", "+250"],
  ["Zambia", "+260"],
  ["Zimbabwe", "+263"],
  ["Namibia", "+264"],
  ["Mozambique", "+258"],
  ["Botswana", "+267"],
  ["Eswatini", "+268"],
  ["Lesotho", "+266"],
  ["Malawi", "+265"],
  ["Angola", "+244"],
  ["Ivory Coast", "+225"],
  ["Benin", "+229"],
  ["Burkina Faso", "+226"],
  ["Niger", "+227"],
  ["Mali", "+223"],
  ["Guinea", "+224"],
  ["Sierra Leone", "+232"],
  ["Liberia", "+231"],
  ["Mauritania", "+222"],
  ["Mauritius", "+230"],
  ["Seychelles", "+248"],
  ["Madagascar", "+261"],
  ["Reunion", "+262"],
  ["Eritrea", "+291"],
  ["Somalia", "+252"],
  ["Djibouti", "+253"],
  ["Gabon", "+241"],
  ["Congo", "+242"],
  ["Equatorial Guinea", "+240"],
  ["Sao Tome & Principe", "+239"],
  ["Cape Verde", "+238"],
  ["Gambia", "+220"],
  ["Chad", "+235"],
  ["Central African Republic", "+236"],
  ["Burundi", "+257"],
  ["Togo", "+228"],
  ["Guinea-Bissau", "+245"],
  ["Comoros", "+269"],
  ["Europe - France", "+33"],
  ["Europe - Germany", "+49"],
  ["Europe - Spain", "+34"],
  ["Europe - Italy", "+39"],
  ["Europe - Netherlands", "+31"],
  ["Europe - Belgium", "+32"],
  ["Europe - Switzerland", "+41"],
  ["Europe - Austria", "+43"],
  ["Europe - Sweden", "+46"],
  ["Europe - Norway", "+47"],
  ["Europe - Denmark", "+45"],
  ["Europe - Finland", "+358"],
  ["Europe - Poland", "+48"],
  ["Europe - Czechia", "+420"],
  ["Europe - Slovakia", "+421"],
  ["Europe - Hungary", "+36"],
  ["Europe - Greece", "+30"],
  ["Europe - Portugal", "+351"],
  ["Europe - Ireland", "+353"],
  ["Europe - Iceland", "+354"],
  ["Europe - Luxembourg", "+352"],
  ["Europe - Bulgaria", "+359"],
  ["Europe - Romania", "+40"],
  ["Europe - Croatia", "+385"],
  ["Europe - Serbia", "+381"],
  ["Europe - Slovenia", "+386"],
  ["Europe - Bosnia & Herzegovina", "+387"],
  ["Europe - North Macedonia", "+389"],
  ["Europe - Albania", "+355"],
  ["Europe - Lithuania", "+370"],
  ["Europe - Latvia", "+371"],
  ["Europe - Estonia", "+372"],
  ["Europe - Ukraine", "+380"],
  ["Europe - Belarus", "+375"],
  ["Europe - Moldova", "+373"],
  ["Europe - Russia", "+7"],
  ["Europe - Turkey", "+90"],
  ["Europe - Georgia", "+995"],
  ["Europe - Armenia", "+374"],
  ["Europe - Azerbaijan", "+994"],
  ["Europe - Montenegro", "+382"],
  ["Europe - Kosovo", "+383"],
  ["Europe - Liechtenstein", "+423"],
  ["Europe - Andorra", "+376"],
  ["Europe - Monaco", "+377"],
  ["Europe - San Marino", "+378"],
  ["Europe - Malta", "+356"],
  ["Canada/USA", "+1"],
  ["Mexico", "+52"],
  ["Brazil", "+55"],
  ["Argentina", "+54"],
  ["Chile", "+56"],
  ["Colombia", "+57"],
  ["Peru", "+51"],
  ["Venezuela", "+58"],
  ["Ecuador", "+593"],
  ["Uruguay", "+598"],
  ["Paraguay", "+595"],
  ["Bolivia", "+591"],
  ["Guyana", "+592"],
  ["Suriname", "+597"],
  ["Panama", "+507"],
  ["Costa Rica", "+506"],
  ["Belize", "+501"],
  ["Guatemala", "+502"],
  ["El Salvador", "+503"],
  ["Honduras", "+504"],
  ["Nicaragua", "+505"],
  ["Cuba", "+53"],
  ["Jamaica", "+1-876"],
  ["Trinidad & Tobago", "+1-868"],
  ["Dominican Republic", "+1-809"],
  ["Haiti", "+509"],
  ["Barbados", "+1-246"],
  ["Bahamas", "+1-242"],
  ["Puerto Rico", "+1-787"],
  ["Greenland", "+299"],
  ["Falkland Islands", "+500"],
  ["French Guiana", "+594"],
  ["Martinique", "+596"],
  ["Curacao", "+599"],
  ["Uruguay", "+598"],
  ["Bolivia", "+591"],
  ["Ecuador", "+593"],
  ["Caribbean - Other", "+1"],
  ["Australia", "+61"],
  ["New Zealand", "+64"],
  ["Fiji", "+679"],
  ["Papua New Guinea", "+675"],
  ["Solomon Islands", "+677"],
  ["Vanuatu", "+678"],
  ["Samoa", "+685"],
  ["Tonga", "+676"],
  ["Kiribati", "+686"],
  ["Tuvalu", "+688"],
  ["Nauru", "+674"],
  ["Palau", "+680"],
  ["Micronesia", "+691"],
  ["Marshall Islands", "+692"],
  ["French Polynesia", "+689"],
  ["New Caledonia", "+687"],
  ["Wallis & Futuna", "+681"],
  ["Cook Islands", "+682"],
  ["Niue", "+683"],
  ["Tokelau", "+690"],
  ["East Timor", "+670"],
  ["Kazakhstan", "+7"],
  ["Kyrgyzstan", "+996"],
  ["Uzbekistan", "+998"],
  ["Tajikistan", "+992"],
  ["Turkmenistan", "+993"],
  ["Azerbaijan", "+994"],
];

export default function ContactPage() {
  const socials = [
    {
      name: "WhatsApp",
      url: "https://wa.me/+601112907182?text=Hi, I'm looking for leads. Are you available?",
      icon: <FaWhatsapp className="w-6 h-6" />,
      tag: "Fast replies",
      accent: "from-emerald-400/20 to-emerald-400/10",
    },
    {
      name: "Telegram",
      url: "https://t.me/pixelleads",
      icon: <FaTelegramPlane className="w-6 h-6" />,
      tag: "Broadcast updates",
      accent: "from-sky-400/20 to-sky-400/10",
    },
    {
      name: "Microsoft Teams",
      url: "https://teams.microsoft.com/l/chat/0/0?users=pixel.leads@outlook.com",
      icon: <FaMicrosoft className="w-6 h-6" />, // fallback icon
      tag: "Enterprise calls",
      accent: "from-indigo-400/20 to-indigo-400/10",
    },
    {
      name: "LinkedIn",
      url: "https://linkedin.com/company/pixelleads",
      icon: <FaLinkedin className="w-6 h-6" />,
      tag: "Company news",
      accent: "from-blue-5 00/20 to-blue-500/10".replace(" ", ""),
    },
    {
      name: "Facebook",
      url: "https://facebook.com/pixelleads",
      icon: <FaFacebook className="w-6 h-6" />,
      tag: "Community",
      accent: "from-blue-600/20 to-blue-600/10",
    },
    {
      name: "Email",
      url: "mailto:support@pixelleads.store",
      icon: <SiGmail className="w-6 h-6" />,
      tag: "Detailed queries",
      accent: "from-rose-400/20 to-rose-400/10",
    },
  ];

  const features = [
    {
      icon: <FaHeadset className="w-5 h-5" />,
      title: "Human Support",
      desc: "Talk to specialists who understand datasets, enrichment and delivery SLAs.",
    },
    {
      icon: <FaBolt className="w-5 h-5" />,
      title: "Fast Turnaround",
      desc: "Most custom requests scoped within hours; delivery targets clearly set.",
    },
    {
      icon: <FaShieldAlt className="w-5 h-5" />,
      title: "Compliance First",
      desc: "We follow regional rules and best practices for B2B outreach.",
    },
    {
      icon: <FaUsers className="w-5 h-5" />,
      title: "Team-Friendly",
      desc: "Loop in teammates via Teams / Slack / Email—keep context in one place.",
    },
  ];

  const contactMeta = [
    {
      icon: (
        <FaPhoneAlt className="w-4 h-4 text-[color:var(--primary,#b7d1c7)]" />
      ),
      label: "Phone",
      value: "+60 111 290 7182",
    },
    {
      icon: (
        <FaEnvelopeOpenText className="w-4 h-4 text-[color:var(--primary,#b7d1c7)]" />
      ),
      label: "Email",
      value: "support@pixelleads.store",
    },
    {
      icon: <FaClock className="w-4 h-4 text-[color:var(--primary,#b7d1c7)]" />,
      label: "Hours",
      value: "Mon–Sat, 10:00–19:00 (GMT+8)",
    },
    {
      icon: (
        <FaMapMarkedAlt className="w-4 h-4 text-[color:var(--primary,#b7d1c7)]" />
      ),
      label: "HQ",
      value: "Cyberjaya / Kuala Lumpur",
    },
  ];

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text)] relative">
      {/* BG */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-36 -left-24 h-[420px] w-[420px] rounded-full blur-3xl bg-teal-400/15" />
        <div className="absolute -bottom-32 -right-24 h-[480px] w-[480px] rounded-full blur-3xl bg-indigo-400/15" />
        <div className="absolute inset-0 opacity-[0.06] bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:42px_42px]" />
        <div className="absolute left-1/2 -translate-x-1/2 top-24 w-[780px] h-[780px] rounded-full border border-white/5 [mask-image:radial-gradient(50%_50%_at_50%_50%,black_30%,transparent_70%)]">
          <motion.div
            initial={{ rotate: 0 }}
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="relative w-full h-full"
          >
            <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 p-2 rounded-xl bg-white/5">
              <SiSlack className="w-5 h-5 text-cyan-300" />
            </div>
            <div className="absolute right-6 top-1/3 p-2 rounded-xl bg-white/5">
              <SiZoom className="w-5 h-5 text-sky-300" />
            </div>
            <div className="absolute left-6 bottom-1/3 p-2 rounded-xl bg-white/5">
              <SiGoogledrive className="w-5 h-5 text-lime-300" />
            </div>
            <div className="absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2 p-2 rounded-xl bg-white/5">
              <SiMinutemailer className="w-5 h-5 text-rose-300" />
            </div>
          </motion.div>
        </div>
      </div>

      <Navbar />

      <div className="lg:grid lg:grid-cols-[240px_1fr]">
        <Sidebar />

        {/* CONTENT */}
        <div className="w-full">
          {/* HERO */}
          <section className="max-w-7xl mx-auto px-6 md:px-10 pt-10 md:pt-14">
            <motion.div
              {...fade(0.05)}
              className="relative overflow-hidden rounded-3xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-8 md:p-12"
            >
              <div className="flex flex-col items-center text-center gap-4">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1 text-xs md:text-sm text-[color:var(--muted)]">
                  <FaRegLightbulb className="w-4 h-4 text-amber-300" />
                  Let’s build your exact dataset — talk to a human within
                  minutes
                </span>
                <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">
                  Contact <span className="text-teal-400">PixelLeads</span>
                </h1>
                <p className="text-[color:var(--muted)] max-w-2xl">
                  Choose a channel below. We support async threads, live calls,
                  and quick chats.
                </p>

                <div className="mt-2 flex flex-wrap items-center justify-center gap-2 text-xs md:text-sm">
                  {contactMeta.map((c, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-2 rounded-xl border border-[color:var(--card-border)] bg-[color:var(--panel)] px-3 py-2"
                    >
                      <span className="text-teal-300">{c.icon}</span>
                      <span className="text-[color:var(--muted)]">
                        {c.label}:
                      </span>
                      <span className="font-medium">{c.value}</span>
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex items-center gap-3">
                  <a
                    href="/order"
                    className="inline-flex items-center gap-2 rounded-xl px-5 py-3 font-semibold bg-[color:var(--brand-primary)] text-white hover:bg-[color:var(--brand-primary-hover)] transition"
                  >
                    Start a Custom Order <FiArrowRight />
                  </a>
                  <a
                    href="mailto:support@pixelleads.store"
                    className="inline-flex items-center gap-2 rounded-xl px-5 py-3 border border-[color:var(--card-border)] hover:border-[color:var(--brand-primary)]/60 hover:bg-[color:var(--brand-primary)]/5 transition"
                  >
                    Email Us
                  </a>
                </div>
              </div>
            </motion.div>
          </section>

          {/* COMPACT CONTACT FORM — only essential fields */}
          <section className="max-w-7xl mx-auto px-6 md:px-10 py-10">
            <motion.div
              {...fade(0.05)}
              className="rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-6 md:p-8 transition-colors"
            >
              <h3 className="text-2xl font-semibold mb-2">Quick Contact</h3>
              <p className="text-sm text-[color:var(--muted)] mb-6">
                Tell us the essentials and we'll reply quickly. Required: name &
                message + one contact method.
              </p>

              <CompactContactForm />
            </motion.div>
          </section>

          {/* CHANNEL CARDS */}
          <section className="max-w-7xl mx-auto px-6 md:px-10 py-10">
            <motion.div
              variants={staggerContainer}
              initial="initial"
              animate="animate"
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {socials.map((s, idx) => (
                <motion.a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  {...fade(0.04 * idx)}
                  className="group relative overflow-hidden rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-6 transition-all hover:shadow-[0_18px_60px_rgba(45,212,191,0.15)]"
                  whileHover={{ y: -4 }}
                >
                  <div
                    aria-hidden
                    className={`absolute inset-0 -z-10 bg-gradient-to-br ${s.accent} opacity-0 group-hover:opacity-100 transition-opacity`}
                  />
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-[color:var(--panel)]">
                      <span className="text-teal-300">{s.icon}</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-lg">{s.name}</h3>
                        <span className="text-xs rounded-full bg-white/5 px-2 py-1 text-[color:var(--muted)]">
                          {s.tag}
                        </span>
                      </div>
                      <p className="text-sm text-[color:var(--muted)] mt-1">
                        Reach out on {s.name}. We’ll reply quickly and keep
                        context threaded.
                      </p>
                    </div>
                    <FiArrowRight className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </motion.a>
              ))}
            </motion.div>
          </section>

          {/* FEATURE STRIP */}
          <section className="max-w-7xl mx-auto px-6 md:px-10 pb-4">
            <div className="rounded-3xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-6 md:p-8">
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {features.map((f, i) => (
                  <motion.div
                    key={i}
                    {...fade(0.05 + i * 0.04)}
                    className="flex items-start gap-3"
                  >
                    <div className="p-2 rounded-lg bg-[color:var(--panel)] text-teal-300">
                      {f.icon}
                    </div>
                    <div>
                      <h4 className="font-semibold">{f.title}</h4>
                      <p className="text-sm text-[color:var(--muted)]">
                        {f.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* BOOK A CALL CTA */}
          <section className="max-w-7xl mx-auto px-6 md:px-10 py-10 pb-20">
            <motion.div
              {...fade(0.1)}
              className="relative overflow-hidden rounded-3xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-8 md:p-12 text-center"
            >
              <div
                aria-hidden
                className="absolute -inset-16 -z-10 blur-3xl bg-[conic-gradient(at_50%_50%,rgba(45,212,191,.14),rgba(99,102,241,.14),transparent)]"
              />
              <h2 className="text-2xl md:text-3xl font-bold">
                Prefer a{" "}
                <span className="text-teal-400">live walkthrough?</span>
              </h2>
              <p className="text-[color:var(--muted)] mt-3 max-w-xl mx-auto">
                Book a short call on Teams or Zoom. We’ll scope your dataset and
                give a clear ETA.
              </p>
              <div className="mt-6 flex items-center justify-center gap-3">
                <a
                  href="https://teams.microsoft.com/l/chat/0/0?users=support@pixelleads.store"
                  className="inline-flex items-center gap-2 rounded-xl px-6 py-3 font-semibold bg-[color:var(--brand-primary)] text-white hover:bg-[color:var(--brand-primary-hover)] transition"
                >
                  <FaMicrosoft className="w-5 h-5" /> {/* fallback */}
                  Book on Teams
                </a>
                <a
                  href="mailto:support@pixelleads.store?subject=Zoom%20Call%20Request"
                  className="inline-flex items-center gap-2 rounded-xl px-6 py-3 border border-[color:var(--card-border)] hover:border-[color:var(--brand-primary)]/60 hover:bg-[color:var(--brand-primary)]/5 transition"
                >
                  <SiMinutemailer className="w-5 h-5" />
                  Request Zoom Link
                </a>
              </div>
            </motion.div>
          </section>

          <div className="h-6" />
        </div>
      </div>

      <Footer />
    </main>
  );
}

function CompactContactForm() {
  const [name, setName] = useState("");
  const [contactMethod, setContactMethod] = useState("email");
  const [countryCode, setCountryCode] = useState("+60");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState(null);

  const resetStatus = () => setStatus(null);

  const validate = () => {
    if (!name.trim()) return "Please enter your name.";
    if (!message.trim()) return "Please enter a short message.";
    if (contactMethod === "email" && !/\S+@\S+\.\S+/.test(email))
      return "Please enter a valid email.";
    if (contactMethod === "whatsapp" && !phone.trim())
      return "Please enter your WhatsApp number.";
    if (contactMethod === "whatsapp" && email && !/\S+@\S+\.\S+/.test(email))
      return "If you provide an email, please enter a valid one.";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    resetStatus();
    const err = validate();
    if (err) {
      setStatus({ type: "error", message: err });
      return;
    }

    setStatus({ type: "loading", message: "Sending..." });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone:
            contactMethod === "whatsapp"
              ? `${countryCode}${phone.trim().replace(/^0+/, "")}`
              : phone.trim(),
          message: message.trim(),
          contactMethod,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data?.ok === false) {
        throw new Error(data?.error || `Contact failed (${res.status})`);
      }
      setStatus({ type: "success", message: "Sent! We will reply by email soon." });
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
      setContactMethod("email");
    } catch (err) {
      setStatus({
        type: "error",
        message: err?.message || "Failed to send. Please try again.",
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className="grid sm:grid-cols-2 gap-3">
        <input
          aria-label="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          className="w-full rounded-md border border-[color:var(--card-border)] bg-[color:var(--card-bg)] px-3 py-2 text-[color:var(--text)] focus:outline-none focus:ring-2 focus:ring-[color:var(--card-border)]/60"
        />

        <select
          aria-label="Preferred contact method"
          value={contactMethod}
          onChange={(e) => setContactMethod(e.target.value)}
          className="w-full rounded-md border border-[color:var(--card-border)] bg-[color:var(--card-bg)] px-3 py-2 text-[color:var(--text)] focus:outline-none focus:ring-2 focus:ring-[color:var(--card-border)]/60"
        >
          <option value="email">Email</option>
          <option value="whatsapp">WhatsApp</option>
        </select>
      </div>

      {contactMethod === "email" ? (
        <input
          aria-label="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@company.com"
          className="w-full rounded-md border border-[color:var(--card-border)] bg-[color:var(--card-bg)] px-3 py-2 text-[color:var(--text)] focus:outline-none focus:ring-2 focus:ring-[color:var(--card-border)]/60"
        />
      ) : (
        <div className="flex flex-col gap-2">
          <div className="flex gap-2">
            <input
              aria-label="Country code"
              value={countryCode}
              onChange={(e) => setCountryCode(e.target.value)}
              list="country-codes"
              placeholder="+60"
              className="w-32 rounded-md border border-[color:var(--card-border)] bg-[color:var(--card-bg)] px-3 py-2 text-[color:var(--text)] focus:outline-none focus:ring-2 focus:ring-[color:var(--card-border)]/60"
            />
            <input
              aria-label="WhatsApp number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="11 1290 7182"
              className="flex-1 rounded-md border border-[color:var(--card-border)] bg-[color:var(--card-bg)] px-3 py-2 text-[color:var(--text)] focus:outline-none focus:ring-2 focus:ring-[color:var(--card-border)]/60"
            />
          </div>
          <p className="text-xs text-[color:var(--muted)]">
            Type country name or code to filter, then enter your number.
          </p>
          <datalist id="country-codes">
            {countryCodes.map(([label, code], idx) => (
              <option key={`${label}-${code}-${idx}`} value={code}>
                {label}
              </option>
            ))}
          </datalist>
        </div>
      )}

      <textarea
        aria-label="Short message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Short summary — what dataset or help do you need?"
        rows={4}
        className="w-full rounded-md border border-[color:var(--card-border)] bg-[color:var(--card-bg)] px-3 py-2 text-[color:var(--text)] focus:outline-none focus:ring-2 focus:ring-[color:var(--card-border)]/60"
      />

      <div className="flex items-center gap-3">
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-xl px-4 py-2 border border-[color:var(--card-border)] bg-[color:var(--card-bg)] text-[color:var(--text)] font-semibold hover:bg-[color:var(--panel)] transition disabled:opacity-60"
          disabled={status?.type === "loading"}
        >
          {status?.type === "loading" ? "Sending..." : "Send"}
        </button>
        <button
          type="button"
          onClick={() => {
            setName("");
            setEmail("");
            setPhone("");
            setMessage("");
            setStatus(null);
          }}
          className="rounded-md px-3 py-2 border border-[color:var(--card-border)] hover:bg-[color:var(--panel)] transition"
        >
          Clear
        </button>
        {status && (
          <div
            className={`ml-2 text-sm ${
              status.type === "error" ? "text-rose-400" : "text-teal-300"
            }`}
          >
            {status.message}
          </div>
        )}
      </div>
    </form>
  );
}
