import { NextRequest, NextResponse } from "next/server";
import { createVerifiedOrder } from "@/lib/db";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      email?: string;
      country?: string;
      paymentProvider?: "stripe" | "wallet" | "demo";
      couponCode?: string | null;
      items?: { productId: string; quantity: number }[];
    };

    const result = createVerifiedOrder({
      email: body.email ?? "",
      country: body.country ?? "United States",
      paymentProvider: body.paymentProvider ?? "stripe",
      couponCode: body.couponCode ?? null,
      items: body.items ?? [],
    });

    if (!result.ok) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }

    return NextResponse.json({ order: result.order }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid checkout request." }, { status: 400 });
  }
}
