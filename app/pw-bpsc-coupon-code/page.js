import ExamCouponContent from "../components/ExamCouponContent";
import { getSiteData } from "../../lib/siteData";

export const metadata = {
  title: "PW BPSC Coupon Code 2026-2027: Saksham Foundation Batch Discount | Priyanshu",
  description:
    "Verified PW BPSC coupon code active for 2026 and 2027. Save up to Rs. 500 on BPSC Wallah Saksham 72nd & 73rd BPSC Foundation (Prelims + Mains + Essay) batches on pw.live.",
  authors: [{ name: "Priyanshu Shekhar", url: "https://www.coupondaily.in/about" }],
  alternates: { canonical: "https://www.coupondaily.in/pw-bpsc-coupon-code" },
  openGraph: {
    type: "article",
    locale: "en_IN",
    url: "https://www.coupondaily.in/pw-bpsc-coupon-code",
    title: "PW BPSC Coupon Code 2026-2027: Save on Saksham BPSC Batches",
    description:
      "Save up to Rs. 500 on Sarv Saksham 73rd BPSC Foundation and Saksham 2.0/3.0 batches on pw.live using verified PW coupon codes.",
    images: [{ url: "/priyanshu.jpg", width: 800, height: 800, alt: "Priyanshu - PW BPSC Coupon Code" }],
  },
};

function buildJsonLd(data) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": "https://www.coupondaily.in/pw-bpsc-coupon-code#article",
        headline: "PW BPSC Coupon Code 2026-2027: Discount on Saksham BPSC Foundation Batches",
        image: "https://www.coupondaily.in/og-image.png",
        author: { "@id": "https://www.coupondaily.in/#person" },
        publisher: { "@id": "https://www.coupondaily.in/#organization" },
        datePublished: "2026-12-01",
        dateModified: data.couponCodes.primary.lastVerified,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": "https://www.coupondaily.in/pw-bpsc-coupon-code",
        },
        inLanguage: "en-IN",
      },
      {
        "@type": "WebPage",
        "@id": "https://www.coupondaily.in/pw-bpsc-coupon-code#webpage",
        url: "https://www.coupondaily.in/pw-bpsc-coupon-code",
        name: "PW BPSC Coupon Code 2026-2027: Save on Saksham BPSC Batches",
        isPartOf: { "@id": "https://www.coupondaily.in/#website" },
        author: { "@id": "https://www.coupondaily.in/#person" },
        inLanguage: "en-IN",
        datePublished: "2026-12-01",
        dateModified: data.couponCodes.primary.lastVerified,
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.coupondaily.in/pw-bpsc-coupon-code#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.coupondaily.in" },
          { "@type": "ListItem", position: 2, name: "PW Coupon Code", item: "https://www.coupondaily.in/pw-coupon-code" },
          { "@type": "ListItem", position: 3, name: "PW BPSC Coupon Code", item: "https://www.coupondaily.in/pw-bpsc-coupon-code" },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.coupondaily.in/pw-bpsc-coupon-code#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "What is the PW BPSC coupon code?",
            acceptedAnswer: {
              "@type": "Answer",
              text: `The verified PW BPSC coupon code is ${data.codes.universal}. Apply it at checkout on pw.live to save Rs. 300 to Rs. 500 on Sarv Saksham 72nd and 73rd BPSC Foundation batches.`,
            },
          },
          {
            "@type": "Question",
            name: "Does BPSC Wallah Saksham cover both Prelims and Mains?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, Saksham Foundation batches cover BPSC Prelims GS, Mains GS Paper 1 & 2, Essay writing, and Bihar-specific GK/current affairs.",
            },
          },
        ],
      },
    ],
  };
}

const BPSC_EDITORIAL_INSIGHTS = [
  {
    icon: "",
    heading: "Bihar-Specific Coverage + Mains Answer Writing",
    body: "Unlike generic UPSC batches, BPSC Wallah Saksham includes dedicated Bihar History, Bihar Geography, Bihar Budget/Economic Survey, and BPSC Mains Essay & GS answer-writing evaluation.",
  },
  {
    icon: "",
    heading: "Hinglish and Hindi Medium Support",
    body: "Saksham Foundation batches are offered in Hinglish and Hindi mediums so aspirants from both backgrounds can follow Mains answer-writing sessions comfortably.",
  },
];

const BPSC_COMPARISON_HEADERS = ["BPSC Batch", "Target Exam", "Typical Price", "Code Discount", "Notes"];
const BPSC_COMPARISON_TABLE = [
  ["Sarv Saksham 73rd BPSC Foundation", "73rd BPSC (Prelims + Mains + Essay)", "Rs. 4,499 - Rs. 5,999", { type: "active", value: "Rs. 300 - Rs. 500 OFF" }, "Complete integrated foundation"],
  ["Saksham 2.0 / 3.0 73rd BPSC", "73rd BPSC", "Rs. 3,999 - Rs. 4,999", { type: "active", value: "Rs. 300 - Rs. 500 OFF" }, "Includes bridge & test series"],
  ["BPSC Prelims Crash / Revision", "72nd / 73rd BPSC Prelims", "Rs. 1,499 - Rs. 2,499", { type: "active", value: "Rs. 150 - Rs. 200 OFF" }, "Pre-exam rapid revision"],
];

export default async function PWBpscCouponCodePage() {
  const data = await getSiteData();
  const jsonLd = buildJsonLd(data);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ExamCouponContent
        codes={[data.codes.universal]}
        examName="BPSC"
        h1="PW BPSC Coupon Code 2026-2027: Saksham 72nd & 73rd BPSC Batch Discount"
        subtitle="Apply the verified PW BPSC coupon code at checkout on pw.live to save Rs. 300 to Rs. 500 on BPSC Wallah Saksham Foundation batches (Prelims + Mains + Essay)."
        heroBadge="BPSC Wallah"
        pwUrl="https://pw.live/study/batches/all/state-psc"
        discountText="Rs. 300 to Rs. 500 OFF on PW BPSC Batches"
        introText={`BPSC Wallah (under PW State PSC / PW OnlyIAS) offers dedicated preparation for Bihar Public Service Commission Combined Competitive Examinations through its Saksham series. Batches cover Prelims, Mains GS Paper 1 & 2, Essay writing, and Bihar-specific GK.

Apply verified ambassador code ${data.codes.universal} at checkout on pw.live or the PW app to get an instant fee reduction on any Saksham BPSC batch.`}
        eligibilityNote="Valid on Sarv Saksham 72nd & 73rd BPSC Foundation, Saksham 2.0/3.0, and BPSC Prelims batches on pw.live."
        editorialInsights={BPSC_EDITORIAL_INSIGHTS}
        comparisonTitle="BPSC Wallah Saksham Batch & Coupon Guide"
        comparisonHeaders={BPSC_COMPARISON_HEADERS}
        comparisonTable={BPSC_COMPARISON_TABLE}
        bestTimeNote="BPSC Prelims and Mains run on an annual cycle. Joining Sarv Saksham early lets you complete Bihar-specific modules and Mains answer-writing practice well before Prelims."
        batches={[
          { name: "Sarv Saksham 73rd BPSC", category: "Prelims + Mains + Essay" },
          { name: "Saksham 2.0 / 3.0 BPSC", category: "73rd BPSC Foundation" },
          { name: "BPSC Prelims Target", category: "Prelims Revision" },
        ]}
        faq={[
          {
            q: "What is the PW BPSC coupon code?",
            a: `Use ${data.codes.universal} at checkout on pw.live to save Rs. 150 to Rs. 500 on BPSC Wallah Saksham batches.`,
          },
          {
            q: "Does the same code work on PW OnlyIAS UPSC batches?",
            a: `Yes, ${data.codes.universal} works on both State PSC (BPSC, UPPSC) and UPSC CSE PW OnlyIAS batches.`,
          },
        ]}
        relatedLinks={[
          { href: "/pw-upsc-coupon-code", label: "PW UPSC Coupon Code", desc: "PW OnlyIAS Sankalp & Pinnacle batches" },
          { href: "/pw-test-series-coupon-code", label: "PW Test Series Coupon Code", desc: `Code ${data.codes.testSeries} for PSC mock tests` },
          { href: "/coupons", label: "All Active PW Coupon Codes", desc: "Browse all currently verified codes" },
        ]}
      />
    </>
  );
}
