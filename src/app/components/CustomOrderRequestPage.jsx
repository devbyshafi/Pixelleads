"use client";
import {notify} from "@/lib/notice.mjs";

import { useState } from "react";
import Link from "next/link";
import { FiArrowLeft, FiArrowRight, FiCheckCircle } from "react-icons/fi";

const steps = ["Contact", "Requirements", "Review"];
const contact = [
  ["name", "Full name", "text", "name"],
  ["email", "Email", "email", "email"],
  ["company", "Company", "text", "organization"],
  ["country", "Your country", "text", "country-name"],
  ["phone", "Phone", "tel", "tel", true],
  ["whatsapp", "WhatsApp", "tel", "off", true],
  ["website", "Website", "text", "url", true],
];
const requirements = [
  ["category", "Industry or audience"],
  ["region", "Target region"],
  ["volume", "Number of records"],
  ["format", "File format", "select"],
  ["budget", "Budget (USD)"],
  ["deadline", "Deadline", "date", "off", true],
  ["filters", "Fields and filters", "textarea", "off", true],
];
const fields = [...contact, ...requirements];
const split = (value) => value.split(",").map((entry) => entry.trim()).filter(Boolean);
const dollars = (value) => value.trim().replace(/^\$\s*/, "").replaceAll(",", "");

function displayValue(key, value) {
  if (key === "budget" && value && Number.isFinite(Number(dollars(value)))) {
    return Number(dollars(value)).toLocaleString("en-US", { style: "currency", currency: "USD" });
  }
  if (key === "volume" && /^[\d,]+(?: records)?$/i.test(value.trim())) {
    return Number(value.replace(/\D/g, "")).toLocaleString("en-US") + " records";
  }
  return value;
}

function validate(form, step) {
  const issues = {};
  for (const [name, label, , , optional] of step ? fields : contact) {
    if (!optional && !form[name].trim()) issues[name] = `Enter ${label.toLowerCase()}.`;
  }
  if (form.name.trim().length < 2) issues.name = "Enter at least two characters.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) issues.email = "Enter a valid email address.";
  if (step > 0) {
    if (!split(form.category).length) issues.category = "Enter an industry or audience.";
    if (!split(form.region).length) issues.region = "Enter a region.";
    if (!/\d/.test(form.volume) || !/[1-9]/.test(form.volume)) issues.volume = "Enter the number of records you need.";
    if (!/^\d{1,8}(\.\d{1,2})?$/.test(dollars(form.budget)) || Number(dollars(form.budget)) <= 0) {
      issues.budget = "Enter a positive USD amount, such as 150.";
    }
  }
  if (step === 2 && !form.agree) issues.agree = "Confirm your details to send the request.";
  return issues;
}

export default function CustomOrderRequestPage({ prefill }) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(() => {
    const [region, industry] = prefill.industry.split(":");
    return {
      ...Object.fromEntries(fields.map(([key]) => [key, ""])),
      plan: prefill.plan.slice(0, 120), category: industry || prefill.leadType, region,
      volume: prefill.quantity, budget: prefill.budget || prefill.price, format: "CSV", agree: false,
    };
  });
  const [showContact, setShowContact] = useState(false);
  const [errors, setErrors] = useState({});
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);
  function change(name, value) {
    setForm((prev) => ({ ...prev, agree: false, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "", request: "" }));
  }
  function go(index, issues = {}) {
    setStep(index);
    setErrors(issues);
    requestAnimationFrame(() => {
      const field = Object.keys(issues)[0];
      document.getElementById(field ? "quote-" + field : "quote-step")?.focus();
    });
  }
  async function submit(event) {
    event.preventDefault();
    if (pending) return;
    const issues = validate(form, step);
    if (Object.keys(issues).length) {
      const index = contact.some(([key]) => issues[key]) ? 0 : requirements.some(([key]) => issues[key]) ? 1 : 2;
      return go(index, issues);
    }
    if (step < 2) return go(step + 1);
    setPending(true);
    const brief = [
      `Plan: ${form.plan || "Custom"}`,
      ...fields.filter(([key]) => !["name", "email"].includes(key) && form[key].trim())
        .map(([key, label]) => `${label}: ${form[key].trim()}`),
    ].join("\n");
    try {
      const response = await fetch("/api/custom-orders", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contactName: form.name, contactEmail: form.email, company: form.company, brief,
          desiredFormat: form.format, budget: Number(dollars(form.budget)),
          targetRegions: split(form.region), targetIndustries: split(form.category),
        }),
      });
      const data = await response.json();
      if (response.ok && data.ok) {
        setSent(true);
        notify("Custom request received");
        requestAnimationFrame(() => document.getElementById("quote-sent")?.focus());
      } else if (data.field === "contactEmail" || data.field === "contactName") {
        go(0, { [data.field === "contactEmail" ? "email" : "name"]: data.error });
      } else setErrors({ request: data.error || "Please check the details and try again." });
    } catch {
      setErrors({ request: "We couldn’t confirm your request. Check your connection and try again." });
    } finally {
      setPending(false);
    }
  }

  const renderField = ([key, label, type = "text", autoComplete, optional]) => {
    const props = {
      id: "quote-" + key, name: key, value: form[key], required: !optional, autoComplete,
      "aria-invalid": Boolean(errors[key]), "aria-describedby": errors[key] ? key + "-error" : undefined,
      onChange: (event) => change(key, event.target.value), className: "pl-input",
    };
    return <div key={key} className={type === "textarea" ? "sm:col-span-2" : ""}>
      <label className="pl-label" htmlFor={props.id}>{label}{optional && " (optional)"}</label>
      {type === "textarea" ? <textarea {...props} rows={4} maxLength={2500} /> :
        type === "select" ? <select {...props}>{["CSV", "XLSX", "JSON"].map((format) => <option key={format}>{format}</option>)}</select> :
        <input {...props} type={type} inputMode={key === "budget" ? "decimal" : undefined} maxLength={key === "name" ? 120 : 160} />}
      {errors[key] && <p role="alert" id={key + "-error"} className="pl-error">{errors[key]}</p>}
    </div>;
  };

  if (sent) return (
    <div className="pl-page max-w-3xl" role="status">
      <FiCheckCircle className="mb-4 text-4xl text-[color:var(--brand-primary)]" />
      <h1 tabIndex={-1} id="quote-sent">Request received</h1>
      <p className="mb-6 mt-3">We’ll review your requirements and follow up at {form.email} about pricing and delivery.</p>
      <Link className="btn btn-primary" href="/datasets">Browse datasets</Link>
    </div>
  );

  return (
    <div className="pl-page max-w-4xl">
      <h1>Request a custom dataset</h1>
      <p className="mt-3">Tell us what you need for a quote. No payment is due now.</p>
      <p className="mt-2 text-sm">Already have a quote? <Link className="pl-link" href="/account/quotes">Review and pay</Link></p>
      <form className="pl-panel mt-7" onSubmit={submit} noValidate>
        {form.plan && <div className="mb-6 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[color:var(--bg)] p-4 text-sm">
          <strong className="break-words">{form.plan} · {displayValue("volume", form.volume)} {form.budget && `· ${displayValue("budget", form.budget)}`}</strong>
          <button type="button" disabled={pending} className="pl-link" onClick={() => change("plan", "")}>Remove plan</button>
        </div>}
        <ol className="grid grid-cols-3 border-b border-[color:var(--pl-line)]">
          {steps.map((label, index) => <li key={label} aria-current={step === index ? "step" : undefined}>
            <button type="button" onClick={() => go(index)} disabled={index >= step || pending}
              className={`w-full min-h-12 text-xs font-bold max-[374px]:text-[11px] sm:text-base ${step === index ? "text-[color:var(--pl-accent)]" : "text-[color:var(--pl-quiet)]"}`}>
              <span className="max-[374px]:sr-only">{index + 1}. </span>{label}
            </button>
          </li>)}
        </ol>
        <div aria-hidden="true" className="-mt-0.5 mb-6 h-0.5 w-1/3 bg-[color:var(--pl-accent)] transition-transform duration-[160ms]" style={{ transform: `translateX(${step * 100}%)` }} />
        <h2 tabIndex={-1} id="quote-step" className="mb-5 text-xl font-bold">{["Your contact details", "Dataset requirements", "Check your request"][step]}</h2>
        {step < 2 ? <div className="grid gap-5 sm:grid-cols-2">
          {(step ? requirements : contact.filter((field) => !field[4])).map(renderField)}
          {!step && <details className="sm:col-span-2" open={showContact} onToggle={(event) => setShowContact(event.currentTarget.open)}>
            <summary className="cursor-pointer py-2 font-semibold text-[color:var(--pl-accent)]">More contact details (optional)</summary>
            <div className="control-in mt-3 grid gap-5 sm:grid-cols-2">{contact.filter((field) => field[4]).map(renderField)}</div>
          </details>}
        </div> : <>
          {[contact, requirements].map((group, index) => (
            <div key={steps[index]} className="mb-5 border-t border-[color:var(--pl-line)] pt-3">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="font-bold">{steps[index]}</h3>
                <button type="button" className="pl-link min-h-11 text-sm" disabled={pending} onClick={() => go(index)}>
                  Edit {steps[index].toLowerCase()}
                </button>
              </div>
              <dl className="grid gap-4 sm:grid-cols-2">
                {group.filter(([key]) => form[key]).map(([key, label]) =>
                  <div key={key} className="min-w-0">
                    <dt className="text-sm text-[color:var(--pl-quiet)]">{label}</dt>
                    <dd className="whitespace-pre-wrap break-words font-semibold">{displayValue(key, form[key])}</dd>
                  </div>)}
              </dl>
            </div>
          ))}
          <label className="flex min-h-11 items-center gap-3"><input id="quote-agree" type="checkbox" required className="h-5 w-5" checked={form.agree}
            onChange={(event) => change("agree", event.target.checked)} />I confirm these details are correct.</label>
          {errors.agree && <p className="pl-error" role="alert">{errors.agree}</p>}
        </>}
        {errors.request && <p className="pl-error" role="alert">{errors.request}</p>}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-2">
          {step > 0 && <button type="button" onClick={() => go(step - 1)} className="inline-flex min-h-11 items-center gap-2 font-bold" disabled={pending}><FiArrowLeft /> Back</button>}
          <button className="btn btn-primary ml-auto gap-2" disabled={pending}>{pending ? "Sending…" : ["Continue", "Review request", "Send request"][step]} <FiArrowRight /></button>
        </div>
      </form>
    </div>
  );
}
