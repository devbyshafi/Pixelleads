"use client";

import { useEffect, useState } from "react";

function formatDate(value) {
  if (!value) {
    return "Never";
  }

  return new Date(value).toLocaleString();
}

export default function AccountTokenManager() {
  const [loaded, setLoaded] = useState(false);
  return (
    <details className="pl-panel" onToggle={(e) => { if (e.currentTarget.open) setLoaded(true); }}>
      <summary className="cursor-pointer py-2 font-bold">Advanced · API tokens</summary>
      {loaded && <TokenSettings />}
    </details>
  );
}

function TokenSettings() {
  const [state, setState] = useState({
    loading: true,
    tokens: [],
    allowedScopes: [],
    selectedScopes: [],
    name: "",
    expiresInDays: 30,
    error: "",
    message: "",
    plaintextToken: "",
    creating: false,
  });

  async function loadTokens() {
    const response = await fetch("/api/account/tokens");
    const payload = await response.json();
    if (!response.ok || !payload.ok) {
      throw new Error(payload.error || "Could not load API tokens.");
    }

    setState((current) => ({
      ...current,
      loading: false,
      tokens: payload.tokens,
      allowedScopes: payload.allowedScopes,
      selectedScopes:
        current.selectedScopes.length > 0 ? current.selectedScopes : payload.allowedScopes,
    }));
  }

  useEffect(() => {
    loadTokens().catch((error) => {
      setState((current) => ({
        ...current,
        loading: false,
        error: error.message,
      }));
    });
  }, []);

  async function createToken(event) {
    event.preventDefault();
    setState((current) => ({
      ...current,
      creating: true,
      error: "",
      message: "",
      plaintextToken: "",
    }));

    try {
      const response = await fetch("/api/account/tokens", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: state.name,
          scopes: state.selectedScopes,
          expiresInDays: Number(state.expiresInDays) || 30,
        }),
      });
      const payload = await response.json();
      if (!response.ok || !payload.ok) {
        throw new Error(payload.error || "Could not create API token.");
      }

      setState((current) => ({
        ...current,
        creating: false,
        name: "",
        expiresInDays: 30,
        plaintextToken: payload.token.plainTextToken,
        message: "API token created. Copy it now. You can only see it once.",
      }));
      await loadTokens();
    } catch (error) {
      setState((current) => ({
        ...current,
        creating: false,
        error: error.message,
      }));
    }
  }

  async function revokeToken(id) {
    if (!window.confirm("Revoke this API token? Apps using it will lose access.")) return;
    try {
      const response = await fetch(`/api/account/tokens/${id}`, { method: "DELETE" });
      const payload = await response.json();
      if (!response.ok || !payload.ok) throw new Error(payload.error || "Could not revoke API token.");
      setState((current) => ({ ...current, message: "API token revoked.", error: "", plaintextToken: "" }));
      await loadTokens();
    } catch (error) {
      setState((current) => ({ ...current, error: error.message, message: "" }));
    }
  }

  if (state.loading) {
    return <p className="text-sm text-[color:var(--pl-quiet)]">Loading API tokens...</p>;
  }

  return (
    <div className="mt-4 space-y-6 border-t border-[color:var(--pl-line)] pt-5">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold">API tokens</h2>
        <p className="text-sm text-[color:var(--pl-quiet)]">
          Create scoped bearer tokens for your account and revoke them at any time.
        </p>
      </div>

      <form className="space-y-4" onSubmit={createToken}>
        <div className="grid md:grid-cols-[2fr_1fr] gap-4">
          <label><span className="pl-label">Token name</span>
          <input required minLength={2} maxLength={80}
            value={state.name}
            onChange={(event) => setState((current) => ({ ...current, name: event.target.value }))}
            placeholder="Token name"
            className="pl-input"
          />
          </label>
          <label><span className="pl-label">Expires in days</span>
          <input required
            type="number"
            min="1"
            max="365"
            value={state.expiresInDays}
            onChange={(event) =>
              setState((current) => ({ ...current, expiresInDays: event.target.value }))
            }
            className="pl-input"
          />
          </label>
        </div>

        <div className="grid md:grid-cols-2 gap-3">
          {state.allowedScopes.map((scope) => (
            <label
              key={scope}
              className="flex items-center gap-3 rounded-xl border border-[color:var(--pl-line)] px-4 py-3 text-sm"
            >
              <input
                type="checkbox"
                checked={state.selectedScopes.includes(scope)}
                onChange={(event) =>
                  setState((current) => ({
                    ...current,
                    selectedScopes: event.target.checked
                      ? [...current.selectedScopes, scope]
                      : current.selectedScopes.filter((item) => item !== scope),
                  }))
                }
              />
              <span>{scope}</span>
            </label>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={state.creating || !state.selectedScopes.length}
            className="btn btn-primary"
          >
            {state.creating ? "Creating..." : "Create API token"}
          </button>
          {state.message ? <p role="status" className="text-sm text-[color:var(--pl-accent)]">{state.message}</p> : null}
          {state.error ? <p role="alert" className="pl-error">{state.error}</p> : null}
        </div>
      </form>

      {state.plaintextToken ? (
        <div className="rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4">
          <p className="text-sm font-semibold text-[color:var(--text)]">Copy this token now</p>
          <code className="mt-2 block break-all select-all text-sm">{state.plaintextToken}</code>
        </div>
      ) : null}

      <div className="space-y-3">
        {state.tokens.length === 0 ? (
          <p className="text-sm text-[color:var(--pl-quiet)]">No API tokens created yet.</p>
        ) : (
          state.tokens.map((token) => (
            <article
              key={token.id}
              className="rounded-2xl border border-[color:var(--pl-line)] bg-[color:var(--pl-tint)] p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-semibold">{token.name}</h3>
                  <p className="text-xs text-[color:var(--pl-quiet)]">
                    Created {formatDate(token.createdAt)} • Last used {formatDate(token.lastUsedAt)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => revokeToken(token.id)}
                  className="inline-flex items-center justify-center rounded-xl border border-[color:var(--pl-line)] px-4 py-2 text-sm font-semibold hover:border-rose-400/60 transition"
                >
                  Revoke
                </button>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {token.scopes.map((scope) => (
                  <span
                    key={scope}
                    className="rounded-full border border-[color:var(--pl-line)] px-3 py-1 text-xs text-[color:var(--pl-quiet)]"
                  >
                    {scope}
                  </span>
                ))}
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
