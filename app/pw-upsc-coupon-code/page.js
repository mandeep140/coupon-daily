import ExamCouponContent from "../components/ExamCouponContent";
import { getSiteData } from "../../lib/siteData";

export const metadata = {
  title: "PW UPSC Coupon Code 2026–2027 – PW OnlyIAS, BPSC, MPPSC & UPPSC Discount | Priyanshu",
  description:
    "Verified PW UPSC coupon code active for 2026–2027. Save ₹150–₹500 on PW OnlyIAS batches (Sankalp, Prahar, Pinnacle) for UPSC Prelims & Mains, BPSC, MPPSC, UPPSC. Verified by Priyanshu, IIT Patna.",
  authors: [{ name: "Priyanshu Shekhar", url: "https://www.coupondaily.in/about" }],
  alternates: { canonical: "https://www.coupondaily.in/pw-upsc-coupon-code" },
  openGraph: {
    type: "article", locale: "en_IN", url: "https://www.coupondaily.in/pw-upsc-coupon-code",
    title: "PW UPSC Coupon Code 2026–2027 – Discount on PW OnlyIAS Sankalp, Prahar & Pinnacle",
    description: "Verified PW UPSC coupon code — save ₹150–₹500 on PW OnlyIAS UPSC batches for Prelims, Mains and Optional subjects.",
    images: [{ url: "/priyanshu.jpg", width: 800, height: 800, alt: "Priyanshu – PW UPSC Coupon Code" }],
  },
};

function buildJsonLd(data) {
  return {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": "https://www.coupondaily.in/pw-upsc-coupon-code#article",
      headline: "PW UPSC Coupon Code 2026–2027 – Verified Discount on PW OnlyIAS Batches",
      image: "https://www.coupondaily.in/og-image.png",
      author: { "@id": "https://www.coupondaily.in/#person" },
      publisher: { "@id": "https://www.coupondaily.in/#organization" },
      datePublished: "2026-01-15",
      dateModified: data.couponCodes.primary.lastVerified,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.coupondaily.in/pw-upsc-coupon-code",
      },
      inLanguage: "en-IN",
    },
    {
      "@type": "WebPage",
      "@id": "https://www.coupondaily.in/pw-upsc-coupon-code#webpage",
      url: "https://www.coupondaily.in/pw-upsc-coupon-code",
      name: "PW UPSC Coupon Code 2026–2027 – Discount on PW OnlyIAS Batches",
      isPartOf: { "@id": "https://www.coupondaily.in/#website" },
      author: { "@id": "https://www.coupondaily.in/#person" },
      inLanguage: "en-IN",
      datePublished: "2026-01-15",
      dateModified: data.couponCodes.primary.lastVerified,
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.coupondaily.in/pw-upsc-coupon-code#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.coupondaily.in" },
        { "@type": "ListItem", position: 2, name: "PW Coupon Code", item: "https://www.coupondaily.in/pw-coupon-code" },
        { "@type": "ListItem", position: 3, name: "PW UPSC Coupon Code", item: "https://www.coupondaily.in/pw-upsc-coupon-code" },
      ],
    },
    {
      "@type": "Course",
      "@id": "https://www.coupondaily.in/pw-upsc-coupon-code#course-offer",
      name: "PW OnlyIAS UPSC Online Batches 2026–2027",
      description: `Physics Wallah OnlyIAS UPSC Prelims & Mains batches (Sankalp, Prahar, Pinnacle) with verified discount code ${data.codes.universal} providing ₹150–₹500 off.`,
      provider: {
        "@type": "Organization",
        name: "Physics Wallah OnlyIAS",
        sameAs: "https://pw.live",
      },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "INR",
        category: "Educational Discount",
        name: `PW UPSC Coupon Code ${data.codes.universal}`,
        description: `Verified ambassador discount code giving ₹150–₹500 off on all PW OnlyIAS batches on pw.live`,
        url: "https://www.coupondaily.in/pw-upsc-coupon-code",
        offeredBy: { "@type": "Person", "@id": "https://www.coupondaily.in/#person" },
      },
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.coupondaily.in/pw-upsc-coupon-code#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is the current PW OnlyIAS coupon code?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `The PW OnlyIAS UPSC coupon code is verified active: ${data.codes.universal} (verified ambassador code by Priyanshu from IIT Patna, last checked ${data.couponCodes.primary.lastVerified.slice(0, 10)}). It gives ₹150–₹500 off on Sankalp, Prahar, Pinnacle and all other PW OnlyIAS UPSC batches on pw.live.`,
          },
        },
        {
          "@type": "Question",
          name: "How much did UPSC students save during the Guru Purnima Sale?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "During the Guru Purnima Sale (July 21–August 3, 2026), PW OnlyIAS UPSC batches had an additional ₹500 off stacked on top of the ambassador code discount. The next sale window expected is around Independence Day (August 15, 2026).",
          },
        },
        {
          "@type": "Question",
          name: "Is there a PW coupon code for BPSC batch?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `Yes. The ambassador code ${data.codes.universal} works on PW BPSC (Bihar Public Service Commission) preparation batches on pw.live. Apply the code at checkout to save ₹150–₹500 depending on the batch price.`,
          },
        },
        {
          "@type": "Question",
          name: "Is there a PW coupon code for MPPSC or UPPSC batches?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `Yes. The ambassador code ${data.codes.universal} is valid on PW MPPSC (Madhya Pradesh PSC) and UPPSC (Uttar Pradesh PSC) preparation batches on pw.live. All state PSC batches accept the same universal ambassador code.`,
          },
        },
        {
          "@type": "Question",
          name: "What is the PW OnlyIAS coupon code for UPSC 2026 batch?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `The current PW OnlyIAS coupon code is ${data.codes.universal}, verified by Priyanshu from IIT Patna. It works on Sankalp, Prahar, Pinnacle, and all PW OnlyIAS UPSC batches on pw.live. Apply it at checkout for ₹150–₹500 off.`,
          },
        },
      ],
    },
  ],
  };
}

const UPSC_EDITORIAL_INSIGHTS = [
  {
    icon: "",
    heading: "PW OnlyIAS vs Self-Study — When the Coupon Actually Matters",
    body: "UPSC is one of the few exams where many aspirants genuinely succeed through self-study. The PW OnlyIAS coupon discount matters most for students who want structured GS coverage and answer writing practice. If you are using OnlyIAS only for optional subject coaching (which is often more cost-effective than GS batches), the ₹500 ambassador code discount on an optional subject batch is a meaningful percentage saving.",
  },
  {
    icon: "",
    heading: "Why UPSC Coupon Codes Sometimes Show Zero Discount",
    body: "PW OnlyIAS batches occasionally have pricing that is already discounted through a sale, and the system may show the ambassador code as 'not applicable' if a conflicting offer is already active. This is temporary. When a sale ends, the ambassador code reverts to being the active discount. If you see zero discount, try applying the code a day after any announced sale ends, or message Priyanshu to check the current status.",
  },
  {
    icon: "",
    heading: "Sankalp vs Prahar vs Pinnacle — The Real Difference",
    body: "Sankalp 3.0 is the comprehensive program covering GS Prelims, GS Mains, CSAT, and essay writing — it is the starting point for most new UPSC aspirants. Prahar 4.0 is specifically for aspirants who have cleared Prelims at least once and want to focus intensively on Mains answer writing and interview preparation. Pinnacle 3.0 is for optional subject coaching. Choosing Prahar without having appeared for Prelims is a common mistake that wastes preparation time.",
  },
  {
    icon: "",
    heading: "Guru Purnima Sale July 2026 — What UPSC Students Saved",
    body: "The Guru Purnima Sale that ran July 21 to August 3, 2026 included ₹500 off on PW OnlyIAS UPSC batches on top of the regular ambassador code. Total savings on a Sankalp 3.0 batch reached ₹1,000 for students who stacked both. This pattern is expected to repeat around Independence Day (August 15) and Diwali. If you are enrolling after August 3 but before August 15, it may be worth waiting to see if a sale is announced.",
  },
  {
    icon: "",
    heading: "UPSC Optional Subjects — Which Ones Get the Best Batch Deals",
    body: "History, Geography, and PSIR (Political Science and IR) have the most developed batch options on PW OnlyIAS. Sociology, Anthropology, and Public Administration are growing. Science optionals (Physics, Chemistry, Maths) have limited but improving coverage. The ambassador codes work on all optional subject batches regardless of subject, and the discount is proportional to the batch price — optional subject batches priced below ₹3,999 get ₹200–₹300 off.",
  },
];

const UPSC_COMPARISON_HEADERS = ["Batch Name", "Who It's For", "Coverage", "Typical Price", "Code Discount"];
const UPSC_COMPARISON_TABLE = [
  ["Sankalp 3.0 (UPSC 2028)", "Fresh UPSC aspirants", "GS Prelims + Mains + CSAT + Essay", "₹7,000–₹10,000", { type: "active", value: "₹500 OFF" }],
  ["Prahar 4.0 (UPSC 2027)", "Post-Prelims aspirants", "Mains focus, Answer Writing, Interview", "₹5,000–₹8,000", { type: "active", value: "₹500 OFF" }],
  ["Pinnacle 3.0 – History", "Optional subject — History", "History Optional complete", "₹3,999–₹5,999", { type: "active", value: "₹300–₹500 OFF" }],
  ["Pinnacle 3.0 – Geography", "Optional subject — Geography", "Geography Optional complete", "₹3,999–₹5,999", { type: "active", value: "₹300–₹500 OFF" }],
  ["UPSC Prarambh 2029", "Beginners, 3+ years ahead", "Foundation GS coverage", "₹4,999–₹6,999", { type: "active", value: "₹500 OFF" }],
];

export default async function PWUpscCouponCodePage() {
  const data = await getSiteData();
  const jsonLd = buildJsonLd(data);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ExamCouponContent
        codes={[data.codes.universal]}
        examName="UPSC"
        h1="PW UPSC Coupon Code 2026 – Discount on PW OnlyIAS Sankalp, Prahar & Pinnacle Batches"
        subtitle="The verified PW UPSC coupon code is active right now. Use the code at checkout to save ₹150–₹500 on PW OnlyIAS UPSC batches — Sankalp 3.0 (comprehensive), Prahar 4.0 (Mains-focused), Pinnacle 3.0 (optional subjects), and UPSC Prarambh for beginners."
        heroBadge="UPSC Special"
        pwUrl="https://pw.live/study/batches/all/upsc"
        discountText="₹200–₹500 OFF on All PW OnlyIAS Batches"
        introText={`PW OnlyIAS is Physics Wallah's dedicated civil services preparation brand, built specifically for UPSC CSE aspirants rather than repurposed from JEE or NEET content. The platform offers structured coverage of General Studies (Prelims and Mains), CSAT, Essay writing, and individual optional subjects.

The verified ambassador code is active on all PW OnlyIAS batches. Most UPSC preparation programs are priced above ₹4,999 — which means applying the code at checkout saves you ₹500 immediately. Optional subject batches priced below ₹4,999 get ₹200–₹300 off.

The Guru Purnima Sale that ended August 3, 2026 gave UPSC aspirants an additional ₹500 off on top of the ambassador code. A similar window is expected around Independence Day (August 15). This editorial note is updated as new information becomes available.`}
        eligibilityNote="This code applies to all paid PW OnlyIAS batches on pw.live. It works on Sankalp, Prahar, Pinnacle, Prarambh, and all optional subject batches. During certain sale campaigns, the system may show the code as inactive if a conflicting offer is already applied — this is a temporary platform behavior that resolves when the sale ends."
        editorialInsights={UPSC_EDITORIAL_INSIGHTS}
        comparisonTitle="PW OnlyIAS Batch Comparison — Who Should Join Which Program"
        comparisonHeaders={UPSC_COMPARISON_HEADERS}
        comparisonTable={UPSC_COMPARISON_TABLE}
        bestTimeNote={`UPSC preparation does not have the same enrollment urgency as JEE or NEET — aspirants often spend 2–3 years in preparation. This actually makes the timing of enrollment (and therefore the timing of your coupon code savings) more flexible.

The Guru Purnima Sale (July 2026) gave the highest combined discounts on OnlyIAS batches this year. The Independence Day Sale window (around August 15) is the next expected event. For new aspirants starting their UPSC journey in August 2026, enrolling in Sankalp 3.0 before UPSC notification for 2027 drops is typically the recommended approach — the notification usually drops around September.

For Mains-focused aspirants (Prahar batch): enrollment timing should align with the UPSC Mains schedule. If Mains 2026 just concluded, August–September is when Prahar for the 2027 cycle would make most sense to join.`}
        batches={[
          { name: "PW OnlyIAS Sankalp 3.0 UPSC 2028", category: "Complete Program | Prelims + Mains" },
          { name: "PW OnlyIAS Prahar 4.0 UPSC 2027", category: "Mains + Essay + Interview Focus" },
          { name: "PW OnlyIAS Pinnacle 3.0 – History", category: "History Optional | UPSC Mains" },
          { name: "PW OnlyIAS Pinnacle 3.0 – Geography", category: "Geography Optional | UPSC Mains" },
          { name: "PW OnlyIAS Pinnacle 3.0 – PSIR", category: "Political Science & IR Optional" },
          { name: "UPSC Prarambh 2029", category: "Beginners | 3-Year UPSC Foundation" },
        ]}
        faq={[
          {
            q: "What is the currently verified PW UPSC coupon code?",
            a: `The code is verified active: ${data.codes.universal} (verified ambassador code by Priyanshu from IIT Patna, last checked ${data.couponCodes.primary.lastVerified.slice(0, 10)}). It gives ₹200–₹500 off on PW OnlyIAS Sankalp, Prahar, Pinnacle, and all other UPSC batches on pw.live.`,
          },
          {
            q: "Should I join Sankalp or Prahar for UPSC?",
            a: "If you have never appeared for UPSC Prelims, start with Sankalp 3.0 — it covers the full GS foundation (Prelims + Mains + CSAT + Essay). If you have cleared Prelims at least once and want to focus on Mains answer writing and the interview stage, Prahar 4.0 is designed specifically for that. Using the wrong batch is the most common avoidable mistake among UPSC aspirants.",
          },
          {
            q: "How much discount did UPSC students get during the Guru Purnima Sale?",
            a: "During the Guru Purnima Sale (July 21–August 3, 2026), PW OnlyIAS UPSC batches had an additional ₹500 off, stackable on top of the ambassador code. Total savings reached ₹1,000 on Sankalp 3.0. The next expected sale window is around Independence Day (August 15, 2026).",
          },
          {
            q: "Does the UPSC coupon code work on optional subject batches?",
            a: "Yes. The verified code works on all Pinnacle optional subject batches — History, Geography, PSIR, Sociology, Anthropology, and others. The discount depends on the batch price: ₹300 off for batches priced ₹2,999–₹4,999, and ₹500 off for batches priced above ₹4,999.",
          },
          {
            q: "Why did my PW UPSC code show zero discount?",
            a: "During active sale campaigns on PW OnlyIAS batches, the system sometimes applies the sale price first and blocks additional coupon codes temporarily. This resolves when the sale ends. You can also message Priyanshu for assistance.",
          },
        ]}
        relatedLinks={[
          { href: "/pw-gate-coupon-code", label: "PW GATE Coupon Code", desc: "GATE Wallah batch discounts" },
          { href: "/pw-ssc-coupon-code", label: "PW SSC Coupon Code", desc: "SSC Wallah CGL, CHSL discounts" },
          { href: "/pw-store-coupon-code", label: "PW Store Coupon Code", desc: "₹200 off on printed UPSC books, DPP modules & study kits at store.pw.live" },
          { href: "/pw-coupon-code", label: "PW Coupon Code", desc: "About Priyanshu's verified ambassador codes" },
          { href: "/coupons", label: "All Active PW Coupon Codes", desc: "Browse all currently verified codes" },
          { href: "/blog/pw-store-coupon-code-2026", label: "PW Store Guide 2026", desc: "Complete guide to saving on books, kits & stationery" },
        ]}
      />
    </>
  );
}
