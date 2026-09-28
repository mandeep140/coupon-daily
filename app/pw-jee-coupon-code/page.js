import ExamCouponContent from "../components/ExamCouponContent";
import { getSiteData } from "../../lib/siteData";

export const metadata = {
  title: "PW JEE Coupon Code 2027 – Arjuna JEE, Lakshya JEE & Prayas Dropper | Priyanshu",
  description:
    "Use verified PW JEE coupon codes by Priyanshu – an Official PW Campus Ambassador from IIT Patna. Save ₹150–₹500 on Arjuna JEE 2027, Lakshya JEE 2027, Prayas JEE dropper 2027, and IIT JAM batches on pw.live. Also try SAY100 for JEE batches.",
  authors: [{ name: "Priyanshu Shekhar", url: "https://www.coupondaily.in/about" }],
  alternates: { canonical: "https://www.coupondaily.in/pw-jee-coupon-code" },
  openGraph: {
    type: "article",
    locale: "en_IN",
    url: "https://www.coupondaily.in/pw-jee-coupon-code",
    siteName: "CouponDaily – PW Coupon Code 2026",
    title: "PW JEE Coupon Code 2027 – Arjuna JEE, Lakshya JEE & Prayas Dropper Discount",
    description:
      "Verified PW JEE coupon code for Arjuna JEE 2027, Lakshya JEE 2027, Prayas JEE dropper 2027 and all JEE batches on pw.live. Save ₹150–₹500 at checkout.",
    images: [{ url: "/priyanshu.jpg", width: 800, height: 800, alt: "Priyanshu – PW JEE Coupon Code" }],
  },
};

function buildJsonLd(data) {
  return {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": "https://www.coupondaily.in/pw-jee-coupon-code#article",
      headline: "PW JEE Coupon Code 2027 – Discount on Lakshya JEE, Arjuna JEE & Prayas",
      image: "https://www.coupondaily.in/og-image.png",
      author: { "@id": "https://www.coupondaily.in/#person" },
      publisher: { "@id": "https://www.coupondaily.in/#organization" },
      datePublished: "2026-01-15",
      dateModified: data.couponCodes.primary.lastVerified,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.coupondaily.in/pw-jee-coupon-code",
      },
      inLanguage: "en-IN",
    },
    {
      "@type": "WebPage",
      "@id": "https://www.coupondaily.in/pw-jee-coupon-code#webpage",
      url: "https://www.coupondaily.in/pw-jee-coupon-code",
      name: "PW JEE Coupon Code 2027 – Discount on Lakshya JEE & Arjuna JEE",
      isPartOf: { "@id": "https://www.coupondaily.in/#website" },
      author: { "@id": "https://www.coupondaily.in/#person" },
      inLanguage: "en-IN",
      datePublished: "2026-01-15",
      dateModified: data.couponCodes.primary.lastVerified,
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.coupondaily.in/pw-jee-coupon-code#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.coupondaily.in" },
        { "@type": "ListItem", position: 2, name: "PW Coupon Code", item: "https://www.coupondaily.in/pw-coupon-code" },
        { "@type": "ListItem", position: 3, name: "PW JEE Coupon Code", item: "https://www.coupondaily.in/pw-jee-coupon-code" },
      ],
    },
    {
      "@type": "Course",
      "@id": "https://www.coupondaily.in/pw-jee-coupon-code#course-offer",
      name: "PW JEE Online Preparation Batches 2027",
      description: `Physics Wallah JEE Main & Advanced batches (Arjuna JEE 2027, Lakshya JEE 2027, Prayas JEE 2027) with verified discount codes ${data.codes.universal} and SAY100 for ₹150–₹500 off.`,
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
        name: `PW JEE Coupon Code ${data.codes.universal} & SAY100`,
        description: `Verified ambassador discount code giving ₹150–₹500 off on all PW JEE batches on pw.live`,
        url: "https://www.coupondaily.in/pw-jee-coupon-code",
        offeredBy: { "@type": "Person", "@id": "https://www.coupondaily.in/#person" },
      },
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.coupondaily.in/pw-jee-coupon-code#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is the PW JEE coupon code for 2026?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `The verified PW JEE coupon code is active: ${data.codes.universal} (verified ambassador code by Priyanshu from IIT Patna). It gives ₹150–₹500 off on Lakshya JEE, Arjuna JEE and all other JEE batches on pw.live. Last verified ${data.couponCodes.primary.lastVerified.slice(0, 10)}.`,
          },
        },
        {
          "@type": "Question",
          name: "Should I choose Lakshya JEE or Arjuna JEE?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Lakshya JEE is for Class 12 students targeting JEE in the current cycle with an intensive one-year approach. Arjuna JEE is for Class 11 students who want a two-year structured preparation. Both batches are priced above ₹4,999, so using the verified code gives you ₹500 off at checkout.",
          },
        },
        {
          "@type": "Question",
          name: "Does the PW JEE coupon code work on dropper batches?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. The code works on Prayas JEE (dropper batch) as well as Lakshya JEE and Arjuna JEE. The dropper batch is typically priced in the ₹4,999+ range, qualifying for the maximum ₹500 ambassador code discount.",
          },
        },
        {
          "@type": "Question",
          name: "What is the PW coupon code for Arjuna JEE 2027?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `The verified PW coupon code for Arjuna JEE 2027 is ${data.codes.universal} (verified ambassador code by Priyanshu from IIT Patna, last checked ${data.couponCodes.primary.lastVerified.slice(0, 10)}). Arjuna JEE 2027 is the two-year program for Class 11 students. Apply the code at checkout on pw.live to save ₹500 off (batch is priced above ₹4,999). Also try SAY100 as an additional code for JEE batches.`,
          },
        },
        {
          "@type": "Question",
          name: "What is the PW coupon code for Lakshya JEE 2027?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `The current verified PW coupon code for Lakshya JEE 2027 is ${data.codes.universal}. Lakshya JEE 2027 is the one-year intensive program for Class 12 students targeting JEE in this academic cycle. The batch is priced above ₹4,999, so applying the code gives you ₹500 off at checkout.`,
          },
        },
        {
          "@type": "Question",
          name: "What is the PW coupon code for Prayas JEE dropper batch 2027?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `The code ${data.codes.universal} works on Prayas JEE 2027 (the dropper batch for students repeating JEE). The Prayas batch is priced above ₹4,999 for most plan variants, qualifying for the maximum ₹500 discount. Also try SAY100 for the Prayas JEE dropper batch.`,
          },
        },
        {
          "@type": "Question",
          name: "Is there a PW coupon code 1000 off for JEE?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `The ambassador code ${data.codes.universal} gives ₹500 off on JEE batches priced above ₹4,999. For savings of ₹1000 or more on JEE, you need to combine the ambassador code with an active PW sale event (such as Diwali Sale). The combined saving can be ₹800–₹1500 during major sale windows.`,
          },
        },
      ],
    },
  ],
  };
}

const JEE_EDITORIAL_INSIGHTS = [
  {
    icon: "",
    heading: "Common JEE Checkout Mistake We See Often",
    body: "Many JEE students paste the code, see a discount, then switch from a Base plan to an Infinity plan after applying — and the code doesn't automatically re-apply. Always select your final plan first, then apply the coupon code. Changing the plan after applying resets the discount field.",
  },
  {
    icon: "",
    heading: "When JEE Batch Discounts Are Highest",
    body: "New JEE batch launches at the start of each academic cycle (July–August) typically carry introductory pricing that stacks well with ambassador codes. The Guru Purnima Sale in July 2026 gave an additional ₹300–₹500 off on JEE batches. The Independence Day Sale window (around August 15) is next — enrolling then with the ambassador code will give you the lowest possible price.",
  },
  {
    icon: "",
    heading: "Lakshya vs Arjuna — What Actually Decides It",
    body: "The batch name is misleading for some students. Arjuna is a two-year program starting from Class 11 content. If you're in Class 12 but your fundamentals are weak, you might benefit more from Arjuna's structure than Lakshya's pace. Ask Priyanshu directly on WhatsApp before paying — he's helped thousands make this call.",
  },
  {
    icon: "",
    heading: "Why Ambassador Codes Are More Reliable Than Random Promo Codes",
    body: "Codes shared in random WhatsApp groups are usually single-use or tied to a campaign that ends without notice. Campus ambassador codes are also usage-capped — they get replaced once the redemption limit is hit — but because they come directly from PW's official ambassador program, the replacement code is published here the same day instead of leaving visitors with a dead code. This is why we recommend checking this page over random codes shared elsewhere.",
  },
  {
    icon: "",
    heading: "JEE Batch Plans — Which One Maximizes Your Code Discount",
    body: "The Infinity and Infinity Pro plans for Lakshya JEE are priced above ₹4,999, so the code gives you the maximum ₹500 off. The Base plan is cheaper but falls in a lower tier. Most serious JEE aspirants go for Infinity or Infinity Pro for the additional test series access — and those also happen to be the plans where the ambassador code gives the biggest absolute saving.",
  },
];

const JEE_COMPARISON_HEADERS = ["Batch Name", "Target Exam", "Typical Price", "Code Discount", "Best For"];
const JEE_COMPARISON_TABLE = [
  ["Arjuna JEE 2027", "JEE Main + Advanced", "₹5,500–₹7,000", { type: "active", value: "₹500 OFF" }, "Class 11 students"],
  ["Lakshya JEE 2027", "JEE Main + Advanced", "₹5,500–₹7,000", { type: "active", value: "₹500 OFF" }, "Class 12 students"],
  ["Prayas JEE 2027 (Dropper)", "JEE Main + Advanced", "₹4,999–₹6,500", { type: "active", value: "₹500 OFF" }, "Repeating JEE"],
  ["IIT JAM Saakaar 4.0", "IIT JAM 2027", "₹3,000–₹5,000", { type: "active", value: "₹300–₹500 OFF" }, "Science graduates"],
  ["JEE Base Plan", "JEE Main only", "₹1,999–₹2,999", { type: "active", value: "₹200–₹300 OFF" }, "Budget-conscious"],
];

export const dynamic = "force-dynamic";

export default async function PWJeeCouponCodePage() {
  const data = await getSiteData();
  const jeeCode = data.codes.jee || "SAY100";
  const jsonLd = buildJsonLd(data);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ExamCouponContent
        codes={[data.codes.universal, jeeCode]}
        examName="JEE"
        h1="PW JEE Coupon Code 2027 – Arjuna JEE, Lakshya JEE & Prayas Dropper Discount"
        subtitle={`Two verified PW JEE coupon codes are active right now — use ${data.codes.universal} (universal ambassador code) or ${jeeCode} (JEE-specific code) at checkout on pw.live to save ₹150–₹500 on Arjuna JEE 2027, Lakshya JEE 2027, Prayas JEE dropper 2027, and every other Physics Wallah JEE program.`}
        heroBadge="JEE Special"
        pwUrl="https://pw.live/study/batches/all/jee-main-advanced"
        discountText="₹150–₹500 OFF on All PW JEE Batches"
        introText={`Physics Wallah's JEE preparation batches sit among India's most popular engineering exam programs for a straightforward reason: the content quality rivals top institutes at a fraction of the price. Lakshya JEE 2027 covers a full Class 12 year with live lectures, periodic tests, PYQ deep-dives, and doubt-clearing sessions. Arjuna JEE 2027 does the same over two years for Class 11 students building from fundamentals.

Two verified codes are active for JEE batches right now:
• ${data.codes.universal} — the universal ambassador code by Priyanshu (IIT Patna). Works on all PW batches across every category.
• ${jeeCode} — a category-specific code valid for JEE, NEET, and Foundation batches.

Try both at checkout — apply whichever gives the higher discount for your specific batch and plan. Most Infinity and Infinity Pro plans for JEE are priced above ₹4,999, qualifying for the maximum ₹500 ambassador code discount.

Priyanshu Shekhar is a student at IIT Patna and personally evaluated PW's JEE content during his own preparation. He helps students choose between Lakshya and Arjuna based on their current syllabus position, preparation gaps, and available study time. If you are stuck between plans or batches, a quick WhatsApp message will get you a specific recommendation within a few hours.`}
        eligibilityNote="This code is valid for any student enrolling in a paid JEE batch on pw.live or the PW app. It does not apply to free trial content, PW Khazana free lectures, or extremely low-priced introductory modules priced below ₹100. Full-priced Base, Infinity, and Infinity Pro plans all qualify."
        editorialInsights={JEE_EDITORIAL_INSIGHTS}
        comparisonTitle="PW JEE Batch Comparison — Discount & Eligibility (September 2026)"
        comparisonHeaders={JEE_COMPARISON_HEADERS}
        comparisonTable={JEE_COMPARISON_TABLE}
        bestTimeNote={`The upcoming major festive event is the PW Diwali Sale 2026 (expected October–November 2026), where students can combine festive price drops with ambassador codes. For students starting right now in September 2026, codes ${data.codes.universal} and ${jeeCode} provide guaranteed instant discounts across all 2027 batches.

Between sales, the ambassador codes remain active 24/7 and give you a guaranteed reduction at any time — so if you are ready to enroll today, there is no reason to postpone your studies just to wait for a sale.

From a preparation strategy perspective: JEE aspirants who start Arjuna in Class 11 or Lakshya in Class 12 right now are at a significant advantage over those who wait until the new calendar year. Saving a few hundred rupees by waiting is rarely worth losing weeks of structured preparation.`}
        batches={[
          { name: "Lakshya JEE 2026", category: "Class 12 | JEE Main + Advanced" },
          { name: "Arjuna JEE 2026", category: "Class 11 | JEE Main + Advanced" },
          { name: "Lakshya JEE 2027", category: "Class 12 | JEE Main + Advanced" },
          { name: "Arjuna JEE 2027", category: "Class 11 | JEE Main + Advanced" },
          { name: "Prayas JEE 2027 (Dropper)", category: "Repeater | JEE Main + Advanced" },
          { name: "IIT JAM Saakaar 4.0", category: "Science Graduates | IIT JAM 2027" },
        ]}
        faq={[
          {
            q: "What are the active PW JEE coupon codes right now?",
            a: `Two codes are currently verified for JEE batches: (1) ${data.codes.universal} — the universal ambassador code by Priyanshu from IIT Patna, works on all PW batches (last checked ${data.couponCodes.primary.lastVerified.slice(0, 10)}). (2) ${jeeCode} — a JEE-specific code also valid for NEET and Foundation batches. Try both at checkout on pw.live and use whichever gives the higher discount.`,
          },
          {
            q: "Should I choose Lakshya JEE or Arjuna JEE?",
            a: `If you are in Class 12 and targeting JEE this academic year, Lakshya JEE 2027 is the right choice — it is designed for intensive one-year preparation. If you are in Class 11 and want a structured two-year program, Arjuna JEE 2027 covers both Class 11 and 12 content. Both batches are priced above ₹4,999, so both codes (${data.codes.universal} and ${jeeCode}) give you ₹500 off.`,
          },
          {
            q: "Do these JEE coupon codes work on the dropper batch?",
            a: `Yes. Both ${data.codes.universal} and ${jeeCode} work on Prayas JEE 2027 (the dropper batch), Lakshya JEE 2027, Arjuna JEE 2027, and all other JEE programs on pw.live. The dropper batch is typically priced above ₹4,999, qualifying for the maximum ₹500 discount.`,
          },
          {
            q: "How much can I save on Lakshya JEE using the coupon code?",
            a: `Lakshya JEE 2027 is priced above ₹4,999 for most plan variants. Using either the ambassador code or ${jeeCode} saves you ₹500 at checkout. Try both and apply whichever gives the larger saving for your chosen plan.`,
          },
          {
            q: "Can I use the PW JEE coupon code on the mobile app?",
            a: "Yes. Both codes work on pw.live and the Physics Wallah app (Android and iOS). The checkout flow is identical — locate the 'Apply Coupon' field on the payment screen, paste the code, and click Apply.",
          },
          {
            q: "What is the PW JEE coupon code for IIT JAM?",
            a: `Both ${data.codes.universal} and ${jeeCode} work on the IIT JAM batch on pw.live. Depending on the plan you choose, the discount is ₹250–₹500.`,
          },
        ]}
        relatedLinks={[
          { href: "/blog/pw-prayas-batch-coupon-code-2027-dropper", label: "PW Prayas 2027 Dropper Batch Guide", desc: "How to save on Prayas JEE dropper batches" },
          { href: "/blog/pw-diwali-sale-2026-coupon-code-offers", label: "PW Diwali Sale 2026 Guide", desc: "Upcoming festive discounts & code stacking" },
          { href: "/pw-neet-coupon-code", label: "PW NEET Coupon Code", desc: "Discount on Arjuna & Lakshya NEET batches" },
          { href: "/pw-gate-coupon-code", label: "PW GATE Coupon Code", desc: "Discount on GATE Wallah batches" },
          { href: "/pw-store-coupon-code", label: "PW Store Coupon Code", desc: "₹200 off on printed JEE books, DPP modules & study kits at store.pw.live" },
          { href: "/pw-coupon-code", label: "PW Coupon Code", desc: "About Priyanshu's official ambassador code" },
          { href: "/coupons", label: "All Active PW Coupon Codes", desc: "Browse all currently verified codes" },
          { href: "/blog/pw-store-coupon-code-2026", label: "PW Store Guide 2026", desc: "Complete guide to saving on books, kits & stationery" },
        ]}
      />
    </>
  );
}
