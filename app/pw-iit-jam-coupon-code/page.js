import ExamCouponContent from "../components/ExamCouponContent";
import { getSiteData } from "../../lib/siteData";

export const metadata = {
  title: "PW IIT JAM Coupon Code 2026-2027: Saakaar Batch Discount | Priyanshu",
  description:
    "Verified PW IIT JAM coupon code active for 2026 and 2027. Save up to Rs. 500 on IIT JAM Saakaar Physics, Chemistry, Mathematics, and Biotechnology batches on pw.live. Verified by Priyanshu Shekhar.",
  authors: [{ name: "Priyanshu Shekhar", url: "https://www.coupondaily.in/about" }],
  alternates: { canonical: "https://www.coupondaily.in/pw-iit-jam-coupon-code" },
  openGraph: {
    type: "article",
    locale: "en_IN",
    url: "https://www.coupondaily.in/pw-iit-jam-coupon-code",
    title: "PW IIT JAM Coupon Code 2026-2027: Save on Saakaar Batches",
    description:
      "Use verified PW IIT JAM coupon code for Saakaar, Saakaar Pro, and Saakaar Infinity batches across Physics, Chemistry, Maths, and Biotech.",
    images: [{ url: "/priyanshu.jpg", width: 800, height: 800, alt: "Priyanshu - PW IIT JAM Coupon Code" }],
  },
};

function buildJsonLd(data) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": "https://www.coupondaily.in/pw-iit-jam-coupon-code#article",
        headline: "PW IIT JAM Coupon Code 2026-2027: Verified Discount on Saakaar Batches",
        image: "https://www.coupondaily.in/og-image.png",
        author: { "@id": "https://www.coupondaily.in/#person" },
        publisher: { "@id": "https://www.coupondaily.in/#organization" },
        datePublished: "2026-12-01",
        dateModified: data.couponCodes.primary.lastVerified,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": "https://www.coupondaily.in/pw-iit-jam-coupon-code",
        },
        inLanguage: "en-IN",
      },
      {
        "@type": "WebPage",
        "@id": "https://www.coupondaily.in/pw-iit-jam-coupon-code#webpage",
        url: "https://www.coupondaily.in/pw-iit-jam-coupon-code",
        name: "PW IIT JAM Coupon Code 2026-2027: Save on Saakaar Batches",
        isPartOf: { "@id": "https://www.coupondaily.in/#website" },
        author: { "@id": "https://www.coupondaily.in/#person" },
        inLanguage: "en-IN",
        datePublished: "2026-12-01",
        dateModified: data.couponCodes.primary.lastVerified,
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.coupondaily.in/pw-iit-jam-coupon-code#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.coupondaily.in" },
          { "@type": "ListItem", position: 2, name: "PW Coupon Code", item: "https://www.coupondaily.in/pw-coupon-code" },
          { "@type": "ListItem", position: 3, name: "PW IIT JAM Coupon Code", item: "https://www.coupondaily.in/pw-iit-jam-coupon-code" },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.coupondaily.in/pw-iit-jam-coupon-code#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "What is the active PW IIT JAM coupon code?",
            acceptedAnswer: {
              "@type": "Answer",
              text: `The verified PW IIT JAM coupon code is ${data.codes.universal}. Apply it at checkout on pw.live for Rs. 300 to Rs. 500 off on Saakaar IIT JAM batches.`,
            },
          },
          {
            "@type": "Question",
            name: "Which IIT JAM subjects are covered by PW Saakaar batches?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "PW Saakaar batches cover Physics, Chemistry, Mathematics, Biotechnology, and Mathematical Statistics for IIT JAM and CUET PG M.Sc entrances.",
            },
          },
        ],
      },
    ],
  };
}

const JAM_EDITORIAL_INSIGHTS = [
  {
    icon: "",
    heading: "Saakaar Standard vs Saakaar Pro / Infinity",
    body: "Saakaar standard batches include live classes, DPPs, and topic tests. Saakaar Pro and Infinity add Khazana recorded libraries, mentorship, and extended test passes. Applying the universal code gives Rs. 300 off on standard batches and up to Rs. 500 off on Pro/Infinity plans.",
  },
  {
    icon: "",
    heading: "IIT JAM + CUET PG Dual Preparation",
    body: "Because IIT JAM and CUET PG M.Sc syllabi overlap heavily, PW Saakaar batches help B.Sc students prepare for both IIT/IISc admissions and central university M.Sc seats under a single enrollment.",
  },
];

const JAM_COMPARISON_HEADERS = ["Batch", "Subjects", "Typical Price", "Code Discount", "Notes"];
const JAM_COMPARISON_TABLE = [
  ["Saakaar 2027 (1.0 / 2.0 / 3.0)", "Physics, Chem, Maths, Biotech", "Rs. 3,999 - Rs. 4,999", { type: "active", value: "Rs. 300 - Rs. 500 OFF" }, "Core IIT JAM full syllabus"],
  ["Saakaar Pro / Infinity 2027", "Physics, Chem, Maths, Biotech", "Rs. 5,999 - Rs. 7,999", { type: "active", value: "Rs. 500 OFF" }, "Includes Khazana & mentorship"],
  ["IIT JAM + CUET PG Combo", "All Science Streams", "Rs. 4,999+", { type: "active", value: "Rs. 500 OFF" }, "Covers both entrance exams"],
];

export default async function PWIitJamCouponCodePage() {
  const data = await getSiteData();
  const jsonLd = buildJsonLd(data);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ExamCouponContent
        codes={[data.codes.universal]}
        examName="IIT JAM"
        h1="PW IIT JAM Coupon Code 2026-2027: Save on Saakaar Physics, Chemistry, Maths & Biotech"
        subtitle="Apply the verified PW IIT JAM coupon code at checkout on pw.live to save Rs. 300 to Rs. 500 on Saakaar, Saakaar Pro, and Saakaar Infinity batches."
        heroBadge="IIT JAM Special"
        pwUrl="https://pw.live/study/batches/all/iit-jam"
        discountText="Rs. 300 to Rs. 500 OFF on PW IIT JAM Batches"
        introText={`Physics Wallah's Saakaar series is built for B.Sc students aiming for M.Sc and Integrated PhD admissions at IITs, IISc, and NITs through IIT JAM. Separate subject batches are offered for Physics (PH), Chemistry (CY), Mathematics (MA), Biotechnology (BT), and Mathematical Statistics (MS).

Apply ambassador code ${data.codes.universal} at checkout on pw.live or the PW app to claim an instant discount on any Saakaar batch variant.`}
        eligibilityNote="Applicable on all IIT JAM Saakaar batches (1.0, 2.0, 3.0, 4.0, Pro, Infinity) across Physics, Chemistry, Mathematics, and Biotechnology."
        editorialInsights={JAM_EDITORIAL_INSIGHTS}
        comparisonTitle="PW IIT JAM Batch Pricing & Coupon Savings"
        comparisonHeaders={JAM_COMPARISON_HEADERS}
        comparisonTable={JAM_COMPARISON_TABLE}
        bestTimeNote="IIT JAM is conducted every February. Joining Saakaar 2.0 or 3.0 early in your final year gives enough time to finish core derivations and previous year numericals."
        batches={[
          { name: "Saakaar IIT JAM Physics", category: "M.Sc Physics" },
          { name: "Saakaar IIT JAM Chemistry", category: "M.Sc Chemistry" },
          { name: "Saakaar IIT JAM Mathematics", category: "M.Sc Mathematics" },
          { name: "Saakaar IIT JAM Biotechnology", category: "M.Sc Biotech & Life Sciences" },
        ]}
        faq={[
          {
            q: "What is the PW IIT JAM coupon code?",
            a: `Use ${data.codes.universal} at checkout on pw.live for Rs. 300 to Rs. 500 off on all Saakaar IIT JAM batches.`,
          },
          {
            q: `Can I use ${data.codes.testSeries} on IIT JAM test series?`,
            a: `Yes, code ${data.codes.testSeries} applies to standalone IIT JAM test series packages.`,
          },
        ]}
        relatedLinks={[
          { href: "/pw-csir-net-coupon-code", label: "PW CSIR NET Coupon Code", desc: "Shodh batches for M.Sc & PhD aspirants" },
          { href: "/pw-test-series-coupon-code", label: "PW Test Series Coupon Code", desc: `Code ${data.codes.testSeries} for IIT JAM test series` },
          { href: "/coupons", label: "All Active PW Coupon Codes", desc: "Browse all currently verified codes" },
        ]}
      />
    </>
  );
}
