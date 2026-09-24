import ExamCouponContent from "../components/ExamCouponContent";
import { getSiteData } from "../../lib/siteData";

export const metadata = {
  title: "PW SSC Coupon Code 2026–2027 – SSC CGL, SSC JE, RRB JE & Railway Wallah | Priyanshu",
  description:
    "Verified PW SSC coupon code active for 2026–2027. Save ₹150–₹300 on SSC Wallah batches: SSC CGL, SSC JE, RRB JE, AE JE, CHSL, CPO, Railway, and Banking Wallah. Verified by Priyanshu, IIT Patna.",
  authors: [{ name: "Priyanshu Shekhar", url: "https://www.coupondaily.in/about" }],
  alternates: { canonical: "https://www.coupondaily.in/pw-ssc-coupon-code" },
  openGraph: {
    type: "article", locale: "en_IN", url: "https://www.coupondaily.in/pw-ssc-coupon-code",
    title: "PW SSC Coupon Code 2026–2027 – Discount on SSC Wallah CGL, CHSL, CPO Batches",
    description: "Verified PW SSC coupon codes — save ₹150–₹300 on SSC Wallah batches for CGL, CHSL, CPO, MTS, GD and more on pw.live.",
    images: [{ url: "/priyanshu.jpg", width: 800, height: 800, alt: "Priyanshu – PW SSC Coupon Code" }],
  },
};

function buildJsonLd(data) {
  return {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": "https://www.coupondaily.in/pw-ssc-coupon-code#article",
      headline: "PW SSC Coupon Code 2026–2027 – Verified Discount on SSC Wallah Batches",
      image: "https://www.coupondaily.in/og-image.png",
      author: { "@id": "https://www.coupondaily.in/#person" },
      publisher: { "@id": "https://www.coupondaily.in/#organization" },
      datePublished: "2026-01-15",
      dateModified: data.couponCodes.primary.lastVerified,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.coupondaily.in/pw-ssc-coupon-code",
      },
      inLanguage: "en-IN",
    },
    {
      "@type": "WebPage",
      "@id": "https://www.coupondaily.in/pw-ssc-coupon-code#webpage",
      url: "https://www.coupondaily.in/pw-ssc-coupon-code",
      name: "PW SSC Coupon Code 2026–2027 – Discount on SSC Wallah Batches",
      isPartOf: { "@id": "https://www.coupondaily.in/#website" },
      author: { "@id": "https://www.coupondaily.in/#person" },
      inLanguage: "en-IN",
      datePublished: "2026-01-15",
      dateModified: data.couponCodes.primary.lastVerified,
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.coupondaily.in/pw-ssc-coupon-code#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.coupondaily.in" },
        { "@type": "ListItem", position: 2, name: "PW Coupon Code", item: "https://www.coupondaily.in/pw-coupon-code" },
        { "@type": "ListItem", position: 3, name: "PW SSC Coupon Code", item: "https://www.coupondaily.in/pw-ssc-coupon-code" },
      ],
    },
    {
      "@type": "Course",
      "@id": "https://www.coupondaily.in/pw-ssc-coupon-code#course-offer",
      name: "SSC Wallah Online Batches 2026–2027",
      description: `Physics Wallah SSC Wallah preparation batches for SSC CGL, CHSL, CPO, MTS, and Railway with verified discount code ${data.codes.universal} providing ₹150–₹300 off.`,
      provider: {
        "@type": "Organization",
        name: "Physics Wallah SSC Wallah",
        sameAs: "https://pw.live",
      },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "INR",
        category: "Educational Discount",
        name: `PW SSC Coupon Code ${data.codes.universal}`,
        description: `Verified ambassador discount code giving ₹150–₹300 off on all SSC Wallah batches on pw.live`,
        url: "https://www.coupondaily.in/pw-ssc-coupon-code",
        offeredBy: { "@type": "Person", "@id": "https://www.coupondaily.in/#person" },
      },
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.coupondaily.in/pw-ssc-coupon-code#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is the current PW SSC coupon code?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `The verified PW SSC coupon code is active: ${data.codes.universal} (verified ambassador code by Priyanshu from IIT Patna, last checked ${data.couponCodes.primary.lastVerified.slice(0, 10)}). It gives ₹150–₹300 off on SSC Wallah batches — CGL, CHSL, CPO, MTS, GD and all other SSC programs on pw.live.`,
          },
        },
        {
          "@type": "Question",
          name: "Can I use the same PW coupon code for both SSC CGL and CHSL?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. The verified code works on SSC CGL, CHSL, CPO, MTS, GD, JE, and all other SSC exam batches on pw.live. There is no exam-specific restriction. The discount is ₹150–₹300 depending on the batch price — SSC batches are typically priced ₹1,999–₹3,999.",
          },
        },
        {
          "@type": "Question",
          name: "What is the PW coupon code for SSC CGL?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `Use ${data.codes.universal} (verified ambassador code by Priyanshu from IIT Patna) for PW SSC CGL batches on pw.live. It gives ₹150–₹300 off at checkout. The same code works for SSC CHSL, SSC CPO, and all other SSC Wallah batches.`,
          },
        },
        {
          "@type": "Question",
          name: "What is the PW coupon code for SSC JE batch?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `The ambassador code ${data.codes.universal} works on PW SSC JE (Junior Engineer) batches on pw.live. SSC JE batches cover Civil, Electrical, and Mechanical engineering. Apply the code at checkout for ₹150–₹300 off.`,
          },
        },
        {
          "@type": "Question",
          name: "Is there a PW coupon code for RRB JE or AE JE batch?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `Yes. The ambassador code ${data.codes.universal} works on PW Railway Wallah batches including RRB JE (Railway Recruitment Board Junior Engineer) and AE JE (Assistant Engineer) batches on pw.live. Apply the code at checkout to save on Railway exam preparation.`,
          },
        },
        {
          "@type": "Question",
          name: "Is there a PW coupon code for Railway exam batches?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `Yes. The ambassador code ${data.codes.universal} is valid for all PW Railway Wallah batches on pw.live, including RRB NTPC, RRB Group D, RRB JE, and RRB ALP. Apply at checkout for ₹150–₹300 off.`,
          },
        },
      ],
    },
  ],
  };
}

const SSC_EDITORIAL_INSIGHTS = [
  {
    icon: "",
    heading: "SSC vs Banking — Why SSC Students Often Get a Better Percentage Discount",
    body: "SSC Wallah batches are priced lower than JEE or UPSC programs (typically ₹1,999–₹3,999), which means the ambassador code gives you ₹200–₹300 off on a lower base — a higher percentage saving than what JEE students get. A student paying ₹2,999 for an SSC CGL batch and saving ₹200 is getting nearly 7% off, which is better percentage-wise than a ₹500 saving on a ₹6,000 JEE batch (~8%). The absolute amount is smaller but the value proposition is solid.",
  },
  {
    icon: "",
    heading: "The Most Frequently Reported SSC Coupon Issue",
    body: "SSC aspirants using older Android phones often report that the coupon field does not appear on the pw.live website in their default browser. This is a browser rendering issue — switch to Chrome or open pw.live in Chrome Private mode. The PW app (updated to the latest version) consistently shows the coupon field on the payment screen without any issues.",
  },
  {
    icon: "",
    heading: "SSC CGL Super Batch vs Individual Exam Batches — Which Is Worth It",
    body: "SSC Wallah offers both individual exam batches (CGL, CHSL, CPO separately) and combined Super Batches covering multiple exams in one enrollment. If you are appearing for both CGL and CHSL within the same cycle, the Super Batch is considerably more cost-effective even before the ambassador code discount. The code works on Super Batches as well — check whether the combined batch price falls in the ₹2,999+ tier for the ₹300 off discount.",
  },
  {
    icon: "",
    heading: "When SSC Students Tend to Enroll — and When Coupons Are Most Useful",
    body: "SSC CGL notifications typically drop in June–July, and CHSL notifications follow in September–October. Most SSC aspirants enroll 3–4 months before the Tier 1 exam. August is one of the most active enrollment months for SSC CGL. The ambassador code works year-round, but enrolment in August tends to happen during a pre-exam preparation window — making it a good time to lock in the discount before prices change.",
  },
];

const SSC_COMPARISON_HEADERS = ["SSC Exam", "Typical Batch Price", "Code Discount", "Combined Super Batch?", "Notes"];
const SSC_COMPARISON_TABLE = [
  ["SSC CGL", "₹2,999–₹3,999", { type: "active", value: "₹300 OFF" }, "Yes – in Super Batch", "Most popular SSC exam on PW"],
  ["SSC CHSL", "₹1,999–₹2,999", { type: "active", value: "₹200 OFF" }, "Yes – in Super Batch", "10+2 level; high enrollment"],
  ["SSC CPO", "₹1,999–₹2,999", { type: "active", value: "₹200 OFF" }, "Limited", "Police service entrance"],
  ["SSC MTS", "₹999–₹1,999", { type: "active", value: "₹150 OFF" }, "Yes – in Super Batch", "Most affordable batch"],
  ["SSC GD Constable", "₹1,999–₹2,499", { type: "active", value: "₹150–₹200 OFF" }, "Some plans", "Physical fitness + written exam"],
  ["SSC Super Batch (CGL + CHSL)", "₹3,999–₹4,999", { type: "active", value: "₹300–₹500 OFF" }, "Is the Super Batch", "Best value for multi-exam prep"],
];

export default async function PWSscCouponCodePage() {
  const data = await getSiteData();
  const jsonLd = buildJsonLd(data);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ExamCouponContent
        codes={[data.codes.universal]}
        examName="SSC"
        h1="PW SSC Coupon Code 2026 – Discount on SSC Wallah CGL, CHSL, CPO & More"
        subtitle="The verified PW SSC coupon code is active for August 2026. Apply the code at checkout on pw.live to save ₹150–₹300 on SSC Wallah batches for CGL, CHSL, CPO, MTS, GD Constable and SSC Super Batch programs."
        heroBadge="SSC Special"
        pwUrl="https://pw.live/study/batches/all/ssc"
        discountText="₹150–₹300 OFF on All SSC Wallah Batches"
        introText={`SSC Wallah by Physics Wallah is the dedicated SSC exam preparation vertical covering CGL, CHSL, CPO, MTS, GD Constable, JE, and all other Staff Selection Commission examinations. The platform offers live classes, recorded sessions, comprehensive mock tests in the actual SSC Tier 1 and Tier 2 format, and previous year paper analysis.

The verified ambassador code works on all SSC Wallah batches. SSC courses are typically priced between ₹1,999 and ₹3,999 — so the ambassador code gives you ₹150 to ₹300 off depending on the exact batch price. The SSC Super Batch (covering multiple exams) falls in the ₹3,999–₹4,999 range, where the code discount is ₹300–₹500.

If you are preparing for multiple SSC exams in the same cycle, the Super Batch offers significantly better value than buying individual exam batches separately — and the ambassador code works on it.`}
        eligibilityNote="This code applies to all paid SSC Wallah batches on pw.live and the PW app. It works on individual exam batches (CGL, CHSL, CPO, etc.) as well as combined Super Batches. If the coupon field does not appear in your browser, switch to Chrome or use the PW mobile app."
        editorialInsights={SSC_EDITORIAL_INSIGHTS}
        comparisonTitle="SSC Wallah Batch Price & Discount Guide — All Exams (August 2026)"
        comparisonHeaders={SSC_COMPARISON_HEADERS}
        comparisonTable={SSC_COMPARISON_TABLE}
        bestTimeNote={`SSC CGL Tier 1 typically runs in September–October, with results out by December. If you are targeting CGL 2026, August is one of the last comfortable enrollment windows for structured preparation. Most SSC aspirants need at least 3–4 months of focused test practice — enrolling in August gives you that window.

The ambassador codes are active year-round, so there is no need to wait for a specific sale if your exam is approaching soon. For aspirants who have more preparation time ahead, the Diwali Sale in October–November 2026 often includes SSC Wallah batches with additional discounts that stack with the ambassador code.

The SSC CGL Super Batch is particularly well-timed to enroll in August because it covers both Tier 1 and Tier 2 content in one enrollment — and new Tier 2 preparation modules are typically activated after Tier 1 results.`}
        batches={[
          { name: "SSC CGL 2026", category: "SSC Combined Graduate Level" },
          { name: "SSC CHSL 2026", category: "SSC Combined Higher Secondary Level" },
          { name: "SSC CPO 2026", category: "SSC Central Police Organisations" },
          { name: "SSC MTS 2026", category: "SSC Multi Tasking Staff" },
          { name: "SSC GD 2026", category: "SSC GD Constable" },
          { name: "SSC Super Batch (CGL + CHSL)", category: "Multi-Exam Combined Program" },
        ]}
        faq={[
          {
            q: "What is the currently verified PW SSC coupon code?",
            a: `The code is verified active: ${data.codes.universal} (verified ambassador code by Priyanshu from IIT Patna, last checked ${data.couponCodes.primary.lastVerified.slice(0, 10)}). It gives ₹150–₹300 off on all SSC Wallah batches — CGL, CHSL, CPO, MTS, GD and combined Super Batches.`,
          },
          {
            q: "Can I use one code for both SSC CGL and CHSL preparation?",
            a: "If you are buying individual batches for each exam, you would apply the code once per purchase. However, if you are enrolled in the SSC Super Batch (which covers both CGL and CHSL), you apply the code once at checkout for the single combined enrollment.",
          },
          {
            q: "How much can I save on the SSC Super Batch?",
            a: "The SSC Super Batch is typically priced ₹3,999–₹4,999. Using the verified ambassador code saves you ₹300–₹500 depending on the exact price. This is the best absolute saving available on SSC Wallah using the ambassador codes.",
          },
          {
            q: "Why is SSC Wallah a separate brand from Physics Wallah?",
            a: "SSC Wallah is Physics Wallah's dedicated government exam preparation brand. All courses are available on pw.live under the SSC section and accept the same PW coupon codes. The SSC Wallah branding is used to signal the specialized focus on government job exams rather than competitive engineering or medical entrance.",
          },
          {
            q: "Is the coupon code the same for SSC GD and SSC CGL?",
            a: `Yes. The verified code (${data.codes.universal}) works on all SSC exam batches without restriction. The same code works for CGL, CHSL, CPO, MTS, GD, and JE — you do not need exam-specific codes.`,
          },
        ]}
        relatedLinks={[
          { href: "/pw-upsc-coupon-code", label: "PW UPSC Coupon Code", desc: "PW OnlyIAS UPSC batch discounts" },
          { href: "/pw-gate-coupon-code", label: "PW GATE Coupon Code", desc: "GATE Wallah batch discounts" },
          { href: "/pw-store-coupon-code", label: "PW Store Coupon Code", desc: "₹200 off on printed SSC books, DPP modules & study kits at store.pw.live" },
          { href: "/pw-coupon-code", label: "PW Coupon Code", desc: "About Priyanshu's verified ambassador codes" },
          { href: "/coupons", label: "All Active PW Coupon Codes", desc: "Browse all currently verified codes" },
          { href: "/blog/pw-store-coupon-code-2026", label: "PW Store Guide 2026", desc: "Complete guide to saving on books, kits & stationery" },
        ]}
      />
    </>
  );
}
