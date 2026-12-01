import { connection, NextResponse } from "next/server";
import { getAdminAnalytics } from "@/lib/db";

export async function GET() {
  await connection();
  return NextResponse.json(getAdminAnalytics(), {
    headers: { "Cache-Control": "no-store" },
  });
}
