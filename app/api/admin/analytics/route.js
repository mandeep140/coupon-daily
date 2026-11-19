import { NextResponse } from "next/server";
import { requireAdmin } from "../../../../lib/requireAdmin";
import {
  getAnalyticsSummary,
  getCopyEventsList,
  getAllCopyEventsForExport,
  deleteCopyEvents,
} from "../../../../lib/analytics";

export async function GET(request) {
  const session = requireAdmin(request);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const startDate = searchParams.get("startDate") || undefined;
  const endDate = searchParams.get("endDate") || undefined;
  const couponCode = searchParams.get("couponCode") || undefined;
  const page = searchParams.get("page") || undefined;
  const limit = parseInt(searchParams.get("limit") || "100", 10);
  const skip = parseInt(searchParams.get("skip") || "0", 10);
  const exportAll = searchParams.get("export") === "true";

  try {
    if (exportAll) {
      // Export mode: fetch all records matching filter without pagination cap
      const items = await getAllCopyEventsForExport({
        startDate,
        endDate,
        couponCode,
        page,
      });
      return NextResponse.json({ ok: true, items, count: items.length });
    }

    const [summary, events] = await Promise.all([
      getAnalyticsSummary({ startDate, endDate, couponCode, page }),
      getCopyEventsList({ startDate, endDate, couponCode, page, limit, skip }),
    ]);

    return NextResponse.json({
      ok: true,
      summary,
      events,
    });
  } catch (err) {
    console.error("Failed to fetch analytics:", err);
    return NextResponse.json({ error: "Failed to fetch analytics" }, { status: 500 });
  }
}

export async function DELETE(request) {
  const session = requireAdmin(request);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body = {};
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const { startDate, endDate, couponCode, deleteAll } = body;

  try {
    const result = await deleteCopyEvents({
      startDate,
      endDate,
      couponCode,
      deleteAll: Boolean(deleteAll),
    });

    return NextResponse.json({ ok: true, deletedCount: result.deletedCount });
  } catch (err) {
    console.error("Failed to delete analytics records:", err);
    return NextResponse.json(
      { error: err.message || "Failed to delete analytics records" },
      { status: 400 }
    );
  }
}
