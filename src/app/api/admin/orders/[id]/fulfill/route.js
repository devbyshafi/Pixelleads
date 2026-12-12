import { NextResponse } from "next/server";

import { requireApiRoles } from "@/server/auth/api.mjs";
import { fulfillAdminOrder } from "@/server/admin/service.mjs";
import { isOrderId } from "@/server/orders/guest-access.mjs";
import { ADMIN_ROLES, API_SCOPE } from "@/server/auth/roles.mjs";

export async function POST(request, context) {
  const authResult = await requireApiRoles(request, ADMIN_ROLES, [API_SCOPE.ADMIN_ORDERS]);
  if (!authResult.ok) {
    return authResult.response;
  }

  try {
    const params = await context.params;
    let delivery = null;
    if (request.headers.get("content-type")?.startsWith("multipart/form-data")) {
      const data = await request.formData();
      const entries = [...data.entries()].filter(([name]) => name === "file" || name.startsWith("file:"));
      const files = [];
      for (const [name, file] of entries) {
        const itemId = name === "file" ? null : name.slice(5);
        if ((itemId !== null && !isOrderId(itemId)) || (!itemId && entries.length > 1) ||
            !file?.size || !/\.(csv|xlsx)$/i.test(file.name)) {
          return NextResponse.json({ ok: false, error: "Choose a CSV or XLSX file for each required dataset." }, { status: 400 });
        }
        files.push({ itemId, file, records: Number(data.get(itemId ? "records:" + itemId : "records")) });
      }
      if (!files.length) return NextResponse.json({ ok: false, error: "Select a file for this delivery." }, { status: 400 });
      delivery = { ...(files[0].itemId ? { files } : files[0]), actorUserId: authResult.user.id };
    }
    const order = await fulfillAdminOrder({
      delivery,
      orderId: params.id,
      actorUserId: authResult.user.id,
    });

    return NextResponse.json({ ok: true, order });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: error.message || "Could not fulfill order." },
      { status: 409 }
    );
  }
}
