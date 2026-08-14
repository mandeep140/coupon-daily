import staticData from "../public/data/coupons.json";
import { getCouponSettings } from "./couponSettings";

/**
 * Returns the full static site dataset (batches, FAQs, ambassador info, etc.)
 * with the `codes` field replaced by the live, database-backed coupon codes.
 *
 * Use this instead of importing public/data/coupons.json directly in any
 * Server Component that needs the current coupon code — it guarantees the
 * value shown always matches what the admin panel last published, without
 * requiring a rebuild or redeploy.
 *
 * This is an async Server Component-only helper (it hits the database via
 * a cached function), so it cannot be used in Client Components. Client
 * Components that need the code should receive it as a prop from a parent
 * Server Component instead.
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
