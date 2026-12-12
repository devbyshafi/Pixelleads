"use client";

import { useState } from "react";
import { useAuthSession } from "./AuthSessionProvider";

export default function SignOutButton({ className }) {
  const { signOut } = useAuthSession();
  const [status, setStatus] = useState("idle");

  async function handleClick() {
    setStatus("pending");
    try {
      await signOut();
      window.location.replace("/");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <button type="button" className={className} onClick={handleClick} disabled={status === "pending"}>
      {status === "pending" ? "Signing out…" : status === "failed" ? "Retry sign out" : "Sign out"}
    </button>
  );
}
