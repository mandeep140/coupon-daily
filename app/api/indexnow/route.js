/**
 * IndexNow API Route
 *
 * Submits URLs to Bing (IndexNow) for immediate crawling.
 *
 * Usage (POST):
 *   POST /api/indexnow
 *   Body: { "urls": ["https://www.coupondaily.in/pw-coupon-code"] }
 *   OR omit body to submit all main URLs.
 *
 * Security: Protected by INDEXNOW_SECRET environment variable.
 * Set INDEXNOW_SECRET in Vercel environment variables.
 *
 * Reference: https://www.indexnow.org/documentation
 */

const INDEXNOW_KEY = "a8ea9833fc881344aa073e5814e69f05";
const BASE_URL = "https://www.coupondaily.in";

const DEFAULT_URLS = [
  `${BASE_URL}`,
  `${BASE_URL}/pw-coupon-code`,
  `${BASE_URL}/coupons`,
  `${BASE_URL}/pw-store-coupon-code`,
  `${BASE_URL}/pw-jee-coupon-code`,
  `${BASE_URL}/pw-neet-coupon-code`,
  `${BASE_URL}/pw-gate-coupon-code`,
  `${BASE_URL}/pw-upsc-coupon-code`,
  `${BASE_URL}/pw-ssc-coupon-code`,
  `${BASE_URL}/pw-skills-coupon-code`,
  `${BASE_URL}/pw-vidyapeeth-coupon-code`,
  `${BASE_URL}/pw-test-series-coupon-code`,
  `${BASE_URL}/pw-mba-coupon-code`,
  `${BASE_URL}/pw-iit-jam-coupon-code`,
  `${BASE_URL}/pw-clat-coupon-code`,
  `${BASE_URL}/pw-ca-coupon-code`,
  `${BASE_URL}/pw-cs-executive-coupon-code`,
  `${BASE_URL}/pw-acca-coupon-code`,
  `${BASE_URL}/pw-ugc-net-coupon-code`,
  `${BASE_URL}/pw-csir-net-coupon-code`,
  `${BASE_URL}/pw-banking-coupon-code`,
  `${BASE_URL}/pw-railway-coupon-code`,
  `${BASE_URL}/pw-bpsc-coupon-code`,
  `${BASE_URL}/pw-judiciary-coupon-code`,
  `${BASE_URL}/pw-vishwas-diwas-coupon-code`,
  `${BASE_URL}/how-to-use-pw-coupon-code`,
  `${BASE_URL}/how-we-verify`,
  `${BASE_URL}/about`,
  `${BASE_URL}/courses`,
  `${BASE_URL}/resources`,
  `${BASE_URL}/editorial-policy`,
  `${BASE_URL}/affiliate-disclosure`,
  `${BASE_URL}/privacy-policy`,
  `${BASE_URL}/blog`,
  `${BASE_URL}/blog/pw-coupon-code-kaise-use-kare-2026`,
  `${BASE_URL}/blog/physics-wallah-goat-sale-july-2026`,
  `${BASE_URL}/blog/5-ways-to-save-money-on-pw-courses`,
  `${BASE_URL}/blog/pw-batch-wise-coupon-codes-list-2026`,
  `${BASE_URL}/blog/pw-vidyapeeth-offline-center-coupon-code-2026`,
  `${BASE_URL}/blog/pw-coupon-code-not-working-fix`,
  `${BASE_URL}/blog/lakshya-vs-arjuna-vs-yakeen-batch-comparison-2027`,
  `${BASE_URL}/blog/pwsat-scholarship-test-2026-complete-guide`,
  `${BASE_URL}/blog/pw-coupon-code-vs-promo-code-vs-referral-code`,
  `${BASE_URL}/blog/pw-foundation-coupon-code-class-6-to-10`,
  `${BASE_URL}/blog/pw-guru-purnima-sale-july-2026`,
  `${BASE_URL}/blog/how-to-find-genuine-pw-coupon-codes`,
  `${BASE_URL}/blog/best-time-to-buy-pw-courses-2026`,
  `${BASE_URL}/blog/pw-independence-day-sale-august-2026`,
  `${BASE_URL}/blog/pw-store-coupon-code-2026`,
  `${BASE_URL}/blog/pw-coupon-code-expired-fix`,
  `${BASE_URL}/blog/pw-coupon-code-step-by-step-screenshots`,
  `${BASE_URL}/blog/physics-wallah-vs-unacademy-vedantu-pricing-comparison`,
  `${BASE_URL}/blog/pw-gandhi-jayanti-offer-2026-coupon-code`,
  `${BASE_URL}/blog/pw-diwali-sale-2026-coupon-code-offers`,
  `${BASE_URL}/blog/pw-prayas-batch-coupon-code-2027-dropper`,
  `${BASE_URL}/blog/pw-coupon-code-1000-off-maximum-discount-guide`,
  `${BASE_URL}/blog/pw-say100-coupon-code-jee-neet-foundation`,
  `${BASE_URL}/blog/pw-gyan-utsav-diwali-mela-2026-neet-offers`,
  `${BASE_URL}/blog/pw-onlyias-srijan-prelims-2027`,
  `${BASE_URL}/blog/pw-onlyias-foundation-2028-pinnacle-sankalp`,
  `${BASE_URL}/blog/pw-upsc-optional-sociology-psir-anthropology-2027`,
  `${BASE_URL}/blog/pw-skillswallah-ai-engineer-program-coupon-code`,
  `${BASE_URL}/blog/pw-parakram-gate-2028-cs-it-batch-b-coupon-code`,
  `${BASE_URL}/blog/pw-shreshth-gate-2029-cs-it-batch-b-coupon-code`,
  `${BASE_URL}/blog/pw-parakram-shreshth-ese-gate-2028-2029-batch-b`,
  `${BASE_URL}/blog/pw-ssc-banking-railway-mahapack-coupon-code-comparison`,
  `${BASE_URL}/blog/pw-upcoming-sales-events-calendar-2027`,
  `${BASE_URL}/blog/pw-board-exam-crash-course-jee-neet-reality-check-2027`,
  `${BASE_URL}/blog/pw-ca-coupon-code-foundation-inter-final`,
];

export async function POST(request) {
  // Optional: protect with a secret header for automated triggers
  const secret = process.env.INDEXNOW_SECRET;
  if (secret) {
    const authHeader = request.headers.get("x-indexnow-secret");
    if (authHeader !== secret) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { "Content-Type": "application/json" },
      });
    }
  }

  let urlsToSubmit = DEFAULT_URLS;

  try {
    const body = await request.json().catch(() => null);
    if (body?.urls && Array.isArray(body.urls) && body.urls.length > 0) {
      urlsToSubmit = body.urls;
    }
  } catch {
    // Use default URLs if body parsing fails
  }

  const payload = {
    host: "www.coupondaily.in",
    key: INDEXNOW_KEY,
    keyLocation: `${BASE_URL}/${INDEXNOW_KEY}.txt`,
    urlList: urlsToSubmit,
  };

  try {
    const response = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: {
        "Content-Type": "application/json; charset=utf-8",
      },
      body: JSON.stringify(payload),
    });

    const statusText = response.status === 200
      ? "Success"
      : response.status === 202
        ? "Accepted"
        : `HTTP ${response.status}`;

    return new Response(
      JSON.stringify({
        success: response.ok || response.status === 202,
        status: response.status,
        statusText,
        urlsSubmitted: urlsToSubmit.length,
        urls: urlsToSubmit,
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({
        success: false,
        error: error.message,
        urlsSubmitted: 0,
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}

export async function GET() {
  return new Response(
    JSON.stringify({
      message: "IndexNow API. Use POST to submit URLs.",
      key: INDEXNOW_KEY,
      keyLocation: `${BASE_URL}/${INDEXNOW_KEY}.txt`,
      totalUrls: DEFAULT_URLS.length,
    }),
    {
      status: 200,
      headers: { "Content-Type": "application/json" },
    }
  );
}
