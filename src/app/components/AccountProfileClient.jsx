"use client";

import { useEffect, useState } from "react";
import SignOutButton from "./SignOutButton";

export default function AccountProfileClient() {
  const [state, setState] = useState({
    loading: true,
    profile: null,
    form: { name: "", company: "" },
    error: "",
    message: "",
    saving: false,
  });

  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    fetch("/api/account/me")
      .then((response) => response.json())
      .then((payload) => {
        if (!payload.ok) {
          throw new Error(payload.error || "Could not load account profile.");
        }

        setState((current) => ({
          ...current,
          loading: false,
          profile: payload.profile,
          form: {
            name: payload.profile?.name || "",
            company: payload.profile?.company || "",
          },
        }));
      })
      .catch((error) => {
        setState((current) => ({
          ...current,
          loading: false,
          error: error.message,
        }));
      });
  }, [attempt]);

  async function handleSubmit(event) {
    event.preventDefault();
    setState((current) => ({ ...current, saving: true, error: "", message: "" }));

    try {
      const response = await fetch("/api/account/me", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(state.form),
      });
      const payload = await response.json();
      if (!response.ok || !payload.ok) {
        throw new Error(payload.error || "Could not update profile.");
      }

      setState((current) => ({
        ...current,
        saving: false,
        profile: payload.profile,
        form: {
          name: payload.profile?.name || "",
          company: payload.profile?.company || "",
        },
        message: "Profile updated.",
      }));
    } catch (error) {
      setState((current) => ({
        ...current,
        saving: false,
        error: error.message,
      }));
    }
  }

  if (state.loading) return <p role="status" className="pl-panel">Loading profile…</p>;
  if (!state.profile) {
    return (
      <div className="pl-panel">
        <p role="alert" className="pl-error">Couldn’t load your profile.</p>
        <button type="button" className="pl-link min-h-11" onClick={() => { setState({ ...state, loading: true, error: "" }); setAttempt(attempt + 1); }}>Try again</button>
      </div>
    );
  }

  const update = (field, value) => setState((current) => ({
    ...current, message: "", error: "", form: { ...current.form, [field]: value },
  }));
  return (
    <section className="pl-panel space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-2xl font-bold">Profile</h2>
          <p className="mt-1 text-sm text-[color:var(--pl-quiet)]">Signed in as {state.profile.email}</p>
          {state.profile.roles?.some((role) => role !== "CUSTOMER") && (
            <p className="mt-2 text-sm font-medium text-[color:var(--pl-accent)]">Access · {state.profile.roles.join(", ")}</p>
          )}
        </div>
        <SignOutButton className="pl-link min-h-11 xl:hidden" />
      </div>
      <form className="grid gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
        <label><span className="pl-label">Name</span>
          <input className="pl-input" name="name" autoComplete="name" required minLength={2} maxLength={120} readOnly={state.saving} value={state.form.name} onChange={(event) => update("name", event.target.value)} />
        </label>
        <label><span className="pl-label">Company</span>
          <input className="pl-input" name="company" autoComplete="organization" maxLength={160} readOnly={state.saving} value={state.form.company} onChange={(event) => update("company", event.target.value)} />
        </label>
        <div className="flex flex-wrap items-center gap-4 md:col-span-2">
          <button type="submit" disabled={state.saving} className="btn btn-primary">
            {state.saving ? "Saving…" : "Save profile"}
          </button>
          {state.message && <p role="status" className="text-sm font-semibold text-[color:var(--pl-accent)]">{state.message}</p>}
          {state.error && <p role="alert" className="pl-error">{state.error}</p>}
        </div>
      </form>
    </section>
  );
}
