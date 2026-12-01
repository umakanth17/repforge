import { NextRequest, NextResponse } from "next/server";
import { getOrderByReference, incrementOrderDownload } from "@/lib/db";
import {
  generateGuideTextBuffer,
  generatePrintablePdfBuffer,
  generateWorkbookBuffer,
} from "@/lib/deliverables";
import { PRODUCTS } from "@/lib/products";
import { verifyDownloadToken } from "@/lib/tokens";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ token: string }> }
) {
  const { token } = await context.params;
  const payload = verifyDownloadToken(token);

  if (!payload) {
    return NextResponse.json(
      { error: "Download link is invalid or expired." },
      { status: 403 }
    );
  }

  const order = getOrderByReference(payload.orderRef);
  if (!order || order.paymentStatus !== "paid") {
    return NextResponse.json(
      { error: "Order is not eligible for download." },
      { status: 403 }
    );
  }

  const product = PRODUCTS.find((p) => p.id === payload.productId);
  const productTitle = product?.title ?? "RepForge Tracker";
  const safeFilename = payload.filename.replace(/[^a-zA-Z0-9._-]/g, "_");

  incrementOrderDownload(order.reference);

  let fileBuffer: Buffer;
  let contentType: string;

  if (safeFilename.endsWith(".xlsx")) {
    fileBuffer = await generateWorkbookBuffer(payload.productId, safeFilename);
    contentType =
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
  } else if (safeFilename.endsWith(".pdf")) {
    fileBuffer = await generatePrintablePdfBuffer(productTitle, safeFilename);
    contentType = "application/pdf";
  } else {
    fileBuffer = generateGuideTextBuffer(productTitle, safeFilename);
    contentType = "text/plain; charset=utf-8";
  }

  return new NextResponse(new Uint8Array(fileBuffer), {
    status: 200,
    headers: {
      "Content-Type": contentType,
      "Content-Disposition": `attachment; filename="${safeFilename}"`,
      "Cache-Control": "private, no-store",
    },
  });
}
