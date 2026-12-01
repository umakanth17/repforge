import { connection, NextRequest, NextResponse } from "next/server";
import { listProducts, updateProductById } from "@/lib/db";

export async function GET() {
  await connection();
  return NextResponse.json(
    { products: listProducts() },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function PATCH(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      id?: string;
      price?: number;
      active?: boolean;
      title?: string;
      shortDescription?: string;
    };
    if (!body.id) {
      return NextResponse.json({ error: "Product id is required." }, { status: 400 });
    }
    const patch: {
      price?: number;
      active?: boolean;
      title?: string;
      shortDescription?: string;
    } = {};
    if (typeof body.price === "number" && body.price > 0) {
      patch.price = Number(body.price.toFixed(2));
    }
    if (typeof body.active === "boolean") {
      patch.active = body.active;
    }
    if (typeof body.title === "string" && body.title.trim()) {
      patch.title = body.title.trim();
    }
    if (typeof body.shortDescription === "string" && body.shortDescription.trim()) {
      patch.shortDescription = body.shortDescription.trim();
    }
    const updated = updateProductById(body.id, patch);
    if (!updated) {
      return NextResponse.json({ error: "Product not found." }, { status: 404 });
    }
    return NextResponse.json({ product: updated });
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}
