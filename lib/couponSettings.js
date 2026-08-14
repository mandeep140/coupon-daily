import { unstable_cache, revalidateTag } from "next/cache";
import { getDb } from "./mongodb";
import staticData from "../public/data/coupons.json";

const COLLECTION = "couponSettings";
const SETTINGS_ID = "current"; // singleton document id
export const COUPON_CACHE_TAG = "coupon-settings";

/**
 * Fallback values used only if the database is unreachable or has never
 * been seeded. Keeps the site rendering even if MongoDB has a hiccup.
 */
const FALLBACK = {
  universal: staticData.codes.universal,
  store: staticData.codes.store,
  universalLastUpdated: staticData.couponCodes.primary.lastVerified,
  storeLastUpdated: staticData.couponCodes.store.lastVerified,
};

/**
 * Reads the current coupon settings document. Creates it with fallback
 * values on first read if it does not exist yet.
 *
 * Returns: { universal, store, universalLastUpdated, storeLastUpdated }
 * (field names mirror the shape of the static coupons.json `codes` object
 * so callers can swap `data.codes` for this without renaming usages)
 *
 * Cached with a Next.js cache tag so all server-rendered pages that read
 * this value stay statically cached (fast + crawlable) until the admin
 * updates a code, at which point `revalidateTag(COUPON_CACHE_TAG)` is
 * called and every page picks up the new value on its next request —
 * no redeploy required.
 */
export const getCouponSettings = unstable_cache(
  async () => fetchCouponSettings(),
  ["coupon-settings"],
  { tags: [COUPON_CACHE_TAG], revalidate: 300 }
);

async function fetchCouponSettings() {
  try {
    const db = await getDb();
    const col = db.collection(COLLECTION);
    let doc = await col.findOne({ _id: SETTINGS_ID });

    if (!doc) {
      const now = new Date().toISOString();
      doc = {
        _id: SETTINGS_ID,
        universalCode: FALLBACK.universal,
        storeCode: FALLBACK.store,
        universalLastUpdated: now,
        storeLastUpdated: now,
        history: [],
      };
      await col.insertOne(doc);
    }

    return {
      universal: doc.universalCode,
      store: doc.storeCode,
      universalLastUpdated: doc.universalLastUpdated,
      storeLastUpdated: doc.storeLastUpdated,
    };
  } catch (err) {
    console.error("getCouponSettings: falling back to static defaults —", err.message);
    return {
      ...FALLBACK,
    };
  }
}

/**
 * Updates one of the two managed codes ("universal" | "store") and records
 * the change in the history log. Returns the updated settings document.
 */
export async function updateCouponCode({ target, code, updatedBy = "admin" }) {
  if (!["universal", "store"].includes(target)) {
    throw new Error('target must be "universal" or "store"');
  }
  const trimmed = String(code || "").trim();
  if (!trimmed) {
    throw new Error("code must not be empty");
  }

  const db = await getDb();
  const col = db.collection(COLLECTION);
  const now = new Date().toISOString();

  const codeField = target === "universal" ? "universalCode" : "storeCode";
  const dateField = target === "universal" ? "universalLastUpdated" : "storeLastUpdated";

  const historyEntry = {
    target,
    code: trimmed,
    updatedAt: now,
    updatedBy,
  };

  const result = await col.findOneAndUpdate(
    { _id: SETTINGS_ID },
    {
      $set: { [codeField]: trimmed, [dateField]: now },
      $push: { history: { $each: [historyEntry], $position: 0, $slice: 100 } },
    },
    { upsert: true, returnDocument: "after" }
  );

  // Invalidate the cached settings so every server-rendered page picks up
  // the new code and date on its very next request.
  revalidateTag(COUPON_CACHE_TAG);

  return result;
}

/**
 * Returns the most recent history entries (newest first), capped at `limit`.
 */
export async function getCouponHistory(limit = 20) {
  try {
    const db = await getDb();
    const col = db.collection(COLLECTION);
    const doc = await col.findOne(
      { _id: SETTINGS_ID },
      { projection: { history: { $slice: limit } } }
    );
    return doc?.history || [];
  } catch (err) {
    console.error("getCouponHistory: could not reach database —", err.message);
    return [];
  }
}
