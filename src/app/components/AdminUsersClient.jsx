"use client";

import { useEffect, useState } from "react";
import {
  AdminButton, AdminChartPanel, AdminEmptyState, AdminInput, AdminInsightCard,
  AdminMessage, AdminPanel, AdminPopup, AdminSelect, AdminStatusBadge, AdminToolbar,
} from "./AdminUi";

const ROLES = ["OWNER", "ADMIN", "OPS", "SALES", "FINANCE", "CUSTOMER"];
const TITLES = {
  invite: "Invite a user",
  manage: "Manage access",
  reset: "Create password reset link?",
  revoke: "Revoke all active API tokens?",
};

function AccessDialog({ mode, user, onClose, onChange }) {
  const [step, setStep] = useState(mode);
  const [draft, setDraft] = useState(user?.roles || []);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const [copy, setCopy] = useState("");
  const added = draft.filter(role => !user?.roles.includes(role));
  const removed = (user?.roles || []).filter(role => !draft.includes(role));
  const changed = added.length + removed.length > 0;

  async function run(action, data) {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      const path = action === "invite" ? "invite" : user.id + "/" + action;
      const response = await fetch("/api/admin/users/" + path, {
        method: "POST",
        ...(data ? {headers: {"Content-Type":"application/json"}, body: JSON.stringify(data)} : {}),
      });
      const payload = await response.json();
      if (!response.ok || !payload.ok) {
        setError(payload.error || "Could not save the change.");
        return;
      }
      if (action === "invite") {
        setResult({msg: "Invitation created for " + payload.invite.email, link: payload.invite.inviteUrl});
      } else if (action === "reset-password") {
        setResult({msg: "Password reset link created.", link: payload.reset.resetUrl});
      } else if (action === "roles") {
        onChange({...user, roles: draft});
        setResult({msg: "Roles saved."});
      } else {
        onChange({...user, activeTokenCount: 0});
        setResult({msg: "Revoked " + payload.revokedCount + " active API tokens."});
      }
    } catch {
      setError("Could not confirm this change. Refresh the user list before retrying.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <AdminPopup open title={result ? "Complete" : TITLES[step]} description={user?.email}
      tone={!result && step === "revoke" ? "danger" : "info"}
      onClose={busy ? undefined : onClose}>
      <div className="space-y-4">
        {result ? <>
          <AdminMessage>{result.msg}</AdminMessage>
          {result.link && <>
            <label className="block text-sm">Share this private link only with the intended recipient.
              <AdminInput className="mt-2" readOnly value={result.link} onFocus={e => e.currentTarget.select()} />
            </label>
            <AdminButton variant="ghost" onClick={async () => {
              try { await navigator.clipboard.writeText(result.link); setCopy("Copied"); }
              catch { setCopy("Select and copy the link above."); }
            }}>Copy link</AdminButton> <span role="status">{copy}</span>
          </>}
          <div><AdminButton onClick={onClose}>Done</AdminButton></div>
        </> : step === "invite" ? (
          <form className="grid gap-4 text-sm" onSubmit={event => {
            event.preventDefault();
            run("invite", Object.fromEntries(new FormData(event.currentTarget)));
          }}>
            <label>Email<AdminInput name="email" type="email" required /></label>
            <label>Name<AdminInput name="name" required minLength={2} maxLength={120} /></label>
            <label>Company (optional)<AdminInput name="company" maxLength={160} /></label>
            <label>Role<AdminSelect name="role" required defaultValue="">
              <option value="" disabled>Choose a role</option>
              {ROLES.map(role => <option key={role}>{role}</option>)}
            </AdminSelect></label>
            <p className="text-[color:var(--muted)]">An invitation link will appear here for you to share.</p>
            <AdminButton disabled={busy} type="submit">{busy ? "Creating…" : "Create invitation"}</AdminButton>
          </form>
        ) : step === "manage" ? <>
          <fieldset disabled={busy}>
            <legend className="font-bold mb-3">Roles</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {ROLES.map(role => <label key={role} className="flex items-center gap-3 min-h-11 rounded-xl border border-[color:var(--admin-border)] px-3 text-sm font-semibold">
                <input type="checkbox" checked={draft.includes(role)} onChange={event => setDraft(event.target.checked ? [...draft,role] : draft.filter(item => item !== role))} />
                {role}
              </label>)}
            </div>
          </fieldset>
          <div role="status" className="text-sm">
            {changed && <strong className="text-[color:var(--admin-warn)]">Unsaved changes</strong>}
            {added.length > 0 && <p>Add {added.join(", ")}</p>}
            {removed.length > 0 && <p>Remove {removed.join(", ")}</p>}
            {!draft.length && <p>Choose at least one role.</p>}
          </div>
          <AdminButton disabled={!changed || !draft.length || busy} onClick={() => run("roles", {roles: draft})}>{busy ? "Saving…" : "Save roles"}</AdminButton>
          <div className="border-t border-[color:var(--admin-border)] pt-4">
            <h3 className="font-semibold mb-3">Account recovery and API access</h3>
            <div className="flex gap-2 flex-wrap">
              <AdminButton variant="ghost" disabled={busy} onClick={() => {setError(""); setStep("reset");}}>Issue reset</AdminButton>
              <AdminButton variant="danger" disabled={busy || !user.activeTokenCount} onClick={() => {setError(""); setStep("revoke");}}>Revoke tokens</AdminButton>
            </div>
          </div>
        </> : <>
          <p>{step === "reset" ? "A private link to reset this account’s password will appear here." :
            "This immediately disables " + user.activeTokenCount + " API tokens. Connected apps using these tokens will lose access."}</p>
          {changed && <p className="text-[color:var(--admin-warn)]">This will discard your unsaved role edits.</p>}
          <div className="flex flex-wrap gap-2">
            <AdminButton disabled={busy} variant="ghost" onClick={() => {setError(""); setStep("manage");}}>Back</AdminButton>
            <AdminButton disabled={busy} variant={step === "reset" ? "primary" : "danger"} onClick={() => run(step === "reset" ? "reset-password" : "revoke-tokens")}>
              {busy ? "Working…" : step === "reset" ? "Create reset link" : "Revoke tokens"}
            </AdminButton>
          </div>
        </>}
        <AdminMessage type="error">{error}</AdminMessage>
      </div>
    </AdminPopup>
  );
}

export default function AdminUsersClient() {
  const [users, setUsers] = useState(null);
  const [query, setQuery] = useState("");
  const [dialog, setDialog] = useState(null);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch("/api/admin/users", {signal:controller.signal});
        const payload = await response.json();
        if (!response.ok || !payload.ok) throw new Error(payload.error || "Could not load users.");
        setUsers(payload.users);
      } catch (e) {
        if (!controller.signal.aborted) setError(e.message);
      }
    }
    load();
    return () => controller.abort();
  }, [retry]);

  if (error) return <AdminPanel><AdminMessage type="error">{error}</AdminMessage>
    <AdminButton className="mt-4" onClick={() => {setError(""); setRetry(prev => prev + 1);}}>Retry</AdminButton></AdminPanel>;
  if (!users) return <AdminPanel><p role="status">Loading users…</p></AdminPanel>;
  const term = query.trim().toLowerCase();
  const matches = users.filter(user =>
    [user.name, user.email, user.company, ...user.roles].some(value => value?.toLowerCase().includes(term)));
  const roleCounts = ROLES.map(name => ({name, value:users.filter(user=>user.roles.includes(name)).length})).filter(item => item.value);
  return (
    <div className="space-y-5">
      <div className="admin-stats">
        <AdminInsightCard iconName="users" label="Accounts" value={users.length} />
        <AdminInsightCard iconName="userCheck" label="Staff" value={users.filter(user=>user.roles.some(role=>role!=="CUSTOMER")).length} />
        <AdminInsightCard iconName="server" label="Sessions" value={users.reduce((n,user)=>n+user.activeSessionCount,0)} />
        <AdminInsightCard iconName="download" label="API tokens" value={users.reduce((n,user)=>n+user.activeTokenCount,0)} />
      </div>
      <AdminPanel>
        <AdminToolbar searchValue={query} onSearchChange={setQuery} searchPlaceholder="Search users or roles"
          actions={<AdminButton onClick={() => setDialog({mode:"invite"})}>Invite user</AdminButton>} />
        <div className="mt-4 divide-y divide-[color:var(--admin-border)]">
          {matches.map(user => <article key={user.id} className="grid gap-3 py-4 items-center text-sm md:grid-cols-[1.25fr_1fr_auto_auto]">
            <div className="min-w-0">
              <h2 className="font-bold">{user.name || user.email}</h2>
              {user.name && <p className="text-[color:var(--muted)]">{user.email}</p>}
              {user.company && <p className="text-xs text-[color:var(--muted)]">{user.company}</p>}
            </div>
            <div className="flex gap-1 flex-wrap">{user.roles.map(role => <AdminStatusBadge key={role} status={role} />)}</div>
            <div className="text-xs text-[color:var(--muted)] md:pr-5">{user.activeSessionCount} {user.activeSessionCount === 1 ? "session" : "sessions"} · {user.activeTokenCount} {user.activeTokenCount === 1 ? "token" : "tokens"}</div>
            <AdminButton variant="ghost" aria-label={"Manage " + user.email} onClick={() => setDialog({mode:"manage",user})}>Manage</AdminButton>
          </article>)}
          {!matches.length && <AdminEmptyState title="No users match" description="Try a different search or invite a new user." />}
        </div>
      </AdminPanel>
      <details className="admin-fold"><summary>Role distribution</summary>
        <AdminChartPanel title="Roles across accounts" type="donut" breakdown={roleCounts} height={220} />
      </details>
      {dialog && <AccessDialog {...dialog} onClose={() => setDialog(null)}
        onChange={updated => setUsers(prev => prev.map(user => user.id === updated.id ? updated : user))} />}
    </div>
  );
}
