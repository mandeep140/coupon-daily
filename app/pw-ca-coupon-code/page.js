import ExamCouponContent from "../components/ExamCouponContent";
import { getSiteData } from "../../lib/siteData";

export const metadata = {
  title: "PW CA Coupon Code 2026-2027: CA Foundation, Inter & Final Discount | Priyanshu",
  description:
    "Verified PW CA coupon code active for 2026 and 2027. Save up to Rs. 500 on CA Wallah Foundation, Intermediate (Udesh Regular / Group 1 & 2), and CA Final batches on pw.live.",
  authors: [{ name: "Priyanshu Shekhar", url: "https://www.coupondaily.in/about" }],
  alternates: { canonical: "https://www.coupondaily.in/pw-ca-coupon-code" },
  openGraph: {
    type: "article",
    locale: "en_IN",
    url: "https://www.coupondaily.in/pw-ca-coupon-code",
    title: "PW CA Coupon Code 2026-2027: CA Foundation, Inter & Final Discounts",
    description:
      "Save up to Rs. 500 on CA Wallah Foundation, Intermediate (Udesh Regular, Infinity Pro Combo), and CA Final courses with verified PW CA coupon codes.",
    images: [{ url: "/priyanshu.jpg", width: 800, height: 800, alt: "Priyanshu - PW CA Coupon Code" }],
  },
};

function buildJsonLd(data) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": "https://www.coupondaily.in/pw-ca-coupon-code#article",
        headline: "PW CA Coupon Code 2026-2027: Discount on CA Foundation, Inter & Final",
        image: "https://www.coupondaily.in/og-image.png",
        author: { "@id": "https://www.coupondaily.in/#person" },
        publisher: { "@id": "https://www.coupondaily.in/#organization" },
        datePublished: "2026-12-01",
        dateModified: data.couponCodes.primary.lastVerified,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": "https://www.coupondaily.in/pw-ca-coupon-code",
        },
        inLanguage: "en-IN",
      },
      {
        "@type": "WebPage",
        "@id": "https://www.coupondaily.in/pw-ca-coupon-code#webpage",
        url: "https://www.coupondaily.in/pw-ca-coupon-code",
        name: "PW CA Coupon Code 2026-2027: Discount on CA Foundation, Inter & Final",
        isPartOf: { "@id": "https://www.coupondaily.in/#website" },
        author: { "@id": "https://www.coupondaily.in/#person" },
        inLanguage: "en-IN",
        datePublished: "2026-12-01",
        dateModified: data.couponCodes.primary.lastVerified,
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.coupondaily.in/pw-ca-coupon-code#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.coupondaily.in" },
          { "@type": "ListItem", position: 2, name: "PW Coupon Code", item: "https://www.coupondaily.in/pw-coupon-code" },
          { "@type": "ListItem", position: 3, name: "PW CA Coupon Code", item: "https://www.coupondaily.in/pw-ca-coupon-code" },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.coupondaily.in/pw-ca-coupon-code#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "What is the PW CA coupon code for Foundation, Inter, and Final?",
            acceptedAnswer: {
              "@type": "Answer",
              text: `The verified PW CA coupon code is ${data.codes.universal}. It works across CA Foundation, CA Intermediate (Group 1, Group 2, and Both Groups Combo), and CA Final batches on pw.live.`,
            },
          },
          {
            "@type": "Question",
            name: "Does the coupon code work on CA Inter Infinity Pro Combo?",
            acceptedAnswer: {
              "@type": "Answer",
              text: `Yes, code ${data.codes.universal} gives Rs. 500 off on CA Inter Udesh Regular Pro and Infinity Pro Combo batches.`,
            },
          },
        ],
      },
    ],
  };
}

const CA_EDITORIAL_INSIGHTS = [
  {
    icon: "",
    heading: "Single Group vs Both Groups Combo in CA Inter",
    body: "Buying CA Intermediate Group 1 and Group 2 separately costs more than the Udesh Regular Combo or Infinity Pro Combo. Applying the universal code on the combined Both Groups batch unlocks the full Rs. 500 tier reduction.",
  },
  {
    icon: "",
    heading: "ICAI New Scheme Coverage",
    body: "CA Wallah batches follow the updated ICAI syllabus structure across Foundation (4 papers), Intermediate (6 papers across Group 1 & 2), and Final preparation modules.",
  },
];

const CA_COMPARISON_HEADERS = ["CA Level", "Popular PW Batch", "Typical Price", "Code Discount", "Notes"];
const CA_COMPARISON_TABLE = [
  ["CA Foundation", "Sampurna / Chanakya Foundation", "Rs. 3,499 - Rs. 4,999", { type: "active", value: "Rs. 300 - Rs. 500 OFF" }, "ICAI 4-paper Foundation"],
  ["CA Intermediate (Single Group)", "Udesh Regular G1 / G2", "Rs. 4,999 - Rs. 6,999", { type: "active", value: "Rs. 500 OFF" }, "Group-wise preparation"],
  ["CA Intermediate (Both Groups)", "CA Inter Infinity Pro Combo", "Rs. 8,999 - Rs. 12,999", { type: "active", value: "Rs. 500 OFF" }, "Best value for both groups"],
  ["CA Final", "CA Final Regular / Fast Track", "Rs. 6,999 - Rs. 14,999", { type: "active", value: "Rs. 500 OFF" }, "FR, AFM, Audit & DT/IDT"],
];

export default async function PWCaCouponCodePage() {
  const data = await getSiteData();
  const jsonLd = buildJsonLd(data);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ExamCouponContent
        codes={[data.codes.universal]}
        examName="CA (Foundation, Inter & Final)"
        h1="PW CA Coupon Code 2026-2027: CA Foundation, Intermediate & Final Discount"
        subtitle="Use the verified PW CA coupon code at checkout on pw.live to save up to Rs. 500 on CA Wallah Foundation, Udesh Intermediate, and CA Final batches."
        heroBadge="CA Wallah"
        pwUrl="https://pw.live/study/batches/all/ca"
        discountText="Up to Rs. 500 OFF on All CA Wallah Batches"
        introText={`CA Wallah by Physics Wallah covers all three stages of the ICAI Chartered Accountancy curriculum: CA Foundation, CA Intermediate (Group 1, Group 2, and Both Groups), and CA Final.

Apply the verified ambassador code ${data.codes.universal} at checkout on pw.live or the PW app to get Rs. 300 to Rs. 500 off on your CA batch enrollment.`}
        eligibilityNote="Valid on CA Foundation, CA Intermediate (Udesh Regular / Infinity Pro), and CA Final batches on pw.live and the PW app."
        editorialInsights={CA_EDITORIAL_INSIGHTS}
        comparisonTitle="CA Wallah Batch & Coupon Discount Breakdown"
        comparisonHeaders={CA_COMPARISON_HEADERS}
        comparisonTable={CA_COMPARISON_TABLE}
        bestTimeNote="ICAI conducts Foundation and Intermediate exams three times a year (Jan, May, Sep). Starting at least 5 to 6 months ahead of your target attempt ensures complete revision and RTP/MTP practice."
        batches={[
          { name: "CA Foundation Batch", category: "ICAI Entry Level" },
          { name: "Udesh Regular CA Inter", category: "Intermediate Group 1 & 2" },
          { name: "CA Inter Infinity Pro Combo", category: "Both Groups + Test Series" },
          { name: "CA Final Batches", category: "Final Stage Preparation" },
        ]}
        faq={[
          {
            q: "What is the PW CA coupon code?",
            a: `Apply ${data.codes.universal} at checkout on pw.live to save Rs. 300 to Rs. 500 across CA Foundation, Inter, and Final batches.`,
          },
          {
            q: "Does the same code work for CS Executive and ACCA?",
            a: `Yes, ${data.codes.universal} works across CA, CS Executive, and ACCA batches on pw.live.`,
          },
        ]}
        relatedLinks={[
          { href: "/pw-cs-executive-coupon-code", label: "PW CS Executive Coupon Code", desc: "CS Wallah Sarv & Siddhant batch discounts" },
          { href: "/pw-acca-coupon-code", label: "PW ACCA Coupon Code", desc: "Ignite ACCA & Mahapack discounts" },
          { href: "/pw-store-coupon-code", label: "PW Store Coupon Code", desc: "Rs. 200 off on CA printed books" },
          { href: "/coupons", label: "All Active PW Coupon Codes", desc: "Browse all currently verified codes" },
        ]}
      />
    </>
  );
}
