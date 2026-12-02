import { NextResponse } from "next/server";
import { getProductById, effectivePrice } from "@/lib/products";

/**
 * Checkout endpoint — integration-ready, NOT a real payment flow.
 *
 * To go live: validate the cart server-side (done below), then create a hosted checkout session with your
 * provider (Stripe Checkout, Shopify Storefront API, etc.) and return { url } for the client to redirect to.
 * Prices are always recomputed here from lib/products.ts — never trust prices sent from the browser.
 */
export async function POST(req: Request) {
  let lines: { productId: string; option?: string; qty: number }[] = [];
  try {
    const body = await req.json();
    lines = Array.isArray(body?.lines) ? body.lines : [];
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const priced = lines.flatMap((l) => {
    const p = getProductById(l.productId);
    const qty = Math.floor(Number(l.qty));
    return p && qty > 0 && qty <= 99 ? [{ id: p.id, name: p.name, option: l.option, qty, unit: effectivePrice(p) }] : [];
  });
  if (priced.length === 0) return NextResponse.json({ error: "empty_cart" }, { status: 400 });

  if (!process.env.CHECKOUT_PROVIDER) {
    return NextResponse.json(
      { error: "not_configured", message: "No payment provider is connected. No order was created and no payment was taken." },
      { status: 501 },
    );
  }

  // TODO: create the provider checkout session from `priced` and return { url }.
  return NextResponse.json({ error: "not_implemented" }, { status: 501 });
}
