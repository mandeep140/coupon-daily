import { getDb } from "./mongodb.js";

const COLLECTION = "couponSettings";
const SETTINGS_ID = "current"; // singleton document id

/**
 * Reads the current coupon settings document directly from MongoDB.
 * No cache layer — every call hits the database so the code shown on
 * the site always reflects whatever the admin panel last saved.
 *
 * If the document has never been seeded, it is created with the provided
 * defaults passed in from the caller (or throws if no defaults given).
 *
 * Returns: { universal, store, universalLastUpdated, storeLastUpdated }
 */
export async function getCouponSettings() {
  const fallback = {
    universal: "6200IEAI",
    store: "RBC200",
    jee: "SAY100",
    say100: "SAY100",
    testSeries: "SCN2027",
    ca: "TOP200",
    universalLastUpdated: new Date().toISOString(),
    storeLastUpdated: new Date().toISOString(),
    jeeLastUpdated: new Date().toISOString(),
    testSeriesLastUpdated: new Date().toISOString(),
    caLastUpdated: new Date().toISOString(),
  };

  try {
    const db = await getDb();
    const col = db.collection(COLLECTION);
    let doc = await col.findOne({ _id: SETTINGS_ID });

    if (!doc) {
      const now = new Date().toISOString();
      doc = {
        _id: SETTINGS_ID,
        universalCode: "6200IEAI",
        storeCode: "RBC200",
        jeeCode: "SAY100",
        testSeriesCode: "SCN2027",
        caCode: "TOP200",
        universalLastUpdated: now,
        storeLastUpdated: now,
        jeeLastUpdated: now,
        testSeriesLastUpdated: now,
        caLastUpdated: now,
        history: [],
      };
      await col.insertOne(doc);
    }

    return {
      universal: doc.universalCode || fallback.universal,
      store: doc.storeCode || fallback.store,
      jee: doc.jeeCode || fallback.jee,
      say100: doc.jeeCode || fallback.say100,
      testSeries: doc.testSeriesCode || fallback.testSeries,
      ca: doc.caCode || fallback.ca,
      universalLastUpdated: doc.universalLastUpdated || fallback.universalLastUpdated,
      storeLastUpdated: doc.storeLastUpdated || fallback.storeLastUpdated,
      jeeLastUpdated: doc.jeeLastUpdated || fallback.jeeLastUpdated,
      testSeriesLastUpdated: doc.testSeriesLastUpdated || fallback.testSeriesLastUpdated,
      caLastUpdated: doc.caLastUpdated || fallback.caLastUpdated,
    };
  } catch (err) {
    console.warn("MongoDB connection fallback triggered in getCouponSettings:", err.message);
    return fallback;
  }
}

/**
 * Updates one of the managed codes ("universal" | "store" | "jee" | "say100" | "testSeries" | "ca") and records
 * the change in the history log. Returns the updated settings document.
 */
export async function updateCouponCode({ target, code, updatedBy = "admin" }) {
  if (!["universal", "store", "jee", "say100", "testSeries", "ca"].includes(target)) {
    throw new Error('target must be "universal", "store", "jee", "testSeries", or "ca"');
  }
  const trimmed = String(code || "").trim();
  if (!trimmed) {
    throw new Error("code must not be empty");
  }

  const db = await getDb();
  const col = db.collection(COLLECTION);
  const now = new Date().toISOString();

  const normalizedTarget = target === "say100" ? "jee" : target;
  const codeField =
    normalizedTarget === "universal"
      ? "universalCode"
      : normalizedTarget === "store"
      ? "storeCode"
      : normalizedTarget === "testSeries"
      ? "testSeriesCode"
      : normalizedTarget === "ca"
      ? "caCode"
      : "jeeCode";
  const dateField =
    normalizedTarget === "universal"
      ? "universalLastUpdated"
      : normalizedTarget === "store"
      ? "storeLastUpdated"
      : normalizedTarget === "testSeries"
      ? "testSeriesLastUpdated"
      : normalizedTarget === "ca"
      ? "caLastUpdated"
      : "jeeLastUpdated";

  const historyEntry = {
    target: normalizedTarget,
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

  return result;
}

/**
 * Returns the most recent history entries (newest first), capped at `limit`.
 */
export async function getCouponHistory(limit = 20) {
  const db = await getDb();
  const col = db.collection(COLLECTION);
  const doc = await col.findOne(
    { _id: SETTINGS_ID },
    { projection: { history: { $slice: limit } } }
  );
  return doc?.history || [];
}
