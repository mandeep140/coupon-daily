import ExamCouponContent from "../components/ExamCouponContent";
import { getSiteData } from "../../lib/siteData";

export const metadata = {
  title: "PW NEET Coupon Code 2027 – Yakeen NEET 2.0, Lakshya NEET & Arjuna NEET | Priyanshu",
  description:
    "Verified PW NEET coupon codes by Priyanshu – an Official PW Campus Ambassador from IIT Patna. Save ₹150–₹500 on Yakeen NEET 2.0 2027 (dropper), Lakshya NEET 2027, Arjuna NEET 2027. Also try SAY100 for NEET batches.",
  authors: [{ name: "Priyanshu Shekhar", url: "https://www.coupondaily.in/about" }],
  alternates: { canonical: "https://www.coupondaily.in/pw-neet-coupon-code" },
  openGraph: {
    type: "article",
    locale: "en_IN",
    url: "https://www.coupondaily.in/pw-neet-coupon-code",
    siteName: "CouponDaily – PW Coupon Code 2026",
    title: "PW NEET Coupon Code 2027 – Yakeen NEET 2.0, Lakshya NEET & Arjuna NEET Discount",
    description:
      "Verified PW NEET coupon code for Yakeen NEET 2.0 2027 (dropper), Lakshya NEET 2027, Arjuna NEET 2027. Save ₹150–₹500 at checkout on pw.live. Also try SAY100 for NEET batches.",
    images: [{ url: "/priyanshu.jpg", width: 800, height: 800, alt: "Priyanshu – PW NEET Coupon Code" }],
  },
};

function buildJsonLd(data) {
  return {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": "https://www.coupondaily.in/pw-neet-coupon-code#article",
      headline: "PW NEET Coupon Code 2027 – Verified Discount on Lakshya NEET, Arjuna NEET & Yakeen NEET",
      image: "https://www.coupondaily.in/og-image.png",
      author: { "@id": "https://www.coupondaily.in/#person" },
      publisher: { "@id": "https://www.coupondaily.in/#organization" },
      datePublished: "2026-01-15",
      dateModified: data.couponCodes.primary.lastVerified,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.coupondaily.in/pw-neet-coupon-code",
      },
      inLanguage: "en-IN",
    },
    {
      "@type": "WebPage",
      "@id": "https://www.coupondaily.in/pw-neet-coupon-code#webpage",
      url: "https://www.coupondaily.in/pw-neet-coupon-code",
      name: "PW NEET Coupon Code 2027 – Discount on Lakshya NEET & Arjuna NEET",
      isPartOf: { "@id": "https://www.coupondaily.in/#website" },
      author: { "@id": "https://www.coupondaily.in/#person" },
      inLanguage: "en-IN",
      datePublished: "2026-01-15",
      dateModified: data.couponCodes.primary.lastVerified,
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.coupondaily.in/pw-neet-coupon-code#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.coupondaily.in" },
        { "@type": "ListItem", position: 2, name: "PW Coupon Code", item: "https://www.coupondaily.in/pw-coupon-code" },
        { "@type": "ListItem", position: 3, name: "PW NEET Coupon Code", item: "https://www.coupondaily.in/pw-neet-coupon-code" },
      ],
    },
    {
      "@type": "Course",
      "@id": "https://www.coupondaily.in/pw-neet-coupon-code#course-offer",
      name: "PW NEET Online Preparation Batches 2027",
      description: `Physics Wallah NEET UG medical entrance batches (Arjuna NEET 2027, Lakshya NEET 2027, Yakeen NEET 2027) with verified discount codes ${data.codes.universal} and SAY100 for ₹150–₹500 off.`,
      provider: {
        "@type": "Organization",
        name: "Physics Wallah",
        sameAs: "https://pw.live",
      },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "INR",
        category: "Educational Discount",
        name: `PW NEET Coupon Code ${data.codes.universal} & SAY100`,
        description: `Verified ambassador discount code giving ₹150–₹500 off on all PW NEET batches on pw.live`,
        url: "https://www.coupondaily.in/pw-neet-coupon-code",
        offeredBy: { "@type": "Person", "@id": "https://www.coupondaily.in/#person" },
      },
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.coupondaily.in/pw-neet-coupon-code#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "What PW NEET coupon codes are currently active?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `The PW NEET coupon code is verified active: ${data.codes.universal} (verified ambassador code by Priyanshu from IIT Patna, last checked ${data.couponCodes.primary.lastVerified.slice(0, 10)}). It gives ₹150–₹500 off on Lakshya NEET, Arjuna NEET, Yakeen NEET and all NEET batches on pw.live.`,
          },
        },
        {
          "@type": "Question",
          name: "How much discount can I get on Yakeen NEET 3.0 2027?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yakeen NEET 3.0 2027 (the dropper batch) is priced above ₹4,999 for most plan variants. Using the verified ambassador code gives you ₹500 off at checkout. This batch launched in late July 2026 and is currently actively running for NEET 2027 droppers.",
          },
        },
        {
          "@type": "Question",
          name: "What is the PW coupon code for Yakeen NEET 2.0 2027?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `The verified PW coupon code for Yakeen NEET 2.0 2027 is ${data.codes.universal} (verified ambassador code by Priyanshu from IIT Patna). Yakeen NEET 2.0 2027 is the dropper batch for students retaking NEET. The batch is priced above ₹4,999, so applying the code saves you ₹500 at checkout. Also try SAY100 as an additional code for Yakeen NEET 2.0 2027.`,
          },
        },
        {
          "@type": "Question",
          name: "What is the PW coupon code for Lakshya NEET 2027?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `Use ${data.codes.universal} for Lakshya NEET 2027 — the one-year intensive NEET program for Class 12 students. The batch is priced above ₹4,999, so the code saves you ₹500 at checkout on pw.live.`,
          },
        },
        {
          "@type": "Question",
          name: "What is the PW coupon code for Arjuna NEET 2027?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `The current verified code ${data.codes.universal} works on Arjuna NEET 2027, the two-year NEET program for Class 11 students. Apply it at checkout on pw.live for ₹500 off. SAY100 is also valid for Arjuna NEET 2027.`,
          },
        },
        {
          "@type": "Question",
          name: "Is there a PW coupon code for Yakeen NEET Hindi medium 2027?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `Yes. The ambassador code ${data.codes.universal} works on Hindi medium NEET batches including Yakeen NEET Hindi 2027 on pw.live. Hindi and English medium batches both accept the same universal ambassador code.`,
          },
        },
      ],
    },
  ],
  };
}

const NEET_EDITORIAL_INSIGHTS = [
  {
    icon: "",
    heading: "The NEET Checkout Mistake That Costs Students ₹500",
    body: "NEET aspirants often try to apply the coupon code before logging into the PW app. The coupon field only activates after you are logged in with your registered mobile number and have selected a specific batch plan. Applying a code on the browse screen (before hitting Buy Now) will not work. Always log in → select batch → choose plan → proceed to payment → then apply the code.",
  },
  {
    icon: "",
    heading: "Which NEET Batch Gets the Biggest Absolute Saving",
    body: "Yakeen NEET 3.0 (dropper batch) and Lakshya NEET (Class 12) are both priced above ₹4,999, giving you the maximum ₹500 off with the code. Arjuna NEET (Class 11) for two-year programs is similarly priced. Foundation NEET batches under ₹3,000 get ₹200–₹300 off — a higher percentage but smaller absolute saving. If you are choosing between plans, the Infinity plan has the best cost-to-content ratio for serious NEET preparation.",
  },
  {
    icon: "",
    heading: "NEET Batch Enrollment Timing — What Actually Matters",
    body: "From what we have observed across thousands of student enrollments: NEET aspirants who join the Arjuna or Lakshya batch in July–August consistently outperform those who join in November–December. The coupon code discount is constant year-round, but sale prices during Independence Day (August 15) and Diwali (October) can add ₹300–₹500 more. The total combined difference between enrolling now vs during a sale is usually ₹300–₹500 — worth considering, but not worth delaying two months of structured preparation.",
  },
  {
    icon: "",
    heading: "Biology Preparation in PW NEET — An Honest Assessment",
    body: "Students frequently ask whether PW NEET covers NCERT Biology thoroughly enough for the real exam. Based on student feedback we have collected: PW's Biology lectures are NCERT-focused and exam-aligned, with specific emphasis on assertion-reason and diagram-based questions that NEET regularly tests. The Real Test Series also replicates the NEET question paper pattern closely. Where students struggle is in consistent NCERT revision — that is a discipline issue, not a content gap.",
  },
  {
    icon: "",
    heading: "Yakeen vs Lakshya vs Arjuna — The Clearest Distinction",
    body: "Yakeen NEET 3.0 is exclusively for students who appeared for NEET at least once and are taking a drop year. It does not start from basics — it assumes Class 11 and 12 content is familiar and focuses on revision, advanced practice, and test-taking strategy. If you are a first-time NEET student, Arjuna (Class 11) or Lakshya (Class 12) is the right path. Using the wrong batch type is the biggest avoidable mistake NEET aspirants make when enrolling.",
  },
];

const NEET_COMPARISON_HEADERS = ["Batch", "Who Should Join", "Duration", "Typical Price", "Code Savings"];
const NEET_COMPARISON_TABLE = [
  ["Arjuna NEET 3.0 2027", "Class 11 starting early", "2 years", "₹5,500–₹7,000", { type: "active", value: "₹500 OFF" }],
  ["Lakshya NEET 2027", "Class 12 focused", "1 year", "₹5,500–₹7,000", { type: "active", value: "₹500 OFF" }],
  ["Yakeen NEET 3.0 2027", "NEET droppers only", "1 year", "₹4,999–₹6,000", { type: "active", value: "₹500 OFF" }],
  ["NEET Real Test Series", "Supplemental testing", "6–12 months", "₹1,999–₹2,999", { type: "active", value: "₹200 OFF" }],
  ["NEET Foundation (Class 10)", "Early NEET starters", "1 year", "₹1,500–₹2,500", { type: "active", value: "₹150–₹200 OFF" }],
];

export const dynamic = "force-dynamic";

export default async function PWNeetCouponCodePage() {
  const data = await getSiteData();
  const jeeCode = data.codes.jee || "SAY100";
  const jsonLd = buildJsonLd(data);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ExamCouponContent
        codes={[data.codes.universal, jeeCode]}
        examName="NEET"
        h1="PW NEET Coupon Code 2027 – Yakeen NEET 2.0, Lakshya NEET & Arjuna NEET Discount"
        subtitle={`Two verified PW NEET coupon codes are active right now — use ${data.codes.universal} (universal ambassador code) or ${jeeCode} (NEET-specific code) at checkout on pw.live to save ₹150–₹500 on Yakeen NEET 2.0 2027 (dropper), Lakshya NEET 2027, Arjuna NEET 2027, and every other Physics Wallah NEET batch.`}
        heroBadge="NEET Special"
        pwUrl="https://pw.live/study/batches/all/neet"
        discountText="₹150–₹500 OFF on All PW NEET Batches"
        introText={`Physics Wallah's NEET preparation has grown into one of the largest medical entrance coaching programs in India. The platform covers all three NEET subjects — Physics, Chemistry, and Biology — with NCERT-aligned live lectures, full-length mock tests calibrated to the NMC pattern, and chapter-wise Daily Practice Papers.

Two verified codes are active for NEET batches right now:
• ${data.codes.universal} — the universal ambassador code by Priyanshu (IIT Patna). Works on all PW batches across every category including Yakeen NEET 2.0 2027, Lakshya NEET 2027, and Arjuna NEET 2027.
• ${jeeCode} — a category-specific code valid for NEET, JEE, and Foundation batches.

Try both at checkout — apply whichever gives the higher discount for your specific batch and plan. Since most full NEET batches are priced above ₹4,999, both codes can save you ₹500 at checkout. The Independence Day Sale (August 13–15, 2026) has now concluded. The next major discount window is the Diwali Sale in October–November 2026.`}
        eligibilityNote="This code applies to paid NEET batches on pw.live and the PW app. It does not apply to free content, PW Khazana lectures, or individual chapters priced below ₹100. NEET aspirants using wallet credits should apply the code first, then add wallet balance — applying in the reverse order can cause the code field to disappear."
        editorialInsights={NEET_EDITORIAL_INSIGHTS}
        comparisonTitle="PW NEET Batch Comparison — Who Should Enroll & Expected Savings"
        comparisonHeaders={NEET_COMPARISON_HEADERS}
        comparisonTable={NEET_COMPARISON_TABLE}
        bestTimeNote={`NEET batch enrollments peak in two windows: late summer/early autumn (when 2027 academic sessions stabilize) and October–November (Diwali sale period). Dropper batches like Yakeen NEET 3.0 2027 are actively running, making September 2026 the optimal time to join before syllabus coverage accelerates.

The upcoming major festive shopping event is the PW Diwali Sale in October–November 2026, offering festive price reductions.

For students on a strict budget: the best approach is to use the ambassador code today (guaranteed ₹500 off on batches above ₹4,999) or ${jeeCode}. Do not delay your preparation just to wait for the next sale — saving an extra couple hundred rupees is never worth missing weeks of high-yield live lectures and daily test papers.`}
        batches={[
          { name: "Lakshya NEET 2026", category: "Class 12 | NEET UG" },
          { name: "Arjuna NEET 2026", category: "Class 11 | NEET UG" },
          { name: "Lakshya NEET 2027", category: "Class 12 | NEET UG" },
          { name: "Arjuna NEET 3.0 2027", category: "Class 11 | NEET UG" },
          { name: "Yakeen NEET 3.0 2027", category: "Dropper | NEET UG (Active September 2026)" },
          { name: "NEET Real Test Series", category: "Supplemental | All NEET Students" },
        ]}
        faq={[
          {
            q: "What PW NEET coupon codes are currently verified active?",
            a: `Two codes are verified for NEET batches: (1) ${data.codes.universal} — the universal ambassador code by Priyanshu from IIT Patna, works on all PW batches (last checked ${data.couponCodes.primary.lastVerified.slice(0, 10)}). (2) ${jeeCode} — a NEET-specific code also valid for JEE and Foundation batches. Try both at checkout on pw.live and use whichever gives the higher discount.`,
          },
          {
            q: "Can I use the PW NEET coupon code on Yakeen NEET 2.0 2027?",
            a: `Yes. Both ${data.codes.universal} and ${jeeCode} work on Yakeen NEET 2.0 2027 (the dropper batch). This batch is actively enrolling and is priced above ₹4,999, so applying either code gives you ₹500 off instantly at checkout.`,
          },
          {
            q: "Should I choose Lakshya NEET or Arjuna NEET?",
            a: "Lakshya NEET 2027 is for Class 12 students targeting NEET in the current exam cycle with a one-year intensive program. Arjuna NEET 2027 is a two-year program for Class 11 students who want to build from fundamentals. If you have already completed Class 12 content and are repeating NEET, Yakeen NEET 2.0 2027 (dropper batch) is specifically designed for your situation. Both codes work on all three batches.",
          },
          {
            q: "Why is my PW NEET coupon code showing invalid?",
            a: "The most common cause is applying the code before selecting a plan. Make sure you are: logged in → have chosen your batch → selected a specific plan (Base, Infinity, etc.) → clicked Buy Now → then applying the code on the payment screen. Wallet credits can also interfere — uncheck PW wallet balance, apply the code, then re-add wallet credits if needed.",
          },
          {
            q: "Does the NEET coupon code work for Arjuna NEET foundation batch?",
            a: `Yes. Both ${data.codes.universal} and ${jeeCode} work on foundation and NEET preparatory batches on pw.live. Foundation batches are typically priced below ₹2,999, so the discount is ₹150–₹200, not the full ₹500.`,
          },
        ]}
        relatedLinks={[
          { href: "/blog/pw-diwali-sale-2026-coupon-code-offers", label: "PW Diwali Sale 2026 Guide", desc: "Upcoming festive discounts & code stacking" },
          { href: "/blog/lakshya-vs-arjuna-vs-yakeen-batch-comparison-2027", label: "Lakshya vs Arjuna vs Yakeen", desc: "Which NEET batch to choose for 2027" },
          { href: "/pw-jee-coupon-code", label: "PW JEE Coupon Code", desc: "Discount on Lakshya JEE & Arjuna JEE" },
          { href: "/pw-upsc-coupon-code", label: "PW UPSC Coupon Code", desc: "PW OnlyIAS UPSC batch discounts" },
          { href: "/pw-store-coupon-code", label: "PW Store Coupon Code", desc: "₹200 off on printed NEET books, DPP modules & study kits at store.pw.live" },
          { href: "/pw-coupon-code", label: "PW Coupon Code", desc: "About Priyanshu's verified ambassador codes" },
          { href: "/coupons", label: "All Active PW Coupon Codes", desc: "Browse all currently verified codes" },
          { href: "/blog/pw-store-coupon-code-2026", label: "PW Store Guide 2026", desc: "Complete guide to saving on books, kits & stationery" },
        ]}
      />
    </>
  );
}
