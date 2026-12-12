"use client";

import { useState } from "react";
import Link from "next/link";
import AuthPanel, { PasswordField } from "../components/AuthPanel";

export default function LoginForm({ callbackUrl }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setPending(true);
    setError("");

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: form.email,
          password: form.password,
        }),
      });
      const result = await response.json();

      if (!response.ok || !result.ok) {
        setPending(false);
        setError(result.error || "Couldn’t sign in. Please try again.");
        return;
      }

      window.location.assign(callbackUrl);
    } catch {
      setPending(false);
      setError("Couldn’t sign in. Please try again.");
    }
  }

  return (
    <AuthPanel title="Sign in" description="Access your orders, downloads and account."
      footer={<>Need an account?{" "}
        <Link href={callbackUrl === "/account" ? "/signup" : { pathname: "/signup", query: { callbackUrl } }} className="pl-link">
          Create one
        </Link>
      </>}>
      <form className="space-y-5" onSubmit={handleSubmit}>
        <label className="block">
          <span className="pl-label">Email</span>
          <input type="email" name="email" autoComplete="username" required className="pl-input" placeholder="you@example.com"
            value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
        </label>
        <PasswordField label="Password" id="login-password" current placeholder="Enter password"
          value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} />
        {error && <p className="pl-error" role="alert">{error}</p>}
        <button type="submit" disabled={pending} className="btn btn-primary w-full">
          {pending ? "Signing in…" : "Sign in"}
        </button>
        <p className="text-sm text-[color:var(--pl-quiet)]">
          <Link className="pl-link" href="/forgot-password">Forgot your password?</Link>
        </p>
      </form>
    </AuthPanel>
  );
}
