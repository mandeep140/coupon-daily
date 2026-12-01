import ExamCouponContent from "../components/ExamCouponContent";
import { getSiteData } from "../../lib/siteData";

export const metadata = {
  title: "PW ACCA Coupon Code 2026-2027: Ignite ACCA & Mahapack Discount | Priyanshu",
  description:
    "Verified PW ACCA coupon code active for 2026 and 2027. Save up to Rs. 500 on Physics Wallah ACCA Ignite Knowledge, Applied Skills, and Full Course Mahapack batches on pw.live.",
  authors: [{ name: "Priyanshu Shekhar", url: "https://www.coupondaily.in/about" }],
  alternates: { canonical: "https://www.coupondaily.in/pw-acca-coupon-code" },
  openGraph: {
    type: "article",
    locale: "en_IN",
    url: "https://www.coupondaily.in/pw-acca-coupon-code",
    title: "PW ACCA Coupon Code 2026-2027: Discount on Ignite & Mahapack Batches",
    description:
      "Save up to Rs. 500 on PW ACCA Knowledge, Skill, and Full Course Mahapack batches using verified ambassador coupon codes.",
    images: [{ url: "/priyanshu.jpg", width: 800, height: 800, alt: "Priyanshu - PW ACCA Coupon Code" }],
  },
};

function buildJsonLd(data) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": "https://www.coupondaily.in/pw-acca-coupon-code#article",
        headline: "PW ACCA Coupon Code 2026-2027: Verified Discount on ACCA Batches",
        image: "https://www.coupondaily.in/og-image.png",
        author: { "@id": "https://www.coupondaily.in/#person" },
        publisher: { "@id": "https://www.coupondaily.in/#organization" },
        datePublished: "2026-12-01",
        dateModified: data.couponCodes.primary.lastVerified,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": "https://www.coupondaily.in/pw-acca-coupon-code",
        },
        inLanguage: "en-IN",
      },
      {
        "@type": "WebPage",
        "@id": "https://www.coupondaily.in/pw-acca-coupon-code#webpage",
        url: "https://www.coupondaily.in/pw-acca-coupon-code",
        name: "PW ACCA Coupon Code 2026-2027: Verified Discount on ACCA Batches",
        isPartOf: { "@id": "https://www.coupondaily.in/#website" },
        author: { "@id": "https://www.coupondaily.in/#person" },
        inLanguage: "en-IN",
        datePublished: "2026-12-01",
        dateModified: data.couponCodes.primary.lastVerified,
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.coupondaily.in/pw-acca-coupon-code#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.coupondaily.in" },
          { "@type": "ListItem", position: 2, name: "PW Coupon Code", item: "https://www.coupondaily.in/pw-coupon-code" },
          { "@type": "ListItem", position: 3, name: "PW ACCA Coupon Code", item: "https://www.coupondaily.in/pw-acca-coupon-code" },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.coupondaily.in/pw-acca-coupon-code#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "What is the verified PW ACCA coupon code?",
            acceptedAnswer: {
              "@type": "Answer",
              text: `The verified PW ACCA coupon code is ${data.codes.universal}. Apply it at checkout on pw.live for Rs. 500 extra off on ACCA Ignite and ACCA Mahapack batches.`,
            },
          },
          {
            "@type": "Question",
            name: "Which ACCA levels are covered on Physics Wallah?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "PW ACCA covers Applied Knowledge (BT, MA, FA), Applied Skills (LW, PM, TX, FR, AA, FM), and combined Knowledge + Skill Mahapack tracks.",
            },
          },
        ],
      },
    ],
  };
}

const ACCA_EDITORIAL_INSIGHTS = [
  {
    icon: "",
    heading: "Individual Ignite Batches vs ACCA Mahapack",
    body: "If you have exemptions from B.Com or CA Inter and only need Applied Skills papers, buying the Skill module or Mahapack makes more sense than starting from Knowledge. Both accept the universal ambassador code.",
  },
  {
    icon: "",
    heading: "Quarterly ACCA Exam Windows",
    body: "ACCA conducts Applied Skills exams four times a year (March, June, September, December) while Applied Knowledge exams are on-demand CBEs.",
  },
];

const ACCA_COMPARISON_HEADERS = ["PW ACCA Batch", "Papers Covered", "Typical Price", "Code Discount", "Notes"];
const ACCA_COMPARISON_TABLE = [
  ["Ignite ACCA Knowledge Batch", "BT, MA, FA", "Rs. 6,999 - Rs. 9,999", { type: "active", value: "Rs. 500 OFF" }, "Entry level (Applied Knowledge)"],
  ["ACCA Knowledge & Skill Mahapack", "Knowledge + Skill Papers", "Rs. 14,999 - Rs. 24,999", { type: "active", value: "Rs. 500 OFF" }, "Multi-level global accounting"],
  ["ACCA Full Course Mahapack", "All Core Tiers", "Rs. 24,999+", { type: "active", value: "Rs. 500 OFF" }, "Complete ACCA journey"],
];

export default async function PWAccaCouponCodePage() {
  const data = await getSiteData();
  const jsonLd = buildJsonLd(data);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ExamCouponContent
        codes={[data.codes.universal]}
        examName="ACCA"
        h1="PW ACCA Coupon Code 2026-2027: Discount on Ignite ACCA & Mahapack Batches"
        subtitle="Apply the verified PW ACCA coupon code at checkout on pw.live to save Rs. 500 on Ignite ACCA Knowledge, Applied Skills, and ACCA Mahapack programs."
        heroBadge="PW Finance / ACCA"
        pwUrl="https://pw.live/study/batches/all/acca"
        discountText="Rs. 500 OFF on PW ACCA Batches"
        introText={`Physics Wallah's Finance vertical offers structured coaching for ACCA (Association of Chartered Certified Accountants), covering Applied Knowledge (BT, MA, FA), Applied Skills, and combined Mahapack bundles at a fraction of traditional coaching fees.

Apply verified ambassador code ${data.codes.universal} at checkout on pw.live or the PW app to get Rs. 500 off on any ACCA batch.`}
        eligibilityNote="Valid on Ignite ACCA Knowledge, Applied Skills, and ACCA Full Course Mahapack batches on pw.live."
        editorialInsights={ACCA_EDITORIAL_INSIGHTS}
        comparisonTitle="PW ACCA Batch & Coupon Savings"
        comparisonHeaders={ACCA_COMPARISON_HEADERS}
        comparisonTable={ACCA_COMPARISON_TABLE}
        bestTimeNote="Since ACCA Skills exams happen quarterly (Mar, Jun, Sep, Dec), enrolling 3 to 4 months before a sitting gives enough time for CBE mock practice."
        batches={[
          { name: "Ignite ACCA Knowledge", category: "Applied Knowledge (BT, MA, FA)" },
          { name: "ACCA Knowledge & Skill Mahapack", category: "Multi-Tier Bundle" },
          { name: "ACCA Full Course Mahapack", category: "Complete ACCA Prep" },
        ]}
        faq={[
          {
            q: "What is the PW ACCA coupon code?",
            a: `Use ${data.codes.universal} at checkout on pw.live for Rs. 500 off on PW ACCA batches.`,
          },
          {
            q: "Does it apply to both Ignite Knowledge and Mahapack?",
            a: `Yes, ${data.codes.universal} is universal across all paid ACCA batches on pw.live.`,
          },
        ]}
        relatedLinks={[
          { href: "/pw-ca-coupon-code", label: "PW CA Coupon Code", desc: "CA Foundation, Inter & Final discounts" },
          { href: "/pw-cs-executive-coupon-code", label: "PW CS Executive Coupon Code", desc: "CS Wallah Sarv batch discounts" },
          { href: "/coupons", label: "All Active PW Coupon Codes", desc: "Browse all currently verified codes" },
        ]}
      />
    </>
  );
}
