import ExamCouponContent from "../components/ExamCouponContent";
import { getSiteData } from "../../lib/siteData";

export const metadata = {
  title: "PW CS Executive Coupon Code 2026-2027: CS Wallah Sarv Batch Discount | Priyanshu",
  description:
    "Verified PW CS Executive coupon code active for 2026 and 2027. Save up to Rs. 500 on CS Wallah ICSI CS Executive Sarv 2.0 (Module 1, Module 2, and Combo) batches on pw.live.",
  authors: [{ name: "Priyanshu Shekhar", url: "https://www.coupondaily.in/about" }],
  alternates: { canonical: "https://www.coupondaily.in/pw-cs-executive-coupon-code" },
  openGraph: {
    type: "article",
    locale: "en_IN",
    url: "https://www.coupondaily.in/pw-cs-executive-coupon-code",
    title: "PW CS Executive Coupon Code 2026-2027: Save on CS Wallah Batches",
    description:
      "Save up to Rs. 500 on ICSI CS Executive Sarv 2.0 Module 1, Module 2, and Combo batches on pw.live using verified PW coupon codes.",
    images: [{ url: "/priyanshu.jpg", width: 800, height: 800, alt: "Priyanshu - PW CS Executive Coupon Code" }],
  },
};

function buildJsonLd(data) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": "https://www.coupondaily.in/pw-cs-executive-coupon-code#article",
        headline: "PW CS Executive Coupon Code 2026-2027: Discount on CS Wallah Batches",
        image: "https://www.coupondaily.in/og-image.png",
        author: { "@id": "https://www.coupondaily.in/#person" },
        publisher: { "@id": "https://www.coupondaily.in/#organization" },
        datePublished: "2026-12-01",
        dateModified: data.couponCodes.primary.lastVerified,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": "https://www.coupondaily.in/pw-cs-executive-coupon-code",
        },
        inLanguage: "en-IN",
      },
      {
        "@type": "WebPage",
        "@id": "https://www.coupondaily.in/pw-cs-executive-coupon-code#webpage",
        url: "https://www.coupondaily.in/pw-cs-executive-coupon-code",
        name: "PW CS Executive Coupon Code 2026-2027: Discount on CS Wallah Batches",
        isPartOf: { "@id": "https://www.coupondaily.in/#website" },
        author: { "@id": "https://www.coupondaily.in/#person" },
        inLanguage: "en-IN",
        datePublished: "2026-12-01",
        dateModified: data.couponCodes.primary.lastVerified,
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.coupondaily.in/pw-cs-executive-coupon-code#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.coupondaily.in" },
          { "@type": "ListItem", position: 2, name: "PW Coupon Code", item: "https://www.coupondaily.in/pw-coupon-code" },
          { "@type": "ListItem", position: 3, name: "PW CS Executive Coupon Code", item: "https://www.coupondaily.in/pw-cs-executive-coupon-code" },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.coupondaily.in/pw-cs-executive-coupon-code#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "What is the PW CS Executive coupon code?",
            acceptedAnswer: {
              "@type": "Answer",
              text: `The active PW CS Executive coupon code is ${data.codes.universal}. Enter it at checkout on pw.live for Rs. 300 to Rs. 500 off on CS Wallah Sarv 2.0 Module 1, Module 2, and Combo batches.`,
            },
          },
          {
            "@type": "Question",
            name: "Are PW CS Executive batches updated for the ICSI New Syllabus?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, CS Wallah Sarv and Sarv 2.0 batches follow the latest ICSI New Syllabus across both Module 1 and Module 2.",
            },
          },
        ],
      },
    ],
  };
}

const CS_EDITORIAL_INSIGHTS = [
  {
    icon: "",
    heading: "Module-Wise vs Sarv Combo Batch",
    body: "If you are appearing for one module in June or December, you can pick the individual Module 1 or Module 2 batch. If you plan to attempt both modules, the Sarv 2.0 Combo saves more overall and qualifies for the full Rs. 500 ambassador discount tier.",
  },
  {
    icon: "",
    heading: "ICSI New Syllabus Alignment",
    body: "All CS Wallah batches cover Jurisprudence, Company Law, Setting up of Business, Capital Markets, and Tax Laws under the current ICSI Executive structure.",
  },
];

const CS_COMPARISON_HEADERS = ["CS Wallah Batch", "ICSI Scope", "Typical Price", "Code Discount", "Notes"];
const CS_COMPARISON_TABLE = [
  ["CS Executive Sarv 2.0 Module 1", "Group 1 (4 Papers)", "Rs. 4,999 - Rs. 6,999", { type: "active", value: "Rs. 500 OFF" }, "June & Dec cycles"],
  ["CS Executive Sarv 2.0 Module 2", "Group 2 (3 Papers)", "Rs. 4,999 - Rs. 6,999", { type: "active", value: "Rs. 500 OFF" }, "June & Dec cycles"],
  ["CS Executive Sarv Combo (M1 + M2)", "Both Modules", "Rs. 8,999 - Rs. 11,999", { type: "active", value: "Rs. 500 OFF" }, "Best value for full Executive"],
  ["CSEET Foundation Batch", "ICSI Entry Test", "Rs. 1,999 - Rs. 2,999", { type: "active", value: "Rs. 200 OFF" }, "For CSEET aspirants"],
];

export default async function PWCsExecutiveCouponCodePage() {
  const data = await getSiteData();
  const jsonLd = buildJsonLd(data);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ExamCouponContent
        codes={[data.codes.universal]}
        examName="CS Executive"
        h1="PW CS Executive Coupon Code 2026-2027: Save on CS Wallah Sarv Batches"
        subtitle="Apply the verified PW CS Executive coupon code at checkout on pw.live to save up to Rs. 500 on CS Wallah Sarv 2.0 Module 1, Module 2, and Combo batches."
        heroBadge="CS Wallah"
        pwUrl="https://pw.live/study/batches/all/cs"
        discountText="Up to Rs. 500 OFF on CS Executive Batches"
        introText={`CS Wallah by Physics Wallah provides structured online coaching for ICSI Company Secretary (CS) aspirants, covering CSEET and CS Executive under the new syllabus.

Use verified ambassador code ${data.codes.universal} at checkout on pw.live or the PW app to claim an instant discount on Module 1, Module 2, or the combined Sarv Combo batch.`}
        eligibilityNote="Works on all CS Executive Sarv, Sarv 2.0, Siddhant, and CSEET batches on pw.live and the PW mobile app."
        editorialInsights={CS_EDITORIAL_INSIGHTS}
        comparisonTitle="CS Wallah Executive Batch & Discount Guide"
        comparisonHeaders={CS_COMPARISON_HEADERS}
        comparisonTable={CS_COMPARISON_TABLE}
        bestTimeNote="ICSI conducts CS Executive exams in June and December. Enrolling right after CSEET results gives 6 months for single-module or 9 to 12 months for both modules."
        batches={[
          { name: "CS Executive Sarv 2.0 Combo", category: "Module 1 + Module 2" },
          { name: "CS Executive Sarv Module 1", category: "ICSI Group 1" },
          { name: "CS Executive Sarv Module 2", category: "ICSI Group 2" },
          { name: "CSEET Foundation", category: "Entry Level" },
        ]}
        faq={[
          {
            q: "What is the PW CS Executive coupon code?",
            a: `Use ${data.codes.universal} at checkout on pw.live to save Rs. 300 to Rs. 500 on CS Executive batches.`,
          },
          {
            q: "Does the code work on individual Module 1 or Module 2 purchases?",
            a: `Yes, ${data.codes.universal} works on individual module batches as well as the combined Sarv Combo.`,
          },
        ]}
        relatedLinks={[
          { href: "/pw-ca-coupon-code", label: "PW CA Coupon Code", desc: "CA Foundation, Inter & Final discounts" },
          { href: "/pw-acca-coupon-code", label: "PW ACCA Coupon Code", desc: "Ignite ACCA & Mahapack discounts" },
          { href: "/coupons", label: "All Active PW Coupon Codes", desc: "Browse all currently verified codes" },
        ]}
      />
    </>
  );
}
