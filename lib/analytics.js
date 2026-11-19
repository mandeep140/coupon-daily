import { getDb } from "./mongodb.js";

const COLLECTION = "couponCopyEvents";

let indexesEnsured = false;
async function ensureIndexes(col) {
  if (indexesEnsured) return;
  try {
    await col.createIndex({ createdAt: -1 });
    await col.createIndex({ couponCode: 1, createdAt: -1 });
    await col.createIndex({ page: 1, createdAt: -1 });
    indexesEnsured = true;
  } catch (err) {
    console.error("Failed to ensure indexes for couponCopyEvents:", err);
  }
}

function buildQuery({ startDate, endDate, couponCode, page }) {
  const query = {};

  if (couponCode && couponCode !== "all") {
    query.couponCode = couponCode.trim().toUpperCase();
  }

  if (page && page !== "all") {
    query.page = page.trim();
  }

  if (startDate || endDate) {
    query.createdAt = {};
    if (startDate) {
      if (/^\d{4}-\d{2}-\d{2}$/.test(startDate)) {
        query.createdAt.$gte = new Date(`${startDate}T00:00:00+05:30`);
      } else {
        const start = new Date(startDate);
        start.setHours(0, 0, 0, 0);
        query.createdAt.$gte = start;
      }
    }
    if (endDate) {
      if (/^\d{4}-\d{2}-\d{2}$/.test(endDate)) {
        query.createdAt.$lte = new Date(`${endDate}T23:59:59.999+05:30`);
      } else {
        const end = new Date(endDate);
        end.setHours(23, 59, 59, 999);
        query.createdAt.$lte = end;
      }
    }
  }

  return query;
}

/**
 * Record a new coupon copy action.
 */
export async function recordCopyEvent({ code, page, section, userAgent = "" }) {
  if (!code || typeof code !== "string" || !code.trim()) {
    return null;
  }
  const db = await getDb();
  const col = db.collection(COLLECTION);
  await ensureIndexes(col);

  const doc = {
    couponCode: code.trim().toUpperCase(),
    page: String(page || "/").slice(0, 250),
    section: String(section || "default").slice(0, 150),
    userAgent: String(userAgent || "").slice(0, 300),
    createdAt: new Date(),
  };

  const res = await col.insertOne(doc);
  return { id: res.insertedId, ...doc };
}

/**
 * Get aggregated analytics stats based on filters.
 */
export async function getAnalyticsSummary({ startDate, endDate, couponCode, page } = {}) {
  const db = await getDb();
  const col = db.collection(COLLECTION);
  await ensureIndexes(col);

  const query = buildQuery({ startDate, endDate, couponCode, page });

  const totalCopies = await col.countDocuments(query);

  // Today count (aligned with IST)
  const istNow = new Date(Date.now() + 5.5 * 60 * 60 * 1000);
  const istDateStr = istNow.toISOString().slice(0, 10);
  const todayStart = new Date(`${istDateStr}T00:00:00+05:30`);
  const todayCount = await col.countDocuments({
    ...query,
    createdAt: { $gte: todayStart },
  });

  // Last 7 days count
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
  sevenDaysAgo.setHours(0, 0, 0, 0);
  const weekCount = await col.countDocuments({
    ...query,
    createdAt: { $gte: sevenDaysAgo },
  });

  // Breakdown by Coupon Code
  const couponAgg = await col
    .aggregate([
      { $match: query },
      { $group: { _id: "$couponCode", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 20 },
    ])
    .toArray();

  const breakdownByCoupon = couponAgg.map((item) => ({
    couponCode: item._id || "UNKNOWN",
    count: item.count,
    percentage: totalCopies > 0 ? Math.round((item.count / totalCopies) * 100) : 0,
  }));

  // Breakdown by Page
  const pageAgg = await col
    .aggregate([
      { $match: query },
      { $group: { _id: "$page", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 15 },
    ])
    .toArray();

  const breakdownByPage = pageAgg.map((item) => ({
    page: item._id || "/",
    count: item.count,
    percentage: totalCopies > 0 ? Math.round((item.count / totalCopies) * 100) : 0,
  }));

  // Breakdown by Section
  const sectionAgg = await col
    .aggregate([
      { $match: query },
      { $group: { _id: "$section", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 15 },
    ])
    .toArray();

  const breakdownBySection = sectionAgg.map((item) => ({
    section: item._id || "default",
    count: item.count,
    percentage: totalCopies > 0 ? Math.round((item.count / totalCopies) * 100) : 0,
  }));

  // Daily Trend (last 30 days or filtered range)
  const dailyAgg = await col
    .aggregate([
      { $match: query },
      {
        $group: {
          _id: {
            $dateToString: { format: "%Y-%m-%d", date: "$createdAt", timezone: "+05:30" },
          },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
      { $limit: 60 },
    ])
    .toArray();

  const dailyTrend = dailyAgg.map((item) => ({
    date: item._id,
    count: item.count,
  }));

  // Available unique coupons & pages for filters
  const [availableCoupons, availablePages] = await Promise.all([
    col.distinct("couponCode"),
    col.distinct("page"),
  ]);

  return {
    totalCopies,
    todayCount,
    weekCount,
    breakdownByCoupon,
    breakdownByPage,
    breakdownBySection,
    dailyTrend,
    availableCoupons: availableCoupons.filter(Boolean).sort(),
    availablePages: availablePages.filter(Boolean).sort(),
  };
}

/**
 * Fetch raw copy logs with pagination.
 */
export async function getCopyEventsList({
  startDate,
  endDate,
  couponCode,
  page,
  limit = 100,
  skip = 0,
} = {}) {
  const db = await getDb();
  const col = db.collection(COLLECTION);
  await ensureIndexes(col);

  const query = buildQuery({ startDate, endDate, couponCode, page });
  const safeLimit = Math.min(Math.max(1, parseInt(limit, 10) || 100), 1000);
  const safeSkip = Math.max(0, parseInt(skip, 10) || 0);

  const [items, total] = await Promise.all([
    col
      .find(query)
      .sort({ createdAt: -1 })
      .skip(safeSkip)
      .limit(safeLimit)
      .toArray(),
    col.countDocuments(query),
  ]);

  return {
    items: items.map((doc) => ({
      id: doc._id.toString(),
      couponCode: doc.couponCode,
      page: doc.page,
      section: doc.section,
      createdAt: doc.createdAt ? doc.createdAt.toISOString() : null,
      userAgent: doc.userAgent || "",
    })),
    total,
    limit: safeLimit,
    skip: safeSkip,
  };
}

/**
 * Fetch all copy events for export without pagination limits.
 * Uses projection to only retrieve export fields, minimizing memory and transfer.
 */
export async function getAllCopyEventsForExport({
  startDate,
  endDate,
  couponCode,
  page,
  maxLimit = 500000,
} = {}) {
  const db = await getDb();
  const col = db.collection(COLLECTION);
  await ensureIndexes(col);

  const query = buildQuery({ startDate, endDate, couponCode, page });

  const items = await col
    .find(query, {
      projection: {
        couponCode: 1,
        page: 1,
        section: 1,
        userAgent: 1,
        createdAt: 1,
      },
    })
    .sort({ createdAt: -1 })
    .limit(maxLimit)
    .toArray();

  return items.map((doc) => ({
    couponCode: doc.couponCode || "",
    page: doc.page || "/",
    section: doc.section || "",
    userAgent: doc.userAgent || "",
    createdAt: doc.createdAt ? doc.createdAt.toISOString() : null,
  }));
}

/**
 * Delete records by filter criteria.
 */
export async function deleteCopyEvents({ startDate, endDate, couponCode, deleteAll = false } = {}) {
  const db = await getDb();
  const col = db.collection(COLLECTION);

  if (deleteAll) {
    const res = await col.deleteMany({});
    return { deletedCount: res.deletedCount };
  }

  const query = buildQuery({ startDate, endDate, couponCode });
  if (Object.keys(query).length === 0) {
    throw new Error("Must provide at least one filter criterion (date range or coupon) to delete.");
  }

  const res = await col.deleteMany(query);
  return { deletedCount: res.deletedCount };
}
