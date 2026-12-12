import { requireAdmin } from "@/server/auth/session.mjs";
import { canEditPrices } from "@/server/catalog/admin.mjs";
import prisma from "@/server/prisma.mjs";
import { pricingGroups } from "@/lib/admin-catalog.mjs";
import AdminDatasetPricing from "../../components/AdminDatasetPricing";
import { AdminPageHeader, AdminLinkButton } from "../../components/AdminUi";

export const dynamic = "force-dynamic";

export default async function AdminPricingPage() {
  const user = await requireAdmin();
  const tiers = await prisma.pricingTier.findMany({
    select: { group: true, quantities: true, amountCents: true, updatedAt: true, _count: { select: { datasets: true } } },
  });
  const values = tiers.map(({ _count, updatedAt, ...tier }) =>
    ({ ...tier, updatedAt: updatedAt.toISOString(), count: _count.datasets }))
    .sort((a, b) => pricingGroups.indexOf(a.group) - pricingGroups.indexOf(b.group));

  return (
    <div className="space-y-5">
      <AdminPageHeader title="Dataset pricing"
        description="Set order quantities and total USD prices for each group. Saved changes apply to new orders."
        actions={<AdminLinkButton variant="ghost" href="/admin/datasets">Dataset catalog</AdminLinkButton>} />
      <AdminDatasetPricing tiers={values} editable={canEditPrices(user)} />
    </div>
  );
}
