import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "../../../../lib/requireAdmin";
import { getCouponSettings, updateCouponCode, getCouponHistory } from "../../../../lib/couponSettings";

export async function GET(request) {
  const session = requireAdmin(request);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [settings, history] = await Promise.all([
    getCouponSettings(),
    getCouponHistory(20),
  ]);

  return NextResponse.json({ settings, history });
}

export async function POST(request) {
  const session = requireAdmin(request);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const { target, code } = body || {};
  if (!["universal", "store", "jee", "say100", "testSeries", "ca"].includes(target)) {
    return NextResponse.json({ error: 'target must be "universal", "store", "jee", "testSeries", or "ca"' }, { status: 400 });
  }
  if (!code || typeof code !== "string" || !code.trim()) {
    return NextResponse.json({ error: "code is required" }, { status: 400 });
  }
  // Basic sanity check: coupon codes are short alphanumeric strings.
  if (!/^[A-Za-z0-9]{3,20}$/.test(code.trim())) {
    return NextResponse.json(
      { error: "code must be 3-20 alphanumeric characters" },
      { status: 400 }
    );
  }

  try {
    const updated = await updateCouponCode({
      target,
      code: code.trim().toUpperCase(),
      updatedBy: session.u || "admin",
    });

    // Purge Vercel's Full Route Cache for all pages that display the coupon code.
    // revalidatePath('/', 'layout') marks the entire app layout stale — every page
    // under it will be regenerated on the next incoming request instead of serving
    // the pre-built HTML with the old code baked in.
    revalidatePath("/", "layout");

    return NextResponse.json({ ok: true, settings: updated });
  } catch (err) {
    console.error("Failed to update coupon code:", err.message);
    return NextResponse.json({ error: "Failed to update coupon code" }, { status: 500 });
  }
}
