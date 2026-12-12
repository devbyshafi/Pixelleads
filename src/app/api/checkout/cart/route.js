import { priceCart } from "@/server/orders/cart.mjs";

export async function POST(request) {
  const data = await request.json().catch(() => null);
  const quote = await priceCart(data?.items, { preview: true });
  if (!quote) return Response.json({ error: "Check the datasets and quantities in your cart." }, { status: 400 });
  return Response.json(quote, { headers: { "Cache-Control": "no-store" } });
}
