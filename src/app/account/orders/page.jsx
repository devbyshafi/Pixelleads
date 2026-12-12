import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import AccountOrdersClient from "../../components/AccountOrdersClient";
import { requireUser } from "@/server/auth/session.mjs";

export default async function AccountOrdersPage() {
  await requireUser();
  return (
    <div className="pl-page max-w-5xl space-y-6">
      <div>
        <Link href="/account" className="inline-flex min-h-11 items-center gap-2 font-semibold text-[color:var(--pl-accent)]"><FiArrowLeft aria-hidden="true" /> My account</Link>
        <h1>Orders</h1>
        <p className="mt-3 text-[color:var(--pl-quiet)]">Check your payment status and track each delivery.</p>
      </div>
      <AccountOrdersClient />
    </div>
  );
}
