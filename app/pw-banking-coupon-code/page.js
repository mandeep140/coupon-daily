import ExamCouponContent from "../components/ExamCouponContent";
import { getSiteData } from "../../lib/siteData";

export const metadata = {
  title: "PW Banking Coupon Code 2026-2027: Bank PO, Clerk & Mahapack Discount | Priyanshu",
  description:
    "Verified PW Banking coupon code active for 2026 and 2027. Save Rs. 200 to Rs. 500 on Banking Wallah batches: Bank Mahapack, Bank Mahapack Plus, Bank Mahapack Pro, IBPS PO/Clerk, and SBI PO/Clerk.",
  authors: [{ name: "Priyanshu Shekhar", url: "https://www.coupondaily.in/about" }],
  alternates: { canonical: "https://www.coupondaily.in/pw-banking-coupon-code" },
  openGraph: {
    type: "article",
    locale: "en_IN",
    url: "https://www.coupondaily.in/pw-banking-coupon-code",
    title: "PW Banking Coupon Code 2026-2027: Bank PO, Clerk & Mahapack Discounts",
    description:
      "Save on IBPS PO, IBPS Clerk, SBI PO, SBI Clerk, RRB PO/Clerk, and Bank Mahapack subscriptions with verified PW Banking coupon codes.",
    images: [{ url: "/priyanshu.jpg", width: 800, height: 800, alt: "Priyanshu - PW Banking Coupon Code" }],
  },
};

function buildJsonLd(data) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": "https://www.coupondaily.in/pw-banking-coupon-code#article",
        headline: "PW Banking Coupon Code 2026-2027: Verified Discount on Bank PO & Clerk Batches",
        image: "https://www.coupondaily.in/og-image.png",
        author: { "@id": "https://www.coupondaily.in/#person" },
        publisher: { "@id": "https://www.coupondaily.in/#organization" },
        datePublished: "2026-12-01",
        dateModified: data.couponCodes.primary.lastVerified,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": "https://www.coupondaily.in/pw-banking-coupon-code",
        },
        inLanguage: "en-IN",
      },
      {
        "@type": "WebPage",
        "@id": "https://www.coupondaily.in/pw-banking-coupon-code#webpage",
        url: "https://www.coupondaily.in/pw-banking-coupon-code",
        name: "PW Banking Coupon Code 2026-2027: Bank PO, Clerk & Mahapack Discounts",
        isPartOf: { "@id": "https://www.coupondaily.in/#website" },
        author: { "@id": "https://www.coupondaily.in/#person" },
        inLanguage: "en-IN",
        datePublished: "2026-12-01",
        dateModified: data.couponCodes.primary.lastVerified,
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.coupondaily.in/pw-banking-coupon-code#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.coupondaily.in" },
          { "@type": "ListItem", position: 2, name: "PW Coupon Code", item: "https://www.coupondaily.in/pw-coupon-code" },
          { "@type": "ListItem", position: 3, name: "PW Banking Coupon Code", item: "https://www.coupondaily.in/pw-banking-coupon-code" },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.coupondaily.in/pw-banking-coupon-code#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "What is the PW Banking coupon code for Bank PO and Clerk?",
            acceptedAnswer: {
              "@type": "Answer",
              text: `The verified PW Banking coupon code is ${data.codes.universal}. Apply it at checkout on pw.live for Rs. 200 to Rs. 500 off on IBPS PO, IBPS Clerk, SBI PO, SBI Clerk, RRB PO/Clerk, and Bank Mahapack batches.`,
            },
          },
          {
            "@type": "Question",
            name: "Does the code work on Bank Mahapack, Bank Mahapack Plus, and Pro?",
            acceptedAnswer: {
              "@type": "Answer",
              text: `Yes, code ${data.codes.universal} works on Bank Mahapack, Bank Mahapack Plus (with books), and Bank Mahapack Pro subscriptions.`,
            },
          },
        ],
      },
    ],
  };
}

const BANKING_EDITORIAL_INSIGHTS = [
  {
    icon: "",
    heading: "Individual Bank PO Batch vs Bank Mahapack",
    body: "Because IBPS PO, IBPS Clerk, SBI PO, SBI Clerk, and IBPS RRB share 85% of the Quantitative Aptitude, Reasoning, and English syllabus, buying Bank Mahapack is usually cheaper than buying two separate target batches.",
  },
  {
    icon: "",
    heading: "Banking Test Series Code",
    body: "For standalone Banking prelims and mains mock test packages, check our dedicated Test Series Coupon Code page.",
  },
];

const BANKING_COMPARISON_HEADERS = ["Banking Batch", "Exams Covered", "Typical Price", "Code Discount", "Notes"];
const BANKING_COMPARISON_TABLE = [
  ["Bank Mahapack", "IBPS, SBI, RRB PO & Clerk + Insurance", "Rs. 2,999 - Rs. 4,499", { type: "active", value: "Rs. 300 OFF" }, "All major banking exams in 1 pack"],
  ["Bank Mahapack Plus / Pro", "All Bank Exams + Books + Mocks", "Rs. 4,999+", { type: "active", value: "Rs. 500 OFF" }, "Includes printed study material"],
  ["Individual PO / Clerk Target Batch", "Single Exam (SBI PO / IBPS Clerk)", "Rs. 1,499 - Rs. 2,499", { type: "active", value: "Rs. 150 - Rs. 200 OFF" }, "Focused single-exam prep"],
];

export default async function PWBankingCouponCodePage() {
  const data = await getSiteData();
  const jsonLd = buildJsonLd(data);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ExamCouponContent
        codes={[data.codes.universal]}
        examName="Banking (PO & Clerk)"
        h1="PW Banking Coupon Code 2026-2027: Bank PO, Clerk & Mahapack Discount"
        subtitle="Use the verified PW Banking coupon code at checkout on pw.live to save Rs. 150 to Rs. 500 on IBPS PO, SBI PO, Clerk, RRB, and Bank Mahapack batches."
        heroBadge="Banking Wallah"
        pwUrl="https://pw.live/study/batches/all/banking"
        discountText="Rs. 150 to Rs. 500 OFF on Banking Wallah Batches"
        introText={`Banking Wallah by Physics Wallah prepares aspirants for IBPS PO, IBPS Clerk, SBI PO, SBI Clerk, IBPS RRB PO/Clerk, RBI Assistant, and major insurance exams (LIC AAO, NIACL).

Apply verified ambassador code ${data.codes.universal} at checkout on pw.live or the PW app to save on both individual target batches and multi-exam Bank Mahapack subscriptions.`}
        eligibilityNote="Valid on Bank Mahapack, Bank Mahapack Plus, Bank Mahapack Pro, and all individual PO & Clerk batches on pw.live."
        editorialInsights={BANKING_EDITORIAL_INSIGHTS}
        comparisonTitle="Banking Wallah Batch & Mahapack Discount Guide"
        comparisonHeaders={BANKING_COMPARISON_HEADERS}
        comparisonTable={BANKING_COMPARISON_TABLE}
        bestTimeNote="IBPS RRB, IBPS Clerk, IBPS PO, and SBI exams cluster between August and December every year. Enrolling in Bank Mahapack at least 4 to 6 months before August covers Prelims, Mains, and Interview prep smoothly."
        batches={[
          { name: "Bank Mahapack", category: "All PO & Clerk Exams" },
          { name: "Bank Mahapack Plus / Pro", category: "Mahapack + Books" },
          { name: "IBPS PO & Clerk Batch", category: "IBPS Recruitment" },
          { name: "SBI PO & Clerk Batch", category: "SBI Recruitment" },
        ]}
        faq={[
          {
            q: "What is the PW Banking coupon code?",
            a: `Use ${data.codes.universal} at checkout on pw.live to save Rs. 150 to Rs. 500 on Banking Wallah batches and Bank Mahapack.`,
          },
          {
            q: "Should I buy Bank Mahapack or SSC Mahapack?",
            a: "Check our detailed SSC vs Banking vs Railway Mahapack comparison blog to decide based on your exam calendar.",
          },
        ]}
        relatedLinks={[
          { href: "/blog/pw-ssc-banking-railway-mahapack-coupon-code-comparison", label: "SSC vs Banking vs Railway Mahapack", desc: "Detailed comparison & coupon guide" },
          { href: "/pw-ssc-coupon-code", label: "PW SSC Coupon Code", desc: "SSC CGL, CHSL, MTS & Super Batch" },
          { href: "/pw-railway-coupon-code", label: "PW Railway Coupon Code", desc: "RRB NTPC, Group D & ALP batches" },
          { href: "/pw-test-series-coupon-code", label: "PW Test Series Coupon Code", desc: `Code ${data.codes.testSeries} for Banking test series` },
        ]}
      />
    </>
  );
}
