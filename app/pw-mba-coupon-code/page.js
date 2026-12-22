import ExamCouponContent from "../components/ExamCouponContent";
import { getSiteData } from "../../lib/siteData";

export const metadata = {
  title: "PW MBA Coupon Code 2026-2027: CAT & GMAT Wallah Discount | Priyanshu",
  description:
    "Verified PW MBA coupon code active for 2026 and 2027. Save up to Rs. 500 on MBA Wallah CAT, OMETs (XAT, SNAP, NMAT), and GMAT Stellar batches on pw.live. Verified by Priyanshu Shekhar, IIT Patna.",
  authors: [{ name: "Priyanshu Shekhar", url: "https://www.coupondaily.in/about" }],
  alternates: { canonical: "https://www.coupondaily.in/pw-mba-coupon-code" },
  openGraph: {
    type: "article",
    locale: "en_IN",
    url: "https://www.coupondaily.in/pw-mba-coupon-code",
    title: "PW MBA Coupon Code 2026-2027: Discount on CAT & GMAT Wallah Batches",
    description:
      "Verified PW MBA coupon code for MBA Core, MBA Pro, MBA Pioneer (CAT + OMETs), and GMAT Stellar batches on pw.live.",
    images: [{ url: "/priyanshu.jpg", width: 800, height: 800, alt: "Priyanshu - PW MBA Coupon Code" }],
  },
};

function buildJsonLd(data) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": "https://www.coupondaily.in/pw-mba-coupon-code#article",
        headline: "PW MBA Coupon Code 2026-2027: Verified Discount on CAT & GMAT Batches",
        image: "https://www.coupondaily.in/og-image.png",
        author: { "@id": "https://www.coupondaily.in/#person" },
        publisher: { "@id": "https://www.coupondaily.in/#organization" },
        datePublished: "2026-12-01",
        dateModified: data.couponCodes.primary.lastVerified,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": "https://www.coupondaily.in/pw-mba-coupon-code",
        },
        inLanguage: "en-IN",
      },
      {
        "@type": "WebPage",
        "@id": "https://www.coupondaily.in/pw-mba-coupon-code#webpage",
        url: "https://www.coupondaily.in/pw-mba-coupon-code",
        name: "PW MBA Coupon Code 2026-2027: Discount on CAT & GMAT Batches",
        isPartOf: { "@id": "https://www.coupondaily.in/#website" },
        author: { "@id": "https://www.coupondaily.in/#person" },
        inLanguage: "en-IN",
        datePublished: "2026-12-01",
        dateModified: data.couponCodes.primary.lastVerified,
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.coupondaily.in/pw-mba-coupon-code#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.coupondaily.in" },
          { "@type": "ListItem", position: 2, name: "PW Coupon Code", item: "https://www.coupondaily.in/pw-coupon-code" },
          { "@type": "ListItem", position: 3, name: "PW MBA Coupon Code", item: "https://www.coupondaily.in/pw-mba-coupon-code" },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.coupondaily.in/pw-mba-coupon-code#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "What is the verified PW MBA coupon code for CAT and GMAT?",
            acceptedAnswer: {
              "@type": "Answer",
              text: `The verified PW MBA coupon code is ${data.codes.universal}. Apply it at checkout on pw.live or the PW app to save up to Rs. 500 on MBA Wallah CAT, OMETs, and GMAT Stellar batches.`,
            },
          },
          {
            "@type": "Question",
            name: "Does the PW coupon code work on GMAT Stellar batches?",
            acceptedAnswer: {
              "@type": "Answer",
              text: `Yes, code ${data.codes.universal} works on GMAT Stellar 6.0, GMAT Stellar 7.0, and GMAT Stellar Pro batches as well as CAT 2026 and CAT 2027 programs.`,
            },
          },
          {
            "@type": "Question",
            name: "What is the difference between MBA Core and MBA Pro?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "MBA Core focuses strictly on CAT preparation (VARC, DILR, QA), whereas MBA Pro covers CAT plus OMETs (XAT, SNAP, NMAT, CMAT) along with GDPI and WAT interview preparation.",
            },
          },
        ],
      },
    ],
  };
}

const MBA_EDITORIAL_INSIGHTS = [
  {
    icon: "",
    heading: "MBA Core vs MBA Pro vs MBA Pioneer: Which One to Pick",
    body: "If you are only targeting IIMs via CAT, MBA Core covers VARC, DILR, and Quantitative Aptitude cleanly. If you also plan to write XAT, SNAP, NMAT, or CMAT, MBA Pro includes non-CAT topics, decision-making modules, and GDPI mentorship. Both accept the ambassador code at checkout.",
  },
  {
    icon: "",
    heading: "GMAT Stellar Batches Also Accept the Universal Code",
    body: "Many students assume global test-prep batches like GMAT Stellar are excluded from PW ambassador codes. The universal code applies to GMAT Stellar 6.0, 7.0, and GMAT Stellar Pro on pw.live without any separate code required.",
  },
  {
    icon: "",
    heading: "When to Enroll for CAT 2027",
    body: "Starting between November and March gives you 8 to 11 months before November CAT, which leaves enough time for concept building before switching to full-length mock analysis in July and August.",
  },
];

const MBA_COMPARISON_HEADERS = ["MBA Batch", "Exams Covered", "Typical Batch Price", "Code Discount", "Notes"];
const MBA_COMPARISON_TABLE = [
  ["MBA Core 2027", "CAT", "Rs. 6,999 - Rs. 9,999", { type: "active", value: "Rs. 500 OFF" }, "Core CAT VARC, DILR, QA"],
  ["MBA Pro 2027", "CAT + XAT + SNAP + NMAT + CMAT", "Rs. 9,999 - Rs. 14,999", { type: "active", value: "Rs. 500 OFF" }, "Includes OMETs & GDPI prep"],
  ["MBA Pioneer 2027", "CAT + OMETs", "Rs. 7,999 - Rs. 11,999", { type: "active", value: "Rs. 500 OFF" }, "Hinglish and English options"],
  ["GMAT Stellar Series", "GMAT Focus Edition", "Rs. 12,000 - Rs. 20,000", { type: "active", value: "Rs. 500 OFF" }, "Global MBA prep"],
];

export default async function PWMbaCouponCodePage() {
  const data = await getSiteData();
  const jsonLd = buildJsonLd(data);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ExamCouponContent
        codes={[data.codes.universal]}
        examName="MBA (CAT & GMAT)"
        h1="PW MBA Coupon Code 2026-2027: Verified Discount on CAT & GMAT Wallah Batches"
        subtitle="Apply the verified PW MBA coupon code at checkout on pw.live to save up to Rs. 500 on MBA Core, MBA Pro, MBA Pioneer (CAT + OMETs), and GMAT Stellar batches."
        heroBadge="MBA Wallah"
        pwUrl="https://pw.live/study/batches/all/mba"
        discountText="Up to Rs. 500 OFF on CAT & GMAT Batches"
        introText={`MBA Wallah by Physics Wallah covers management entrance exams in India and abroad, led by CAT, XAT, SNAP, NMAT, CMAT, and GMAT Focus Edition batches. Unlike traditional coaching programs that charge Rs. 40,000 to Rs. 70,000, MBA Wallah batches are priced in the Rs. 6,999 to Rs. 19,999 range.

Because almost all full-length CAT and GMAT batches are priced above Rs. 4,999, applying the verified ambassador code ${data.codes.universal} at checkout unlocks the flat Rs. 500 maximum tier discount on top of existing platform offers.`}
        eligibilityNote="Works on all paid MBA Wallah CAT, OMETs, and GMAT Stellar batches on pw.live and the PW mobile app for both new and existing accounts."
        editorialInsights={MBA_EDITORIAL_INSIGHTS}
        comparisonTitle="MBA Wallah Batch & Discount Comparison (CAT & GMAT)"
        comparisonHeaders={MBA_COMPARISON_HEADERS}
        comparisonTable={MBA_COMPARISON_TABLE}
        bestTimeNote="CAT takes place in late November every year, while GMAT runs year-round. Enrolling in MBA Pioneer or MBA Core early gives you time to build Quantitative Aptitude and DILR speed before full-length mock season begins."
        batches={[
          { name: "MBA Core 2027", category: "CAT Foundation" },
          { name: "MBA Pro 2027", category: "CAT + OMETs + GDPI" },
          { name: "MBA Pioneer 2027", category: "CAT Comprehensive (Hinglish/English)" },
          { name: "GMAT Stellar Pro", category: "GMAT Focus Edition" },
          { name: "MBA Power / Elite", category: "Practice & Booster" },
        ]}
        faq={[
          {
            q: "What is the current PW MBA coupon code?",
            a: `Use ${data.codes.universal} at checkout on pw.live to get Rs. 500 off on MBA Wallah batches priced above Rs. 4,999.`,
          },
          {
            q: "Does this code work on GMAT Stellar batches too?",
            a: `Yes, ${data.codes.universal} works on GMAT Stellar 6.0, 7.0, and GMAT Stellar Pro batches.`,
          },
          {
            q: "Can I use a separate code for MBA test series?",
            a: `For standalone PW test series packages, check our PW Test Series Coupon Code page for code ${data.codes.testSeries}.`,
          },
        ]}
        relatedLinks={[
          { href: "/pw-test-series-coupon-code", label: "PW Test Series Coupon Code", desc: `Code ${data.codes.testSeries} for mock test packages` },
          { href: "/pw-skills-coupon-code", label: "PW Skills Coupon Code", desc: "Data, Finance & AI career courses" },
          { href: "/pw-store-coupon-code", label: "PW Store Coupon Code", desc: "Rs. 200 off on printed CAT books & modules" },
          { href: "/coupons", label: "All Active PW Coupon Codes", desc: "Browse all currently verified codes" },
        ]}
      />
    </>
  );
}
