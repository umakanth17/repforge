import { NextRequest, NextResponse } from "next/server";
import { saveContactMessage } from "@/lib/db";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      name?: string;
      email?: string;
      topic?: string;
      message?: string;
    };

    if (!body.name?.trim() || !body.email?.includes("@") || !body.message?.trim()) {
      return NextResponse.json(
        { error: "Name, valid email, and message are required." },
        { status: 400 }
      );
    }

    const saved = saveContactMessage({
      name: body.name,
      email: body.email,
      topic: body.topic || "General Support",
      message: body.message,
    });

    return NextResponse.json({ inquiry: saved }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}
