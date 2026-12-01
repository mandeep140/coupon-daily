import ExamCouponContent from "../components/ExamCouponContent";
import { getSiteData } from "../../lib/siteData";

export const metadata = {
  title: "PW CSIR NET Coupon Code 2026-2027: Shodh Foundation & Pro Discount | Priyanshu",
  description:
    "Verified PW CSIR NET coupon code active for 2026 and 2027. Save up to Rs. 500 on CSIR NET Shodh Foundation and Shodh Pro batches for Life Sciences, Chemical Sciences, Maths, and Physics.",
  authors: [{ name: "Priyanshu Shekhar", url: "https://www.coupondaily.in/about" }],
  alternates: { canonical: "https://www.coupondaily.in/pw-csir-net-coupon-code" },
  openGraph: {
    type: "article",
    locale: "en_IN",
    url: "https://www.coupondaily.in/pw-csir-net-coupon-code",
    title: "PW CSIR NET Coupon Code 2026-2027: Save on Shodh Batches",
    description:
      "Save up to Rs. 500 on CSIR NET Shodh Foundation, Shodh Pro, and Shodh Fastrack batches on pw.live using verified PW coupon codes.",
    images: [{ url: "/priyanshu.jpg", width: 800, height: 800, alt: "Priyanshu - PW CSIR NET Coupon Code" }],
  },
};

function buildJsonLd(data) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": "https://www.coupondaily.in/pw-csir-net-coupon-code#article",
        headline: "PW CSIR NET Coupon Code 2026-2027: Verified Discount on Shodh Batches",
        image: "https://www.coupondaily.in/og-image.png",
        author: { "@id": "https://www.coupondaily.in/#person" },
        publisher: { "@id": "https://www.coupondaily.in/#organization" },
        datePublished: "2026-12-01",
        dateModified: data.couponCodes.primary.lastVerified,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": "https://www.coupondaily.in/pw-csir-net-coupon-code",
        },
        inLanguage: "en-IN",
      },
      {
        "@type": "WebPage",
        "@id": "https://www.coupondaily.in/pw-csir-net-coupon-code#webpage",
        url: "https://www.coupondaily.in/pw-csir-net-coupon-code",
        name: "PW CSIR NET Coupon Code 2026-2027: Save on Shodh Batches",
        isPartOf: { "@id": "https://www.coupondaily.in/#website" },
        author: { "@id": "https://www.coupondaily.in/#person" },
        inLanguage: "en-IN",
        datePublished: "2026-12-01",
        dateModified: data.couponCodes.primary.lastVerified,
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.coupondaily.in/pw-csir-net-coupon-code#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.coupondaily.in" },
          { "@type": "ListItem", position: 2, name: "PW Coupon Code", item: "https://www.coupondaily.in/pw-coupon-code" },
          { "@type": "ListItem", position: 3, name: "PW CSIR NET Coupon Code", item: "https://www.coupondaily.in/pw-csir-net-coupon-code" },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.coupondaily.in/pw-csir-net-coupon-code#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "What is the PW CSIR NET coupon code?",
            acceptedAnswer: {
              "@type": "Answer",
              text: `The verified PW CSIR NET coupon code is ${data.codes.universal}. Apply it at checkout on pw.live for Rs. 300 to Rs. 500 off on Shodh Foundation, Shodh Pro, and Shodh Fastrack batches.`,
            },
          },
          {
            "@type": "Question",
            name: "Which CSIR NET streams are offered on Physics Wallah?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "PW Shodh batches cover Life Sciences, Chemical Sciences, Mathematical Sciences, and Physical Sciences along with General Aptitude (Part A).",
            },
          },
        ],
      },
    ],
  };
}

const CSIR_EDITORIAL_INSIGHTS = [
  {
    icon: "",
    heading: "Shodh Foundation vs Shodh Pro",
    body: "Shodh Foundation targets a single June or December CSIR NET cycle. Shodh Pro adds dual-cycle validity, General Aptitude modules, mentorship, and test series access. Both accept the universal ambassador code.",
  },
  {
    icon: "",
    heading: "Part A General Aptitude Included",
    body: "Many science students lose JRF cutoffs by skipping Part A. Shodh batches include dedicated Part A quantitative and reasoning sessions alongside Part B & Part C core science.",
  },
];

const CSIR_COMPARISON_HEADERS = ["CSIR NET Batch", "Science Streams", "Typical Price", "Code Discount", "Notes"];
const CSIR_COMPARISON_TABLE = [
  ["Shodh Foundation (Jun/Dec)", "Life, Chemical, Maths, Physical", "Rs. 3,999 - Rs. 5,499", { type: "active", value: "Rs. 300 - Rs. 500 OFF" }, "Core CSIR NET syllabus + Part A"],
  ["Shodh Pro", "Life, Chemical, Maths, Physical", "Rs. 5,999 - Rs. 8,999", { type: "active", value: "Rs. 500 OFF" }, "Extended validity + mentorship"],
  ["Shodh Fastrack", "All 4 Science Streams", "Rs. 1,999 - Rs. 2,999", { type: "active", value: "Rs. 200 - Rs. 300 OFF" }, "Rapid pre-exam revision"],
];

export default async function PWCsirNetCouponCodePage() {
  const data = await getSiteData();
  const jsonLd = buildJsonLd(data);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ExamCouponContent
        codes={[data.codes.universal]}
        examName="CSIR NET"
        h1="PW CSIR NET Coupon Code 2026-2027: Save on Shodh Foundation & Pro Batches"
        subtitle="Apply the verified PW CSIR NET coupon code at checkout on pw.live to save Rs. 200 to Rs. 500 on Shodh Life Sciences, Chemical Sciences, Mathematical Sciences, and Physical Sciences."
        heroBadge="CSIR NET Wallah"
        pwUrl="https://pw.live/study/batches/all/csir-net"
        discountText="Rs. 200 to Rs. 500 OFF on CSIR NET Batches"
        introText={`CSIR NET Wallah's Shodh series prepares M.Sc students and researchers for JRF and Lectureship in Life Sciences, Chemical Sciences, Mathematical Sciences, and Physical Sciences.

Apply verified ambassador code ${data.codes.universal} at checkout on pw.live or the PW app to save on Shodh Foundation, Shodh Pro, and Shodh Fastrack enrollments.`}
        eligibilityNote="Applicable on all CSIR NET Shodh batches across Life Sciences, Chemical Sciences, Mathematical Sciences, and Physical Sciences."
        editorialInsights={CSIR_EDITORIAL_INSIGHTS}
        comparisonTitle="CSIR NET Shodh Batch & Coupon Savings"
        comparisonHeaders={CSIR_COMPARISON_HEADERS}
        comparisonTable={CSIR_COMPARISON_TABLE}
        bestTimeNote="CSIR UGC NET takes place twice annually (June and December). Shodh Foundation is ideal with 5 to 6 months left, while Shodh Fastrack works for 2-month revision."
        batches={[
          { name: "Shodh Life Sciences", category: "CSIR NET Life Sciences" },
          { name: "Shodh Chemical Sciences", category: "CSIR NET Chemistry" },
          { name: "Shodh Mathematical Sciences", category: "CSIR NET Mathematics" },
          { name: "Shodh Physical Sciences", category: "CSIR NET Physics" },
        ]}
        faq={[
          {
            q: "What is the PW CSIR NET coupon code?",
            a: `Use ${data.codes.universal} at checkout on pw.live for Rs. 200 to Rs. 500 off on Shodh CSIR NET batches.`,
          },
          {
            q: "Does this code work on IIT JAM Saakaar batches too?",
            a: `Yes, ${data.codes.universal} works on both CSIR NET Shodh and IIT JAM Saakaar batches.`,
          },
        ]}
        relatedLinks={[
          { href: "/pw-iit-jam-coupon-code", label: "PW IIT JAM Coupon Code", desc: "Saakaar batches for M.Sc entrances" },
          { href: "/pw-ugc-net-coupon-code", label: "PW UGC NET Coupon Code", desc: "Mission JRF batches for Paper 1 & 2" },
          { href: "/coupons", label: "All Active PW Coupon Codes", desc: "Browse all currently verified codes" },
        ]}
      />
    </>
  );
}
