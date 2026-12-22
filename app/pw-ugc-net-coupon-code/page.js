import ExamCouponContent from "../components/ExamCouponContent";
import { getSiteData } from "../../lib/siteData";

export const metadata = {
  title: "PW UGC NET Coupon Code 2026-2027: Mission JRF Batch Discount | Priyanshu",
  description:
    "Verified PW UGC NET coupon code active for 2026 and 2027. Save up to Rs. 500 on UGC NET Wallah Mission JRF Foundation & Pro batches (Paper 1 + Commerce, CS, Economics, English, History) on pw.live.",
  authors: [{ name: "Priyanshu Shekhar", url: "https://www.coupondaily.in/about" }],
  alternates: { canonical: "https://www.coupondaily.in/pw-ugc-net-coupon-code" },
  openGraph: {
    type: "article",
    locale: "en_IN",
    url: "https://www.coupondaily.in/pw-ugc-net-coupon-code",
    title: "PW UGC NET Coupon Code 2026-2027: Mission JRF Batch Discounts",
    description:
      "Save up to Rs. 500 on Mission JRF Paper 1 and Paper 2 UGC NET batches on pw.live using verified PW coupon codes.",
    images: [{ url: "/priyanshu.jpg", width: 800, height: 800, alt: "Priyanshu - PW UGC NET Coupon Code" }],
  },
};

function buildJsonLd(data) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": "https://www.coupondaily.in/pw-ugc-net-coupon-code#article",
        headline: "PW UGC NET Coupon Code 2026-2027: Verified Discount on Mission JRF Batches",
        image: "https://www.coupondaily.in/og-image.png",
        author: { "@id": "https://www.coupondaily.in/#person" },
        publisher: { "@id": "https://www.coupondaily.in/#organization" },
        datePublished: "2026-12-01",
        dateModified: data.couponCodes.primary.lastVerified,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": "https://www.coupondaily.in/pw-ugc-net-coupon-code",
        },
        inLanguage: "en-IN",
      },
      {
        "@type": "WebPage",
        "@id": "https://www.coupondaily.in/pw-ugc-net-coupon-code#webpage",
        url: "https://www.coupondaily.in/pw-ugc-net-coupon-code",
        name: "PW UGC NET Coupon Code 2026-2027: Mission JRF Batch Discounts",
        isPartOf: { "@id": "https://www.coupondaily.in/#website" },
        author: { "@id": "https://www.coupondaily.in/#person" },
        inLanguage: "en-IN",
        datePublished: "2026-12-01",
        dateModified: data.couponCodes.primary.lastVerified,
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.coupondaily.in/pw-ugc-net-coupon-code#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.coupondaily.in" },
          { "@type": "ListItem", position: 2, name: "PW Coupon Code", item: "https://www.coupondaily.in/pw-coupon-code" },
          { "@type": "ListItem", position: 3, name: "PW UGC NET Coupon Code", item: "https://www.coupondaily.in/pw-ugc-net-coupon-code" },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.coupondaily.in/pw-ugc-net-coupon-code#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "What is the PW UGC NET coupon code?",
            acceptedAnswer: {
              "@type": "Answer",
              text: `The verified PW UGC NET coupon code is ${data.codes.universal}. Apply it at checkout on pw.live for Rs. 200 to Rs. 500 off on Mission JRF Foundation and Pro batches.`,
            },
          },
          {
            "@type": "Question",
            name: "Does Mission JRF include both Paper 1 and Paper 2?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, Mission JRF subject batches bundle General Paper 1 (Teaching & Research Aptitude) with your chosen Paper 2 subject such as Commerce, Computer Science, Economics, Education, English, Management, or History.",
            },
          },
        ],
      },
    ],
  };
}

const UGCNET_EDITORIAL_INSIGHTS = [
  {
    icon: "",
    heading: "Mission JRF Foundation vs Mission JRF Pro",
    body: "Mission JRF Foundation covers Paper 1 + Paper 2 live and recorded classes with DPPs. Mission JRF Pro adds Khazana recorded access, printed PYQ books, and extended test passes. Applying the universal code gives Rs. 300 to Rs. 500 off depending on the tier.",
  },
  {
    icon: "",
    heading: "UGC NET Test Series Code",
    body: "If you already completed the syllabus and only want NTA-pattern mock tests for UGC NET Paper 1 & 2, check our Test Series Coupon Code page for standalone test packages.",
  },
];

const UGCNET_COMPARISON_HEADERS = ["UGC NET Batch", "Coverage", "Typical Price", "Code Discount", "Notes"];
const UGCNET_COMPARISON_TABLE = [
  ["Mission JRF Foundation (Jun/Dec)", "Paper 1 + Paper 2 Subject", "Rs. 2,999 - Rs. 4,999", { type: "active", value: "Rs. 300 - Rs. 500 OFF" }, "Commerce, CS, Eco, English, History, etc."],
  ["Mission JRF Pro", "Paper 1 + 2 + Khazana + Books", "Rs. 5,499 - Rs. 7,999", { type: "active", value: "Rs. 500 OFF" }, "Full JRF preparation bundle"],
  ["UGC NET Paper 1 Only", "General Paper 1", "Rs. 999 - Rs. 1,999", { type: "active", value: "Rs. 150 - Rs. 200 OFF" }, "Teaching & Research Aptitude"],
];

export default async function PWUgcNetCouponCodePage() {
  const data = await getSiteData();
  const jsonLd = buildJsonLd(data);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ExamCouponContent
        codes={[data.codes.universal]}
        examName="UGC NET"
        h1="PW UGC NET Coupon Code 2026-2027: Mission JRF Batch Discount"
        subtitle="Apply the verified PW UGC NET coupon code at checkout on pw.live to save Rs. 200 to Rs. 500 on Mission JRF Foundation and Mission JRF Pro batches."
        heroBadge="UGC NET Wallah"
        pwUrl="https://pw.live/study/batches/all/ugc-net"
        discountText="Rs. 200 to Rs. 500 OFF on UGC NET Batches"
        introText={`UGC NET Wallah by Physics Wallah prepares aspirants for Assistant Professor and Junior Research Fellowship (JRF) across NTA UGC NET Paper 1 and major Paper 2 subjects including Commerce, Computer Science, Economics, Education, English Literature, Management, Political Science, and History.

Use ambassador code ${data.codes.universal} at checkout on pw.live or the PW app for instant savings on Mission JRF batches.`}
        eligibilityNote="Valid on all UGC NET Mission JRF Foundation, Pro, and Paper 1 batches on pw.live."
        editorialInsights={UGCNET_EDITORIAL_INSIGHTS}
        comparisonTitle="UGC NET Mission JRF Batch & Discount Guide"
        comparisonHeaders={UGCNET_COMPARISON_HEADERS}
        comparisonTable={UGCNET_COMPARISON_TABLE}
        bestTimeNote="UGC NET runs twice a year in June and December. Starting a Mission JRF Foundation batch 5 to 6 months before your target cycle gives enough time for Paper 1 DI/Logical Reasoning and Paper 2 theory."
        batches={[
          { name: "Mission JRF Foundation", category: "Paper 1 + Paper 2" },
          { name: "Mission JRF Pro", category: "Batches + Khazana + PYQs" },
          { name: "UGC NET Paper 1 Batch", category: "General Paper 1" },
        ]}
        faq={[
          {
            q: "What is the PW UGC NET coupon code?",
            a: `Use ${data.codes.universal} at checkout on pw.live for Rs. 200 to Rs. 500 off on UGC NET Mission JRF batches.`,
          },
          {
            q: "What code works for UGC NET test series?",
            a: `For standalone UGC NET mock test series, use ${data.codes.testSeries} at checkout.`,
          },
        ]}
        relatedLinks={[
          { href: "/pw-csir-net-coupon-code", label: "PW CSIR NET Coupon Code", desc: "Shodh batches for Science JRF" },
          { href: "/pw-test-series-coupon-code", label: "PW Test Series Coupon Code", desc: `Code ${data.codes.testSeries} for UGC NET test series` },
          { href: "/coupons", label: "All Active PW Coupon Codes", desc: "Browse all currently verified codes" },
        ]}
      />
    </>
  );
}
