"use client";

import { useState } from "react";
import Link from "next/link";
import AuthPanel from "../components/AuthPanel";

export default function PasswordRecovery({ mode }) {
  const [state, setState] = useState("idle");
  async function requestReset(event) {
    event.preventDefault();
    if (state === "pending") return;
    const email = new FormData(event.currentTarget).get("email");
    setState("pending");
    try {
      const response = await fetch("/api/auth/password/reset/request", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }),
      });
      setState(response.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  }

  return (
    <AuthPanel title="Reset your password" description="Enter the email you use to sign in."
      footer={<span className="flex flex-wrap justify-between gap-3"><Link className="pl-link" href="/login">Back to sign in</Link><Link href="/contact?topic=account" className="pl-link">Contact support</Link></span>}>
      {mode === "unconfigured" ? <p role="status">Reset emails are unavailable right now. Contact support for help signing in.</p> :
        state === "done" ? <div role="status" className="rounded-xl bg-[color:var(--pl-tint)] p-4">
          {mode === "preview" ? "Preview recorded. This local site does not send email." :
            "If that email matches an account, check your inbox for a reset link. The link expires in one hour. Allow ten minutes before requesting another."}
        </div> : (
          <form onSubmit={requestReset} className="space-y-4">
            <label className="block"><span className="pl-label">Email</span>
              <input type="email" name="email" required autoComplete="email" className="pl-input" maxLength={254} />
            </label>
            {mode === "preview" && <p className="text-sm text-[color:var(--pl-quiet)]">Local preview. No email will leave this computer.</p>}
            {state === "error" && <p className="pl-error" role="alert">Check the email address and try again.</p>}
            <button type="submit" disabled={state === "pending"} className="btn btn-primary w-full">{state === "pending" ? "Requesting…" : "Send reset link"}</button>
          </form>
        )}
    </AuthPanel>
  );
}
