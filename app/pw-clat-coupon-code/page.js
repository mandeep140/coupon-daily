import ExamCouponContent from "../components/ExamCouponContent";
import { getSiteData } from "../../lib/siteData";

export const metadata = {
  title: "PW CLAT Coupon Code 2026-2027: Law Wallah CLAT & AILET Discount | Priyanshu",
  description:
    "Verified PW CLAT & Law coupon code active for 2026 and 2027. Save up to Rs. 500 on Law Wallah batches: CLAT Pro, CLAT Rank Booster, CLAT Zenith, and CLAT PG on pw.live.",
  authors: [{ name: "Priyanshu Shekhar", url: "https://www.coupondaily.in/about" }],
  alternates: { canonical: "https://www.coupondaily.in/pw-clat-coupon-code" },
  openGraph: {
    type: "article",
    locale: "en_IN",
    url: "https://www.coupondaily.in/pw-clat-coupon-code",
    title: "PW CLAT Coupon Code 2026-2027: Law Wallah Batch Discounts",
    description:
      "Save up to Rs. 500 on CLAT Pro, CLAT Rank Booster, CLAT Nexus, CLAT Zenith, and CLAT PG batches using verified PW Law coupon codes.",
    images: [{ url: "/priyanshu.jpg", width: 800, height: 800, alt: "Priyanshu - PW CLAT Coupon Code" }],
  },
};

function buildJsonLd(data) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": "https://www.coupondaily.in/pw-clat-coupon-code#article",
        headline: "PW CLAT Coupon Code 2026-2027: Discount on Law Wallah CLAT & AILET Batches",
        image: "https://www.coupondaily.in/og-image.png",
        author: { "@id": "https://www.coupondaily.in/#person" },
        publisher: { "@id": "https://www.coupondaily.in/#organization" },
        datePublished: "2026-12-01",
        dateModified: data.couponCodes.primary.lastVerified,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": "https://www.coupondaily.in/pw-clat-coupon-code",
        },
        inLanguage: "en-IN",
      },
      {
        "@type": "WebPage",
        "@id": "https://www.coupondaily.in/pw-clat-coupon-code#webpage",
        url: "https://www.coupondaily.in/pw-clat-coupon-code",
        name: "PW CLAT Coupon Code 2026-2027: Discount on Law Wallah Batches",
        isPartOf: { "@id": "https://www.coupondaily.in/#website" },
        author: { "@id": "https://www.coupondaily.in/#person" },
        inLanguage: "en-IN",
        datePublished: "2026-12-01",
        dateModified: data.couponCodes.primary.lastVerified,
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.coupondaily.in/pw-clat-coupon-code#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.coupondaily.in" },
          { "@type": "ListItem", position: 2, name: "PW Coupon Code", item: "https://www.coupondaily.in/pw-coupon-code" },
          { "@type": "ListItem", position: 3, name: "PW CLAT Coupon Code", item: "https://www.coupondaily.in/pw-clat-coupon-code" },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.coupondaily.in/pw-clat-coupon-code#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "What is the PW CLAT / Law coupon code?",
            acceptedAnswer: {
              "@type": "Answer",
              text: `The verified PW CLAT and Law Wallah coupon code is ${data.codes.universal}. Apply it at checkout on pw.live for Rs. 200 to Rs. 500 off on CLAT Pro, Rank Booster, Zenith, and CLAT PG batches.`,
            },
          },
          {
            "@type": "Question",
            name: "Does this code work on AILET and CLAT PG batches?",
            acceptedAnswer: {
              "@type": "Answer",
              text: `Yes, code ${data.codes.universal} works across CLAT UG, AILET, and CLAT PG (LLM) batches under Law Wallah.`,
            },
          },
        ],
      },
    ],
  };
}

const CLAT_EDITORIAL_INSIGHTS = [
  {
    icon: "",
    heading: "CLAT Pro vs CLAT Zenith: 1-Year vs 2-Year Law Prep",
    body: "CLAT Pro is built for Class 12 students and droppers targeting the upcoming December CLAT exam, often bundled with physical books and mock tests. CLAT Zenith targets Class 11 students starting a two-year NLU preparation track. Both accept the ambassador code.",
  },
  {
    icon: "",
    heading: "CLAT UG and AILET Passage-Based Practice",
    body: "Law Wallah batches emphasize reading-comprehension heavy Legal Reasoning, Current Affairs, and Critical Reasoning passages along with quantitative techniques.",
  },
];

const CLAT_COMPARISON_HEADERS = ["Law Wallah Batch", "Target Exam", "Typical Price", "Code Discount", "Notes"];
const CLAT_COMPARISON_TABLE = [
  ["CLAT Pro 2027", "CLAT UG + AILET", "Rs. 5,999 - Rs. 9,999", { type: "active", value: "Rs. 500 OFF" }, "Includes books & mocks"],
  ["CLAT Zenith / Pioneer", "Class 11 -> 12 CLAT", "Rs. 7,999 - Rs. 12,999", { type: "active", value: "Rs. 500 OFF" }, "2-year NLU foundation"],
  ["CLAT Rank Booster", "CLAT Revision", "Rs. 1,999 - Rs. 3,499", { type: "active", value: "Rs. 200 - Rs. 300 OFF" }, "High-yield mock practice"],
  ["CLAT PG Fast Track", "CLAT PG (LLM)", "Rs. 3,999 - Rs. 5,999", { type: "active", value: "Rs. 300 - Rs. 500 OFF" }, "Postgraduate law entrance"],
];

export default async function PWClatCouponCodePage() {
  const data = await getSiteData();
  const jsonLd = buildJsonLd(data);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ExamCouponContent
        codes={[data.codes.universal]}
        examName="CLAT & Law"
        h1="PW CLAT Coupon Code 2026-2027: Verified Law Wallah Discount"
        subtitle="Use the verified PW CLAT & Law coupon code at checkout on pw.live to save up to Rs. 500 on CLAT Pro, CLAT Zenith, Rank Booster, and CLAT PG batches."
        heroBadge="Law Wallah"
        pwUrl="https://pw.live/study/batches/all/clat"
        discountText="Up to Rs. 500 OFF on CLAT & Law Batches"
        introText={`Law Wallah by Physics Wallah prepares aspirants for CLAT UG, AILET, SLAT, MH-CET Law, and CLAT PG (LLM) admissions to National Law Universities across India.

Apply the verified ambassador code ${data.codes.universal} at checkout on pw.live or the PW app to claim an instant discount on any Law Wallah batch.`}
        eligibilityNote="Valid on all CLAT UG, AILET, CLAT PG, and Law Wallah foundation batches on pw.live and the PW app."
        editorialInsights={CLAT_EDITORIAL_INSIGHTS}
        comparisonTitle="Law Wallah CLAT Batch & Coupon Savings"
        comparisonHeaders={CLAT_COMPARISON_HEADERS}
        comparisonTable={CLAT_COMPARISON_TABLE}
        bestTimeNote="CLAT is held in December each year. Joining CLAT Pro or Zenith early gives time for daily newspaper reading, legal reasoning passage drills, and full-length timed mock reviews."
        batches={[
          { name: "CLAT Pro 2027", category: "CLAT UG + AILET" },
          { name: "CLAT Zenith / Pioneer", category: "2-Year Law Foundation" },
          { name: "CLAT Rank Booster", category: "Revision & Mocks" },
          { name: "CLAT PG Fast Track", category: "LLM Entrance" },
        ]}
        faq={[
          {
            q: "What is the PW CLAT coupon code?",
            a: `Use ${data.codes.universal} at checkout on pw.live to save Rs. 200 to Rs. 500 depending on your Law Wallah batch price.`,
          },
          {
            q: "Is there a separate PW Law coupon code?",
            a: `No, ${data.codes.universal} is the single verified code for all Law Wallah CLAT and Judiciary batches. For Judiciary specifically, you can also check our PW Judiciary Coupon Code page.`,
          },
        ]}
        relatedLinks={[
          { href: "/pw-judiciary-coupon-code", label: "PW Judiciary Coupon Code", desc: "Nav Neeti & Judiciary Mahapack discounts" },
          { href: "/pw-store-coupon-code", label: "PW Store Coupon Code", desc: "Rs. 200 off on printed CLAT books at store.pw.live" },
          { href: "/coupons", label: "All Active PW Coupon Codes", desc: "Browse all currently verified codes" },
        ]}
      />
    </>
  );
}
