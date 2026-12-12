"use client";

import { useState } from "react";
import Link from "next/link";
import AuthPanel, { PasswordField } from "../../components/AuthPanel";

export default function InviteAcceptClient({ token }) {
  const [form, setForm] = useState({
    name: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setPending(true);

    try {
      const response = await fetch("/api/auth/invite/accept", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          token,
          name: form.name,
          password: form.password,
        }),
      });
      const payload = await response.json();
      if (!response.ok || !payload.ok) {
        throw new Error(payload.error || "Could not accept invite.");
      }

      const signInResponse = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: payload.user.email,
          password: form.password,
        }),
      });
      const signInResult = await signInResponse.json();

      if (!signInResponse.ok || !signInResult?.ok) {
        throw new Error("Invite accepted, but automatic sign-in failed.");
      }

      window.location.assign("/account");
    } catch (nextError) {
      setError(nextError.message);
      setPending(false);
    }
  }

  return (
    <AuthPanel title="Activate your account" description="Choose a password to finish setting up your account."
      footer={<>Link expired? <Link className="pl-link" href="/contact?topic=account">Ask support for a new invitation</Link>{" "}or <Link className="pl-link" href="/login">sign in</Link>.</>}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block"><span className="pl-label">Full name</span>
          <input name="name" autoComplete="name" className="pl-input" required minLength={2} maxLength={120} placeholder="Your name"
            value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
        </label>
        <PasswordField id="new-password" label="New password (at least 8 characters)" placeholder="Password"
          value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} />
        <PasswordField id="confirm-password" label="Confirm password" name="confirmPassword" placeholder="Confirm password"
          value={form.confirmPassword} onChange={(event) => setForm({ ...form, confirmPassword: event.target.value })} />
        {error && <p className="pl-error" role="alert">{error}</p>}
        <button type="submit" disabled={pending} className="btn btn-primary w-full">
          {pending ? "Activating…" : "Activate account"}
        </button>
      </form>
    </AuthPanel>
  );
}
