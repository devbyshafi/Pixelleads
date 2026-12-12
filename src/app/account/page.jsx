import Link from "next/link";
import { FiArrowUpRight, FiDownload, FiFileText, FiShoppingBag, FiClipboard } from "react-icons/fi";
import AccountProfileClient from "../components/AccountProfileClient";
import AccountTokenManager from "../components/AccountTokenManager";
import { ADMIN_ROLES, hasAnyRole } from "@/server/auth/roles.mjs";
import { requireUser } from "@/server/auth/session.mjs";

const shortcuts = [
  ["/account/orders", "Orders", "Check payment and delivery status.", FiShoppingBag],
  ["/account/downloads", "Downloads", "Get your prepared files.", FiDownload],
  ["/account/quotes", "Quotes", "Review and pay for a custom list.", FiClipboard],
  ["/custom-orders", "New custom request", "Ask for a quote for your next list.", FiFileText],
];

export default async function AccountPage() {
  const user = await requireUser();
  return (
    <div className="pl-page max-w-6xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1>My account</h1>
        {hasAnyRole(user.roles || [], ADMIN_ROLES) && (
          <Link href="/admin" className="pl-link inline-flex min-h-11 items-center gap-2">Open admin <FiArrowUpRight aria-hidden="true" /></Link>
        )}
      </div>
      <nav aria-label="Account shortcuts" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {shortcuts.map(([href, title, description, Icon]) => (
          <Link key={href} href={href} className="group grid grid-cols-[auto_1fr_auto] items-center gap-3 rounded-2xl border border-[color:var(--pl-line)] bg-[color:var(--pl-paper)] p-4 transition-colors hover:border-[color:var(--pl-accent)] md:grid-cols-[1fr_auto] md:p-5">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[color:var(--pl-tint)] text-[color:var(--pl-accent)]"><Icon size={20} aria-hidden="true" /></span>
            <span className="md:order-3 md:col-span-2 md:self-start">
              <strong className="block text-lg">{title}</strong>
              <span className="mt-1 block text-sm text-[color:var(--pl-quiet)]">{description}</span>
            </span>
            <FiArrowUpRight aria-hidden="true" className="text-[color:var(--pl-accent)]" size={18} />
          </Link>
        ))}
      </nav>
      <AccountProfileClient />
      <AccountTokenManager />
    </div>
  );
}
