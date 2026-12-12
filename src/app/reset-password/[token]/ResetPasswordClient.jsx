"use client";

import { useState } from "react";
import Link from "next/link";
import AuthPanel, { PasswordField } from "../../components/AuthPanel";

export default function ResetPasswordClient({ token }) {
  const [form, setForm] = useState({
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
      const response = await fetch("/api/auth/password/reset/consume", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          token,
          password: form.password,
        }),
      });
      const payload = await response.json();
      if (!response.ok || !payload.ok) {
        throw new Error(payload.error || "Could not reset password.");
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
        throw new Error("Password reset succeeded, but sign-in failed.");
      }

      window.location.assign("/account");
    } catch (nextError) {
      setError(nextError.message);
      setPending(false);
    }
  }

  return (
    <AuthPanel title="Set a new password" description="Choose a new password for your Pixelleads account."
      footer={<>Link expired? <Link className="pl-link" href="/forgot-password">Request a new reset link</Link>{" "}or <Link className="pl-link" href="/login">sign in</Link>.</>}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <PasswordField id="new-password" label="New password (at least 8 characters)" placeholder="New password"
          value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} />
        <PasswordField id="confirm-password" label="Confirm password" name="confirmPassword" placeholder="Confirm password"
          value={form.confirmPassword} onChange={(event) => setForm({ ...form, confirmPassword: event.target.value })} />
        {error && <p className="pl-error" role="alert">{error}</p>}
        <button type="submit" disabled={pending} className="btn btn-primary w-full">
          {pending ? "Updating…" : "Update password"}
        </button>
      </form>
    </AuthPanel>
  );
}
