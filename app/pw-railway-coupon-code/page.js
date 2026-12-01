import ExamCouponContent from "../components/ExamCouponContent";
import { getSiteData } from "../../lib/siteData";

export const metadata = {
  title: "PW Railway Coupon Code 2026-2027: RRB NTPC, Group D, ALP & Mahapack | Priyanshu",
  description:
    "Verified PW Railway coupon code active for 2026 and 2027. Save Rs. 150 to Rs. 500 on Railway Wallah RRB NTPC, Safar Railway Foundation, Group D, ALP, RRB JE, and Railway Mahapack.",
  authors: [{ name: "Priyanshu Shekhar", url: "https://www.coupondaily.in/about" }],
  alternates: { canonical: "https://www.coupondaily.in/pw-railway-coupon-code" },
  openGraph: {
    type: "article",
    locale: "en_IN",
    url: "https://www.coupondaily.in/pw-railway-coupon-code",
    title: "PW Railway Coupon Code 2026-2027: RRB NTPC & Mahapack Discounts",
    description:
      "Save on RRB NTPC, RRB Group D, ALP, Technician, RRB JE, and Railway Mahapack batches on pw.live using verified PW Railway coupon codes.",
    images: [{ url: "/priyanshu.jpg", width: 800, height: 800, alt: "Priyanshu - PW Railway Coupon Code" }],
  },
};

function buildJsonLd(data) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": "https://www.coupondaily.in/pw-railway-coupon-code#article",
        headline: "PW Railway Coupon Code 2026-2027: Verified Discount on RRB NTPC & Railway Batches",
        image: "https://www.coupondaily.in/og-image.png",
        author: { "@id": "https://www.coupondaily.in/#person" },
        publisher: { "@id": "https://www.coupondaily.in/#organization" },
        datePublished: "2026-12-01",
        dateModified: data.couponCodes.primary.lastVerified,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": "https://www.coupondaily.in/pw-railway-coupon-code",
        },
        inLanguage: "en-IN",
      },
      {
        "@type": "WebPage",
        "@id": "https://www.coupondaily.in/pw-railway-coupon-code#webpage",
        url: "https://www.coupondaily.in/pw-railway-coupon-code",
        name: "PW Railway Coupon Code 2026-2027: RRB NTPC & Mahapack Discounts",
        isPartOf: { "@id": "https://www.coupondaily.in/#website" },
        author: { "@id": "https://www.coupondaily.in/#person" },
        inLanguage: "en-IN",
        datePublished: "2026-12-01",
        dateModified: data.couponCodes.primary.lastVerified,
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.coupondaily.in/pw-railway-coupon-code#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.coupondaily.in" },
          { "@type": "ListItem", position: 2, name: "PW Coupon Code", item: "https://www.coupondaily.in/pw-coupon-code" },
          { "@type": "ListItem", position: 3, name: "PW Railway Coupon Code", item: "https://www.coupondaily.in/pw-railway-coupon-code" },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.coupondaily.in/pw-railway-coupon-code#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "What is the PW Railway NTPC coupon code?",
            acceptedAnswer: {
              "@type": "Answer",
              text: `The verified PW Railway coupon code is ${data.codes.universal}. Apply it at checkout on pw.live to save Rs. 150 to Rs. 500 on RRB NTPC, Safar Railway Foundation, ALP, Group D, and Railway Mahapack batches.`,
            },
          },
          {
            "@type": "Question",
            name: "Does this code work on Railway Mahapack and Ujjawal SSC + Railway combos?",
            acceptedAnswer: {
              "@type": "Answer",
              text: `Yes, code ${data.codes.universal} works on Railway Mahapack as well as combined Ujjawal SSC & Railway Foundation batches.`,
            },
          },
        ],
      },
    ],
  };
}

const RAILWAY_EDITORIAL_INSIGHTS = [
  {
    icon: "",
    heading: "RRB NTPC Individual Batch vs Railway Mahapack",
    body: "If you are only targeting RRB NTPC CBT 1 & 2, the dedicated NTPC batch is affordable (around Rs. 999 to Rs. 1,999). If you also plan to appear for RRB Group D, ALP, or RPF in the same year, Railway Mahapack bundles all non-technical railway batches together.",
  },
  {
    icon: "",
    heading: "Combined SSC + Railway Prep (Ujjawal Foundation)",
    body: "For aspirants writing both SSC (CGL/CHSL/GD) and Railway NTPC exams, PW offers the Ujjawal SSC & Railway Foundation batch, which accepts the exact same ambassador code.",
  },
];

const RAILWAY_COMPARISON_HEADERS = ["Railway Batch", "Exams Covered", "Typical Price", "Code Discount", "Notes"];
const RAILWAY_COMPARISON_TABLE = [
  ["RRB NTPC CBT 1 & 2 Batch", "RRB NTPC Graduate & UG", "Rs. 999 - Rs. 1,999", { type: "active", value: "Rs. 150 - Rs. 200 OFF" }, "Targeted NTPC preparation"],
  ["Safar Railway Foundation", "NTPC, ALP, Group D, RPF", "Rs. 1,999 - Rs. 2,999", { type: "active", value: "Rs. 200 - Rs. 300 OFF" }, "Full foundation track"],
  ["Railway Mahapack", "All Railway Recruitment Exams", "Rs. 2,999 - Rs. 3,999", { type: "active", value: "Rs. 300 OFF" }, "Includes mocks & multiple batches"],
  ["RRB JE (Tech + Non-Tech)", "Junior Engineer", "Rs. 2,999 - Rs. 4,999", { type: "active", value: "Rs. 300 - Rs. 500 OFF" }, "Civil, ME, EE, EC streams"],
];

export default async function PWRailwayCouponCodePage() {
  const data = await getSiteData();
  const jsonLd = buildJsonLd(data);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ExamCouponContent
        codes={[data.codes.universal]}
        examName="Railway (NTPC & RRB)"
        h1="PW Railway Coupon Code 2026-2027: RRB NTPC, ALP, Group D & Mahapack Discount"
        subtitle="Apply the verified PW Railway coupon code at checkout on pw.live to save Rs. 150 to Rs. 500 on RRB NTPC, Safar Railway Foundation, RRB JE, and Railway Mahapack."
        heroBadge="Railway Wallah"
        pwUrl="https://pw.live/study/batches/all/railway"
        discountText="Rs. 150 to Rs. 500 OFF on Railway Wallah Batches"
        introText={`Railway Wallah by Physics Wallah prepares candidates for RRB NTPC (Graduate & Undergraduate posts), RRB Group D, RRB ALP & Technician, RPF Constable/SI, and RRB Junior Engineer (JE).

Use verified ambassador code ${data.codes.universal} at checkout on pw.live or the PW app to claim an instant discount on any Railway batch or Railway Mahapack.`}
        eligibilityNote="Valid on RRB NTPC, Safar Railway Foundation, Railway Mahapack, RRB JE, ALP, and Group D batches on pw.live."
        editorialInsights={RAILWAY_EDITORIAL_INSIGHTS}
        comparisonTitle="Railway Wallah Batch & Coupon Savings"
        comparisonHeaders={RAILWAY_COMPARISON_HEADERS}
        comparisonTable={RAILWAY_COMPARISON_TABLE}
        bestTimeNote="RRB exam calendars publish NTPC, ALP, and Group D notifications in staggered phases. Joining Safar Railway Foundation or Railway Mahapack early keeps your Maths, Reasoning, and General Science ready before CBT dates drop."
        batches={[
          { name: "RRB NTPC 2026-2027", category: "CBT 1 & CBT 2" },
          { name: "Safar Railway Foundation", category: "NTPC, ALP & Group D" },
          { name: "Railway Mahapack", category: "All Railway Exams" },
          { name: "Ujjawal SSC & Railway", category: "Combined Govt Exams" },
        ]}
        faq={[
          {
            q: "What is the PW Railway NTPC coupon code?",
            a: `Use ${data.codes.universal} at checkout on pw.live to save Rs. 150 to Rs. 300 on RRB NTPC and Railway Mahapack batches.`,
          },
          {
            q: "Should I pick Railway Mahapack or SSC Mahapack?",
            a: "See our SSC vs Banking vs Railway Mahapack comparison guide to compare coverage, pricing, and exam overlap.",
          },
        ]}
        relatedLinks={[
          { href: "/blog/pw-ssc-banking-railway-mahapack-coupon-code-comparison", label: "SSC vs Banking vs Railway Mahapack", desc: "Detailed comparison & coupon guide" },
          { href: "/pw-ssc-coupon-code", label: "PW SSC Coupon Code", desc: "SSC CGL, CHSL, MTS & Super Batch" },
          { href: "/pw-banking-coupon-code", label: "PW Banking Coupon Code", desc: "Bank PO, Clerk & Bank Mahapack" },
        ]}
      />
    </>
  );
}
