import { NextResponse } from "next/server";
import { recordCopyEvent } from "../../../../lib/analytics";

export async function POST(request) {
  try {
    let body = {};
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
    }

    const { code, page, section } = body || {};

    if (!code || typeof code !== "string" || !code.trim()) {
      return NextResponse.json({ error: "Missing code" }, { status: 400 });
    }

    const userAgent = request.headers.get("user-agent") || "";

    const saved = await recordCopyEvent({
      code,
      page,
      section,
      userAgent,
    });

    return NextResponse.json({ ok: true, id: saved?.id });
  } catch (err) {
    console.error("Error logging copy event:", err.message);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
