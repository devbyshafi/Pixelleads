"use client";

import { useState } from "react";
import Link from "next/link";
import AuthPanel, { PasswordField } from "../components/AuthPanel";

export default function SignupPage({ callbackUrl = "/account" }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    password: "",
  });
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setPending(true);
    setError("");

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const payload = await response.json();
      if (!response.ok || !payload.ok) {
        setError(payload.error || "Could not create account.");
        return;
      }

      const loginResponse = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: form.email,
          password: form.password,
        }),
      });
      const loginPayload = await loginResponse.json();
      if (!loginResponse.ok || !loginPayload.ok) {
        setError(loginPayload.error || "Account created, but automatic sign-in failed.");
        return;
      }

      window.location.assign(callbackUrl);
    } catch {
      setError("Couldn’t confirm registration. Check your connection, then try signing in.");
    } finally {
      setPending(false);
    }
  }

  return (
    <AuthPanel title="Create account" description="Track orders and downloads."
      footer={<>Already have an account?{" "}
        <Link href={callbackUrl === "/account" ? "/login" : { pathname: "/login", query: { callbackUrl } }} className="pl-link">
          Sign in
        </Link>
      </>}>
      <form className="space-y-3 sm:space-y-4" onSubmit={handleSubmit}>
        <label className="block"><span className="pl-label">Full name</span>
          <input className="pl-input" name="name" autoComplete="name" minLength={2} maxLength={120} required placeholder="Full name"
            value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
        </label>
        <label className="block"><span className="pl-label">Email</span>
          <input className="pl-input" name="email" autoComplete="email" required type="email" placeholder="Email"
            value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
        </label>
        <label className="block"><span className="pl-label">Company (optional)</span>
          <input className="pl-input" name="company" maxLength={160} autoComplete="organization" placeholder="Company"
            value={form.company} onChange={(event) => setForm({ ...form, company: event.target.value })} />
        </label>
        <PasswordField label="Password (at least 8 characters)" id="signup-password" placeholder="Password"
          value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} />
        {error && <p role="alert" className="pl-error">{error}</p>}
        <button type="submit" disabled={pending} className="btn btn-primary w-full">
          {pending ? "Creating account…" : "Create account"}
        </button>
      </form>
    </AuthPanel>
  );
}
