"use client";

import { useState } from "react";
import Link from "next/link";
import { FiRefreshCw, FiSend } from "react-icons/fi";

const TELEGRAM_USA_URL = "https://t.me/pixelleadsusa";
const TELEGRAM_RUUD_URL = "https://t.me/Maximize_ruud";
const WHATSAPP_URL = "https://wa.me/17794296171?text=Hi%20Pixelleads%2C%20I%27m%20interested%20in%20lead%20data%20and%20custom%20dataset%20support.%20Can%20you%20help%20me%3F";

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

const channels = [
  ["WhatsApp", WHATSAPP_URL], ["Telegram USA", TELEGRAM_USA_URL], ["Telegram Ruud", TELEGRAM_RUUD_URL],
  ["Microsoft Teams", "https://teams.microsoft.com/l/chat/0/0?users=pixel.leads@outlook.com"],
  ["LinkedIn", "https://linkedin.com/company/pixelleads"], ["Facebook", "https://facebook.com/pixelleads"],
];

export default function ContactPage({ accountHelp }) {
  return (
    <div className="pl-page max-w-6xl">
      <h1>Contact Pixelleads</h1>
      <p className="mb-7 mt-3 text-[color:var(--pl-quiet)]">{accountHelp ? "Ask us for a password reset or a new invitation. Use the email on your account and leave out your password." : "Ask about a dataset, a custom quote or an existing order."}</p>
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <div className="pl-panel min-w-0"><CompactContactForm key={String(accountHelp)} accountHelp={accountHelp} /></div>
        <aside className="space-y-3">
          <h2 className="text-xl font-bold">Order help</h2>
          <p className="text-sm leading-relaxed text-[color:var(--pl-quiet)]">Include your order reference from your saved status page or <Link className="pl-link" href="/account/orders">account orders</Link>.</p>
          <Link href="/refund" className="pl-link inline-flex min-h-11 items-center">Request a refund</Link>
          <h2 className="border-t border-[color:var(--pl-line)] pt-5 text-xl font-bold">Email and chat</h2>
          <a className="pl-link inline-flex min-h-11 items-center" href="mailto:support@pixelleads.store">support@pixelleads.store</a>
          <div className="flex flex-wrap gap-2">
            {channels.slice(0, 4).map(([name, href]) => <a key={name} className="inline-flex min-h-11 items-center rounded-xl border border-[color:var(--pl-line)] px-3 text-sm font-semibold hover:bg-[color:var(--pl-tint)]" href={href} target="_blank" rel="noopener noreferrer">{name}</a>)}
          </div>
          <p className="text-sm text-[color:var(--pl-quiet)]">Mon–Sat, 10:00–19:00 (GMT+8)<br />Cyberjaya / Kuala Lumpur</p>
          <h2 className="border-t border-[color:var(--pl-line)] pt-5 text-xl font-bold">Social channels</h2>
          <div className="flex flex-wrap gap-5 text-sm">
            {channels.slice(4).map(([name, href]) => <a className="pl-link inline-flex min-h-11 items-center" key={name} href={href} target="_blank" rel="noopener noreferrer">{name}</a>)}
          </div>
        </aside>
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <label className="flex min-w-0 flex-col">
      <span className="pl-label">{label}</span>
      {children}
    </label>
  );
}

function CompactContactForm({ accountHelp }) {
  const [name, setName] = useState("");
  const [contactMethod, setContactMethod] = useState("email");
  const [countryCode, setCountryCode] = useState("+60");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState(accountHelp ? "I need help signing in to my Pixelleads account. " : "");
  const [status, setStatus] = useState(null);

  const resetStatus = () => setStatus(null);

  const validate = () => {
    if (!name.trim()) return "Enter your full name.";
    if (!message.trim()) return "Enter your message.";
    if (contactMethod === "email" && !/\S+@\S+\.\S+/.test(email))
      return "Enter a valid email address.";
    if (contactMethod === "whatsapp" && !/\d/.test(phone)) return "Enter your WhatsApp number.";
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

    setStatus({ type: "loading", message: "Sending…" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: contactMethod === "email" ? email.trim() : "",
          phone:
            contactMethod === "whatsapp"
              ? `${countryCode}${phone.trim().replace(/^0+/, "")}`
              : "",
          message: message.trim(),
          contactMethod,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data?.ok !== true) {
        setStatus({ type: "error", message: data?.error || "We couldn’t confirm delivery. Please email support@pixelleads.store." });
        return;
      }
      
      setStatus({ type: "success", message: "Message sent. We’ll reply using your chosen method." + (data.reference ? " Reference " + data.reference + "." : "") });
      setName(""); setEmail(""); setPhone(""); setMessage("");
    } catch {
      setStatus({ type: "error", message: "Check your connection or email support@pixelleads.store." });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid md:grid-cols-2 gap-4">
        <Field label="Full name">
          <input
            required autoComplete="name" value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="John Doe"
            className="pl-input"
          />
        </Field>

        <Field label="Preferred reply method">
          <select
            value={contactMethod}
            disabled={status?.type === "loading"} onChange={(e) => { setContactMethod(e.target.value); resetStatus(); }}
            className="pl-input"
          >
            <option value="email">Email</option>
            <option value="whatsapp">WhatsApp</option>
          </select>
        </Field>
      </div>

      <div className="pt-2 min-h-[6.5rem]">
        {contactMethod === "email" ? (
          <Field label="Email">
            <input
              required type="email" autoComplete="email" value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="pl-input"
            />
          </Field>
        ) : (
          <div className="grid grid-cols-[5rem_minmax(0,1fr)] gap-2 sm:grid-cols-[6rem_minmax(0,1fr)] sm:gap-4">
            <Field label="Code">
              <input
                value={countryCode}
                onChange={(e) => setCountryCode(e.target.value)}
                list="country-codes"
                placeholder="+60"
                className="pl-input"
              />
            </Field>
            <Field label="WhatsApp number">
              <input
                type="tel" required value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="11 1290 7182"
                className="pl-input"
              />
            </Field>
            <datalist id="country-codes">
              {countryCodes.map(([label, code], idx) => (
                <option key={idx} value={code}>{label}</option>
              ))}
            </datalist>
          </div>
        )}
      </div>

      <Field label="Message">
        <textarea
          required value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Include your order reference if you have one."
          rows={3}
          className="pl-input"
        />
      </Field>

      <div className="flex flex-col items-center gap-3">
        <button
          type="submit" className="btn btn-primary w-full gap-2"
          disabled={status?.type === "loading"}
        >
          {status?.type === "loading" ? (
            <><FiRefreshCw className="animate-spin" /> Sending…</>
          ) : (
            <>Send message <FiSend className="group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" /></>
          )}
        </button>

        {status && (
          <div role={status.type === "error" ? "alert" : "status"}
            className={`w-full rounded-xl border px-4 py-3 text-sm font-semibold [overflow-wrap:anywhere] ${
              status.type === "error" ? "border-[color:var(--pl-error)] text-[color:var(--pl-error)]" : "border-[color:var(--pl-line)] bg-[color:var(--pl-tint)] text-[color:var(--pl-accent)]"
            }`}
          >
            {status.message}
          </div>
        )}
      </div>
    </form>
  );
}
