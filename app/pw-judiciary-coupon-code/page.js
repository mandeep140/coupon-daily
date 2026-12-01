import ExamCouponContent from "../components/ExamCouponContent";
import { getSiteData } from "../../lib/siteData";

export const metadata = {
  title: "PW Judiciary Coupon Code 2026-2027: Nav Neeti & Mahapack Discount | Priyanshu",
  description:
    "Verified PW Judiciary coupon code active for 2026 and 2027. Save up to Rs. 500 on Law Wallah Judiciary batches: Judiciary Mahapack, Nav Neeti 3.0 Foundation, UP Judiciary, and Vakalat AIBE.",
  authors: [{ name: "Priyanshu Shekhar", url: "https://www.coupondaily.in/about" }],
  alternates: { canonical: "https://www.coupondaily.in/pw-judiciary-coupon-code" },
  openGraph: {
    type: "article",
    locale: "en_IN",
    url: "https://www.coupondaily.in/pw-judiciary-coupon-code",
    title: "PW Judiciary Coupon Code 2026-2027: Nav Neeti & Mahapack Discounts",
    description:
      "Save up to Rs. 500 on Judiciary Mahapack, Nav Neeti Foundation, and State PCS-J batches on pw.live using verified PW Judiciary coupon codes.",
    images: [{ url: "/priyanshu.jpg", width: 800, height: 800, alt: "Priyanshu - PW Judiciary Coupon Code" }],
  },
};

function buildJsonLd(data) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": "https://www.coupondaily.in/pw-judiciary-coupon-code#article",
        headline: "PW Judiciary Coupon Code 2026-2027: Discount on Nav Neeti & Judiciary Mahapack",
        image: "https://www.coupondaily.in/og-image.png",
        author: { "@id": "https://www.coupondaily.in/#person" },
        publisher: { "@id": "https://www.coupondaily.in/#organization" },
        datePublished: "2026-12-01",
        dateModified: data.couponCodes.primary.lastVerified,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": "https://www.coupondaily.in/pw-judiciary-coupon-code",
        },
        inLanguage: "en-IN",
      },
      {
        "@type": "WebPage",
        "@id": "https://www.coupondaily.in/pw-judiciary-coupon-code#webpage",
        url: "https://www.coupondaily.in/pw-judiciary-coupon-code",
        name: "PW Judiciary Coupon Code 2026-2027: Nav Neeti & Mahapack Discounts",
        isPartOf: { "@id": "https://www.coupondaily.in/#website" },
        author: { "@id": "https://www.coupondaily.in/#person" },
        inLanguage: "en-IN",
        datePublished: "2026-12-01",
        dateModified: data.couponCodes.primary.lastVerified,
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.coupondaily.in/pw-judiciary-coupon-code#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.coupondaily.in" },
          { "@type": "ListItem", position: 2, name: "PW Coupon Code", item: "https://www.coupondaily.in/pw-coupon-code" },
          { "@type": "ListItem", position: 3, name: "PW Judiciary Coupon Code", item: "https://www.coupondaily.in/pw-judiciary-coupon-code" },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.coupondaily.in/pw-judiciary-coupon-code#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "What is the PW Judiciary coupon code?",
            acceptedAnswer: {
              "@type": "Answer",
              text: `The verified PW Judiciary coupon code is ${data.codes.universal}. Apply it at checkout on pw.live for Rs. 500 off on Judiciary Mahapack, Nav Neeti Foundation, and State PCS-J batches.`,
            },
          },
          {
            "@type": "Question",
            name: "Does Nav Neeti Judiciary cover local state laws as well?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, Nav Neeti and Judiciary Mahapack cover core substantive and procedural laws (BNS, BNSS, BSA, CPC, Constitution, Contract, Evidence) along with state-specific local laws for UP, Bihar, MP, Rajasthan, Delhi, and Haryana.",
            },
          },
        ],
      },
    ],
  };
}

const JUDICIARY_EDITORIAL_INSIGHTS = [
  {
    icon: "",
    heading: "Nav Neeti Foundation vs Judiciary Mahapack",
    body: "Nav Neeti is a structured single-track foundation batch (typically 12 to 18 months), whereas Judiciary Mahapack gives multi-year access across multiple state-targeted crash courses, Mains judgment-writing batches, and local law modules.",
  },
  {
    icon: "",
    heading: "Updated Criminal Laws (BNS, BNSS, BSA)",
    body: "Law Wallah Judiciary batches teach both the new Bharatiya Nyaya Sanhita (BNS), BNSS, and BSA alongside legacy IPC/CrPC/Evidence cross-references required for state judicial exams.",
  },
];

const JUDICIARY_COMPARISON_HEADERS = ["Judiciary Batch", "Coverage", "Typical Price", "Code Discount", "Notes"];
const JUDICIARY_COMPARISON_TABLE = [
  ["Judiciary Mahapack", "All State PCS-J + Multi-Year Access", "Rs. 14,999 - Rs. 24,999", { type: "active", value: "Rs. 500 OFF" }, "Includes state batches & mocks"],
  ["Nav Neeti 3.0 Foundation", "Substantive, Procedural & Local Laws", "Rs. 8,999 - Rs. 14,999", { type: "active", value: "Rs. 500 OFF" }, "Prelims + Mains + Judgment Writing"],
  ["Target State Judiciary Prelims", "UP / Bihar / MP / RJ Prelims", "Rs. 2,999 - Rs. 4,999", { type: "active", value: "Rs. 300 - Rs. 500 OFF" }, "State-focused crash batch"],
  ["Vakalat AIBE Foundation", "All India Bar Examination", "Rs. 1,499 - Rs. 2,499", { type: "active", value: "Rs. 150 - Rs. 200 OFF" }, "AIBE bar exam prep"],
];

export default async function PWJudiciaryCouponCodePage() {
  const data = await getSiteData();
  const jsonLd = buildJsonLd(data);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ExamCouponContent
        codes={[data.codes.universal]}
        examName="Judiciary"
        h1="PW Judiciary Coupon Code 2026-2027: Nav Neeti & Judiciary Mahapack Discount"
        subtitle="Apply the verified PW Judiciary coupon code at checkout on pw.live to save up to Rs. 500 on Law Wallah Judiciary Mahapack, Nav Neeti Foundation, Target State PCS-J, and AIBE batches."
        heroBadge="Law Wallah Judiciary"
        pwUrl="https://pw.live/study/batches/all/judiciary"
        discountText="Up to Rs. 500 OFF on PW Judiciary Batches"
        introText={`Law Wallah Judiciary by Physics Wallah prepares LLB graduates and final-year law students for State Judicial Services (PCS-J) across UP, Bihar, MP, Rajasthan, Delhi, Haryana, and Uttarakhand, as well as the All India Bar Examination (AIBE).

Apply verified ambassador code ${data.codes.universal} at checkout on pw.live or the PW app to claim up to Rs. 500 off on Nav Neeti, Judiciary Mahapack, and state-specific target batches.`}
        eligibilityNote="Valid on Judiciary Mahapack, Nav Neeti Foundation, Target State Judiciary Prelims, and Vakalat AIBE batches on pw.live."
        editorialInsights={JUDICIARY_EDITORIAL_INSIGHTS}
        comparisonTitle="PW Judiciary Batch & Coupon Discount Guide"
        comparisonHeaders={JUDICIARY_COMPARISON_HEADERS}
        comparisonTable={JUDICIARY_COMPARISON_TABLE}
        bestTimeNote="State Judiciary vacancies are released state-by-state throughout the year. Enrolling in Nav Neeti or Judiciary Mahapack early ensures your major acts and judgment-writing practice are ready before state notifications drop."
        batches={[
          { name: "Judiciary Mahapack", category: "Multi-State & Multi-Year" },
          { name: "Nav Neeti 3.0 Foundation", category: "Prelims + Mains + Interview" },
          { name: "Target State Judiciary", category: "UP / Bihar / MP / RJ" },
          { name: "Vakalat AIBE Foundation", category: "Bar Exam Prep" },
        ]}
        faq={[
          {
            q: "What is the PW Judiciary coupon code?",
            a: `Use ${data.codes.universal} at checkout on pw.live to save Rs. 150 to Rs. 500 depending on your Judiciary batch price.`,
          },
          {
            q: "Does the same code work on CLAT batches too?",
            a: `Yes, ${data.codes.universal} works on both Law Wallah CLAT and Judiciary batches.`,
          },
        ]}
        relatedLinks={[
          { href: "/pw-clat-coupon-code", label: "PW CLAT Coupon Code", desc: "CLAT Pro, Zenith & AILET batches" },
          { href: "/pw-store-coupon-code", label: "PW Store Coupon Code", desc: "Rs. 200 off on printed law bare acts & books" },
          { href: "/coupons", label: "All Active PW Coupon Codes", desc: "Browse all currently verified codes" },
        ]}
      />
    </>
  );
}
