import ExamCouponContent from "../components/ExamCouponContent";
import { getSiteData } from "../../lib/siteData";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const data = await getSiteData();
  const caCode = data.codes.ca || "TOP200";
  return {
    title: `PW CA Coupon Code ${caCode} (2026-2027): CA Foundation, Inter & Final Discount`,
    description: `Use verified PW CA coupon code ${caCode} at checkout on pw.live. Save on CA Wallah paid batches across CA Foundation (Sampurna), CA Intermediate (Udesh Regular & Infinity Pro), and CA Final.`,
    authors: [{ name: "Priyanshu Shekhar", url: "https://www.coupondaily.in/about" }],
    alternates: { canonical: "https://www.coupondaily.in/pw-ca-coupon-code" },
    openGraph: {
      type: "article",
      locale: "en_IN",
      url: "https://www.coupondaily.in/pw-ca-coupon-code",
      title: `PW CA Coupon Code ${caCode} (2026-2027): CA Wallah Discounts`,
      description: `Apply ${caCode} on CA Foundation, Intermediate, and Final batches at pw.live and the PW app.`,
      images: [{ url: "/priyanshu.jpg", width: 800, height: 800, alt: "Priyanshu Shekhar - PW CA Coupon Code" }],
    },
  };
}

function buildJsonLd(data, caCode) {
  const lastModified = data.couponCodes?.ca?.lastVerified || data.couponCodes.primary.lastVerified;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": "https://www.coupondaily.in/pw-ca-coupon-code#article",
        headline: `PW CA Coupon Code ${caCode} (2026-2027): Discount on CA Foundation, Inter & Final`,
        image: "https://www.coupondaily.in/og-image.png",
        author: { "@id": "https://www.coupondaily.in/#person" },
        publisher: { "@id": "https://www.coupondaily.in/#organization" },
        datePublished: "2026-12-01",
        dateModified: lastModified,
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
        name: `PW CA Coupon Code ${caCode} (2026-2027): Discount on CA Foundation, Inter & Final`,
        isPartOf: { "@id": "https://www.coupondaily.in/#website" },
        author: { "@id": "https://www.coupondaily.in/#person" },
        inLanguage: "en-IN",
        datePublished: "2026-12-01",
        dateModified: lastModified,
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
            name: "What is the active PW CA coupon code?",
            acceptedAnswer: {
              "@type": "Answer",
              text: `The dedicated PW CA coupon code is ${caCode}. Enter it in the Apply Coupon box at checkout on pw.live or the PW app for paid CA Foundation, CA Intermediate, and CA Final batches.`,
            },
          },
          {
            "@type": "Question",
            name: `Does ${caCode} work on CA Inter Udesh and Infinity Pro batches?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `Yes. ${caCode} is meant for CA Wallah paid batches, including Sampurna Foundation, Udesh Regular Group 1 and Group 2, Infinity Pro Both Groups combos, and CA Final programs.`,
            },
          },
          {
            "@type": "Question",
            name: "Is Chanakya a paid CA Foundation batch?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "No. PW's Chanakya series is offered free for revision and practice on YouTube and the app. Use coupon codes on paid enrollments such as Sampurna, Sampurna Infinity, or Sampurna Fastrack.",
            },
          },
          {
            "@type": "Question",
            name: `What if ${caCode} shows an error on a particular CA batch?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `First check for extra spaces or an auto-applied flash promo already active in your cart. If ${caCode} is capped on a specific promotional SKU, try our universal ambassador code ${data.codes.universal} instead.`,
            },
          },
        ],
      },
    ],
  };
}

function getCaInsights(caCode, universalCode) {
  return [
    {
      icon: "",
      heading: "Dedicated Code for CA Wallah Enrollments",
      body: `Enter ${caCode} when buying a paid CA Foundation, Intermediate, or Final batch directly on pw.live or the mobile app. Keep ${universalCode} handy as a backup if you buy a multi-category combo or a batch whose promo slot requires the universal ambassador code.`,
    },
    {
      icon: "",
      heading: "Choosing Between Group-Wise and Both-Group Combos",
      body: "Students writing both CA Intermediate groups in the same term usually spend less by picking an Infinity Pro combo over two separate single-group carts. Check the final payable line after applying the code on both options before checking out.",
    },
    {
      icon: "",
      heading: "Paid Batches vs Free Chanakya Revision",
      body: "Do not confuse PW's free Chanakya revision playlists with paid structured batches. Chanakya is great for brushing up concepts ahead of exams at zero cost, whereas Sampurna, Udesh, and Exam Oriented batches give full schedules, doubt engines, and test evaluation.",
    },
  ];
}

function getCaComparisonTable(caCode) {
  return [
    ["CA Foundation", "Sampurna / Sampurna 2.0 / Infinity / Fastrack", "Accounting, Laws, Quant, Economics", { type: "active", value: `Code: ${caCode}` }, "Paid structured track"],
    ["CA Intermediate (Single Group)", "Udesh Regular / Exam Oriented G1 or G2", "Single group papers (3 papers)", { type: "active", value: `Code: ${caCode}` }, "Ideal for one-group focus"],
    ["CA Intermediate (Both Groups)", "Udesh Pro / Infinity Pro Combo", "All 6 Intermediate papers", { type: "active", value: `Code: ${caCode}` }, "Combined value + extra tools"],
    ["CA Final", "Regular / Mahapack / Exam Oriented", "FR, AFM, Audit, DT, IDT & SPOM", { type: "active", value: `Code: ${caCode}` }, "Long-term & revision options"],
  ];
}

export default async function PWCaCouponCodePage() {
  const data = await getSiteData();
  const caCode = data.codes.ca || "TOP200";
  const jsonLd = buildJsonLd(data, caCode);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ExamCouponContent
        codes={[caCode, data.codes.universal]}
        examName="CA (Foundation, Inter & Final)"
        h1={`PW CA Coupon Code ${caCode} (2026-2027): Foundation, Intermediate & Final Discount`}
        subtitle={`Apply dedicated PW CA coupon code ${caCode} at checkout on pw.live or the PW app to save on paid CA Wallah batches across Foundation, Intermediate, and Final levels.`}
        heroBadge="CA Wallah Special"
        pwUrl="https://pw.live/study/batches/all/ca"
        discountText={`Use Code ${caCode} on Paid CA Wallah Batches`}
        introText={`CA Wallah serves students moving through all three levels of the Chartered Accountancy pathway: Foundation, Intermediate, and Final. Whether you are enrolling in Sampurna for your first Foundation sitting, Udesh for Intermediate groups, or a focused Final batch, enter code ${caCode} on the order summary page before paying.

Only one promo code is allowed per checkout. If a seasonal sale tag is already pre-applied to your cart, compare the final amount with ${caCode} applied manually so you lock in the lower fee. In case a specific bundle does not accept ${caCode}, you can fall back to our active universal ambassador code ${data.codes.universal}.`}
        eligibilityNote={`Valid on paid CA Foundation (Sampurna / Infinity / Fastrack), CA Intermediate (Udesh / Infinity Pro / Exam Oriented), and CA Final batches on pw.live and the PW app. Free series like Chanakya require no code.`}
        editorialInsights={getCaInsights(caCode, data.codes.universal)}
        comparisonTitle={`PW CA Wallah Batch Overview with Code ${caCode}`}
        comparisonHeaders={["CA Stage", "Paid PW Batch Series", "Papers Covered", "Active Code", "Best Fit"]}
        comparisonTable={getCaComparisonTable(caCode)}
        bestTimeNote="With Foundation and Intermediate exams held three times a year (January, May, and September), enrolling around 5 to 6 months ahead of your sitting leaves comfortable room for concept classes, ICAI study material questions, and mock tests. Final students should plan even earlier around articleship schedules."
        batches={[
          { name: "Sampurna CA Foundation", category: "Foundation Full Syllabus" },
          { name: "Sampurna Fastrack / Infinity", category: "Foundation Revision / Extended" },
          { name: "Udesh Regular CA Inter", category: "Intermediate Group 1 or 2" },
          { name: "Infinity Pro Udesh Combo", category: "Intermediate Both Groups" },
          { name: "CA Final Regular & Mahapack", category: "Final Core & SPOM" },
        ]}
        faq={[
          {
            q: "What is the PW CA coupon code?",
            a: `The dedicated PW CA coupon code is ${caCode}. Enter it at checkout on pw.live or in the PW mobile app on paid CA Wallah batches.`,
          },
          {
            q: `Does ${caCode} work on CA Foundation, Inter, and Final?`,
            a: `Yes, ${caCode} targets paid CA Wallah batches across Foundation (Sampurna), Intermediate (Udesh / Infinity Pro), and Final levels. If a specific promotional SKU rejects it, try universal code ${data.codes.universal}.`,
          },
          {
            q: "Can I use a separate code for printed CA books on PW Store?",
            a: `Yes. Printed modules and question banks ordered separately on store.pw.live use the PW Store code ${data.codes.store}.`,
          },
          {
            q: "Do I need a coupon code for the Chanakya CA Foundation series?",
            a: "No. Chanakya is PW's free revision and practice series, so there is no checkout fee to discount.",
          },
        ]}
        relatedLinks={[
          { href: "/blog/pw-ca-coupon-code-foundation-inter-final", label: "PW CA Coupon Code Guide", desc: "Detailed breakdown of CA Foundation, Inter & Final savings" },
          { href: "/pw-cs-executive-coupon-code", label: "PW CS Executive Coupon Code", desc: "CS Wallah Sarv & Siddhant batch discounts" },
          { href: "/pw-acca-coupon-code", label: "PW ACCA Coupon Code", desc: "Ignite ACCA & Mahapack discounts" },
          { href: "/pw-store-coupon-code", label: "PW Store Coupon Code", desc: "Code for printed CA books & modules at store.pw.live" },
          { href: "/coupons", label: "All Active PW Coupon Codes", desc: "Browse all currently verified codes" },
        ]}
      />
    </>
  );
}
