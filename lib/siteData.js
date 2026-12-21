import staticData from "../public/data/coupons.json";
import { getCouponSettings } from "./couponSettings";

/**
 * Returns the full static site dataset (batches, FAQs, ambassador info, etc.)
 * with the `codes` field replaced by the live, database-backed coupon codes.
 *
 * getCouponSettings() now always reads directly from MongoDB — no cache layer,
 * no JSON fallback — so the code shown is always what was last saved in the
 * admin panel.
 *
 * This is an async Server Component-only helper. Client Components that need
 * the code should receive it as a prop from a parent Server Component.
 */
export async function getSiteData() {
  const settings = await getCouponSettings();
  return {
    ...staticData,
    codes: {
      universal: settings.universal,
      store: settings.store,
      jee: settings.jee,
      say100: settings.say100,
      testSeries: settings.testSeries || "SCN2027",
      ca: settings.ca || "TOP200",
    },
    couponCodes: {
      ...staticData.couponCodes,
      primary: {
        ...staticData.couponCodes.primary,
        code: settings.universal,
        lastVerified: settings.universalLastUpdated,
      },
      store: {
        ...staticData.couponCodes.store,
        code: settings.store,
        lastVerified: settings.storeLastUpdated,
      },
      jee: {
        code: settings.jee,
        label: "PW JEE / NEET / Foundation Code",
        lastVerified: settings.jeeLastUpdated,
        status: "Active",
      },
      testSeries: {
        code: settings.testSeries || "SCN2027",
        label: "PW Test Series Coupon Code",
        lastVerified: settings.testSeriesLastUpdated || new Date().toISOString(),
        status: "Active",
      },
      ca: {
        code: settings.ca || "TOP200",
        label: "PW CA Coupon Code",
        lastVerified: settings.caLastUpdated || new Date().toISOString(),
        status: "Active",
      },
    },
    couponHistory: (staticData.couponHistory || []).map((item) => {
      if (item.status === "Active") {
        return {
          ...item,
          code: settings.universal,
        };
      }
      return item;
    }),
    coupons: staticData.coupons.map((c) => {
      if (c.id === "pw-coupon-ca" || c.category === "ca") {
        return { ...c, code: settings.ca || "TOP200", lastVerified: settings.caLastUpdated || new Date().toISOString() };
      }
      if (c.id === "pw-coupon-test-series" || c.category === "test-series") {
        return { ...c, code: settings.testSeries || "SCN2027", lastVerified: settings.testSeriesLastUpdated || new Date().toISOString() };
      }
      if (c.id === "pw-coupon-say100" || c.category === "jee") {
        return { ...c, code: settings.jee, lastVerified: settings.jeeLastUpdated };
      }
      if (c.category === "all") {
        return { ...c, code: settings.universal, lastVerified: settings.universalLastUpdated };
      }
      return c;
    }),
    batches: staticData.batches.map((b) => ({
      ...b,
      couponCode: b.category === "ca" ? settings.ca || "TOP200" : settings.universal,
    })),
  };
}
