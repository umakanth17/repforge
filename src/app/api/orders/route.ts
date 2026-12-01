import { connection, NextRequest, NextResponse } from "next/server";
import { getOrderByReference, listOrders, refundOrder } from "@/lib/db";

export async function GET(request: NextRequest) {
  await connection();
  const ref = request.nextUrl.searchParams.get("ref");
  const email = request.nextUrl.searchParams.get("email") ?? undefined;

  if (ref) {
    const order = getOrderByReference(ref);
    if (!order) {
      return NextResponse.json({ error: "Order not found." }, { status: 404 });
    }
    return NextResponse.json({ order }, { headers: { "Cache-Control": "no-store" } });
  }

  return NextResponse.json(
    { orders: listOrders(email) },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function PATCH(request: NextRequest) {
  try {
    const body = (await request.json()) as { reference?: string; action?: string };
    if (!body.reference || body.action !== "refund") {
      return NextResponse.json({ error: "Invalid order update." }, { status: 400 });
    }
    const updated = refundOrder(body.reference);
    if (!updated) {
      return NextResponse.json({ error: "Order not found." }, { status: 404 });
    }
    return NextResponse.json({ order: updated });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}
