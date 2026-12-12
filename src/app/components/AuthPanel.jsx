"use client";

import { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";

export default function AuthPanel({ title, description, children, footer }) {
  return (
    <div className="mx-auto w-full max-w-xl px-4 py-5 sm:px-8 sm:py-14 [overflow-wrap:anywhere]">
      <section className="pl-panel space-y-4 sm:space-y-6">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h1>
          <p className="mt-2 leading-relaxed text-[color:var(--pl-quiet)]">{description}</p>
        </div>
        {children}
        <p className="border-t border-[color:var(--pl-line)] pt-5 text-sm leading-relaxed text-[color:var(--pl-quiet)]">
          {footer}
        </p>
      </section>
    </div>
  );
}

export function PasswordField({ id, label, name = "password", current = false, ...props }) {
  const [visible, setVisible] = useState(false);
  const Icon = visible ? FiEyeOff : FiEye;
  const field = name === "confirmPassword" ? "password confirmation" : "password";
  return (
    <div>
      <label className="pl-label" htmlFor={id}>{label}</label>
      <div className="relative">
        <input {...props} id={id} name={name} required type={visible ? "text" : "password"}
          autoComplete={current ? "current-password" : "new-password"}
          minLength={current ? undefined : 8} maxLength={current ? undefined : 128}
          className="pl-input" style={{ paddingInlineEnd: "3.25rem" }} />
        <button type="button" onClick={() => setVisible(!visible)} aria-controls={id}
          aria-label={(visible ? "Hide " : "Show ") + field}
          className="absolute right-0.5 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-xl text-[color:var(--pl-accent)] hover:bg-[color:var(--pl-tint)]">
          <Icon size={18} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
