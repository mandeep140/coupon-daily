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
    },
    coupons: staticData.coupons.map((c) =>
      c.category === "all"
        ? { ...c, code: settings.universal, lastVerified: settings.universalLastUpdated }
        : c
    ),
    batches: staticData.batches.map((b) => ({ ...b, couponCode: settings.universal })),
  };
}
