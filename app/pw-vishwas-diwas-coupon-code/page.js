import Link from "next/link";
import CopyCouponButton from "../components/CopyCouponButton";
import FaqAccordion from "../components/FaqAccordion";
import ReviewCollectionCTA from "../components/ReviewCollectionCTA";
import { getSiteData } from "../../lib/siteData";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "PW Vishwas Diwas 2026-2027: Offers, Batch Launches & Verified Coupon Code | Priyanshu",
  description:
    "Complete guide to Physics Wallah Vishwas Diwas offers, flagship batch launches (Arjuna, Lakshya, Yakeen, Prayas, GATE, UPSC), and verified PW Vishwas Diwas coupon codes for extra savings on pw.live.",
  authors: [{ name: "Priyanshu Shekhar", url: "https://www.coupondaily.in/about" }],
  alternates: { canonical: "https://www.coupondaily.in/pw-vishwas-diwas-coupon-code" },
  openGraph: {
    type: "article",
    locale: "en_IN",
    url: "https://www.coupondaily.in/pw-vishwas-diwas-coupon-code",
    siteName: "CouponDaily - PW Coupon Code 2026-2027",
    title: "PW Vishwas Diwas 2026-2027: Batch Offers & Verified Coupon Code Stacking",
    description:
      "Get verified PW Vishwas Diwas coupon codes and check which flagship JEE, NEET, Foundation, GATE, UPSC, and SSC batches launch during Physics Wallah's annual Vishwas Diwas event.",
    images: [{ url: "/priyanshu.jpg", width: 800, height: 800, alt: "Priyanshu Shekhar - PW Vishwas Diwas Coupon Code" }],
  },
};

function buildJsonLd(data) {
  const code = data.codes.universal;
  const lastVerified = data.couponCodes.primary.lastVerified;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": "https://www.coupondaily.in/pw-vishwas-diwas-coupon-code#article",
        headline: "PW Vishwas Diwas 2026-2027: Offers, Batch Launches & Verified Coupon Code",
        image: "https://www.coupondaily.in/og-image.png",
        author: { "@id": "https://www.coupondaily.in/#person" },
        publisher: { "@id": "https://www.coupondaily.in/#organization" },
        datePublished: "2026-12-01",
        dateModified: lastVerified,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": "https://www.coupondaily.in/pw-vishwas-diwas-coupon-code",
        },
        inLanguage: "en-IN",
      },
      {
        "@type": "WebPage",
        "@id": "https://www.coupondaily.in/pw-vishwas-diwas-coupon-code#webpage",
        url: "https://www.coupondaily.in/pw-vishwas-diwas-coupon-code",
        name: "PW Vishwas Diwas 2026-2027: Offers, Batch Launches & Verified Coupon Code",
        isPartOf: { "@id": "https://www.coupondaily.in/#website" },
        author: { "@id": "https://www.coupondaily.in/#person" },
        inLanguage: "en-IN",
        datePublished: "2026-12-01",
        dateModified: lastVerified,
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.coupondaily.in/pw-vishwas-diwas-coupon-code#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.coupondaily.in" },
          { "@type": "ListItem", position: 2, name: "PW Coupon Code", item: "https://www.coupondaily.in/pw-coupon-code" },
          { "@type": "ListItem", position: 3, name: "PW Vishwas Diwas", item: "https://www.coupondaily.in/pw-vishwas-diwas-coupon-code" },
        ],
      },
      {
        "@type": "HowTo",
        "@id": "https://www.coupondaily.in/pw-vishwas-diwas-coupon-code#howto",
        name: `How to Apply PW Vishwas Diwas Coupon Code ${code}`,
        description: "Step-by-step instructions to stack the verified PW Campus Ambassador coupon code during Vishwas Diwas offers on pw.live.",
        totalTime: "PT2M",
        step: [
          {
            "@type": "HowToStep",
            position: 1,
            name: "Copy Active Coupon Code",
            text: `Copy the active universal code ${code} (or ${data.codes.jee} for JEE/NEET/Foundation batches) from this page.`,
          },
          {
            "@type": "HowToStep",
            position: 2,
            name: "Select Your Vishwas Diwas Batch",
            text: "Open pw.live or the PW app and choose your target batch (Arjuna, Lakshya, Yakeen, Prayas, Udaan, GATE, or UPSC).",
          },
          {
            "@type": "HowToStep",
            position: 3,
            name: "Apply at Checkout",
            text: `Paste ${code} into the Apply Coupon box on the checkout summary screen to deduct up to Rs. 500 on top of the Vishwas Diwas launch price.`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.coupondaily.in/pw-vishwas-diwas-coupon-code#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "What is PW Vishwas Diwas and when does it happen?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "PW Vishwas Diwas is Physics Wallah's annual flagship academic event, typically starting around late February (February 28) and running into mid-March. It marks the launch of primary full-year batches for the upcoming exam cycle with introductory pricing.",
            },
          },
          {
            "@type": "Question",
            name: "What is the working PW Vishwas Diwas coupon code?",
            acceptedAnswer: {
              "@type": "Answer",
              text: `The verified universal ambassador code ${code} works on all eligible paid PW batches, giving Rs. 150 to Rs. 500 off depending on batch value. For JEE, NEET, and Foundation batches, code ${data.codes.jee} is also active, and for Test Series packages use ${data.codes.testSeries || "SCN2027"}.`,
            },
          },
          {
            "@type": "Question",
            name: "Can I stack an ambassador coupon code on Vishwas Diwas sale prices?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. In most cases, Vishwas Diwas introductory pricing is already applied on the batch page, and entering the ambassador coupon code at checkout deducts an additional Rs. 150 to Rs. 500 from your final payable total.",
            },
          },
          {
            "@type": "Question",
            name: "Why is my coupon code not applying during Vishwas Diwas flash hours?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "During peak campaign hours, PW sometimes runs an automatic promo discount that cannot be combined with a manual code on select flash SKUs. Try switching to Chrome/PW app or wait for the flash timer to reset, and verify you are using the active code listed on this page.",
            },
          },
        ],
      },
    ],
  };
}

const VISHWAS_BATCHES = [
  {
    category: "JEE (Class 11, 12 & Dropper)",
    batches: "Arjuna JEE, Lakshya JEE, Prayas JEE",
    typicalDiscount: "Introductory launch pricing + Rs. 300 to Rs. 500 off with code",
  },
  {
    category: "NEET (Class 11, 12 & Dropper)",
    batches: "Arjuna NEET, Lakshya NEET, Yakeen NEET",
    typicalDiscount: "Introductory launch pricing + Rs. 300 to Rs. 500 off with code",
  },
  {
    category: "School Foundation (Class 6 to 10)",
    batches: "Neev (Class 9), Udaan (Class 10), Class 6 to 8",
    typicalDiscount: "Introductory launch pricing + Rs. 150 to Rs. 300 off with code",
  },
  {
    category: "GATE, ESE & UPSC",
    batches: "Parakram, Shreshth, Sankalp, Pinnacle",
    typicalDiscount: "Flat Rs. 500 off on batches above Rs. 4,999",
  },
  {
    category: "PW Store & Test Series",
    batches: "Printed modules, RTS, VP MIP, Online Mocks",
    typicalDiscount: "Rs. 200 off Store (code) / Test Series discount (SCN2027)",
  },
];

export default async function PWVishwasDiwasPage() {
  const data = await getSiteData();
  const code = data.codes.universal;
  const jeeCode = data.codes.jee;
  const storeCode = data.codes.store;
  const testCode = data.codes.testSeries || "SCN2027";
  const jsonLd = buildJsonLd(data);

  const faqItems = [
    {
      q: "What is PW Vishwas Diwas and when does it start?",
      a: "PW Vishwas Diwas is Physics Wallah's flagship annual academic festival, typically held around February 28 through mid-March. During this window, PW unveils full-year flagship batches for JEE, NEET, Foundation, GATE, UPSC, and Govt exams at introductory prices.",
    },
    {
      q: "Which PW coupon code works during Vishwas Diwas?",
      a: `You can apply universal ambassador code ${code} at checkout on pw.live or the PW app for Rs. 150 to Rs. 500 off based on cart value. For JEE, NEET, and Foundation batches, ${jeeCode} is also supported; for PW Store books use ${storeCode}; and for Test Series use ${testCode}.`,
    },
    {
      q: "Does the coupon code stack with Vishwas Diwas launch offers?",
      a: "Yes. Vishwas Diwas introductory pricing is shown directly on the batch listing page, and entering the ambassador coupon code at checkout applies an extra reduction on top of that reduced fee.",
    },
    {
      q: "What if the coupon field rejects the code during a flash offer?",
      a: "PW allows one promotional code per order. If an automatic event coupon is already pre-applied in your cart on a specific flash SKU, remove the auto-applied code first or check whether the batch is excluded during that flash window.",
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div style={{ paddingBottom: 80 }}>
        <div style={{ padding: "12px 0", borderBottom: "1px solid var(--border)" }}>
          <div className="container">
            <nav aria-label="Breadcrumb" style={{ fontSize: 13, color: "var(--text-muted)" }}>
              <Link href="/" style={{ color: "var(--text-muted)", textDecoration: "none" }}>Home</Link>
              <span style={{ margin: "0 6px" }}>/</span>
              <Link href="/pw-coupon-code" style={{ color: "var(--text-muted)", textDecoration: "none" }}>PW Coupon Code</Link>
              <span style={{ margin: "0 6px" }}>/</span>
              <span style={{ color: "var(--text-secondary)" }}>PW Vishwas Diwas</span>
            </nav>
          </div>
        </div>

        <section className="hero-section" aria-label="PW Vishwas Diwas Coupon Code">
          <div className="container">
            <div className="hero-top">
              <div className="hero-badge-strip">
                <span className="hero-badge">PW Vishwas Diwas Guide</span>
                <span className="hero-badge">Official Ambassador Code</span>
                <span className="hero-badge">Works on Launch Batches</span>
              </div>

              <h1 className="hero-h1">
                PW Vishwas Diwas 2026-2027: Batch Offers &amp; Verified Coupon Codes
              </h1>

              <div className="hero-coupon-card" style={{ marginTop: 16 }}>
                <div className="hero-coupon-left">
                  <div className="hero-coupon-code">{code}</div>
                  <div className="hero-coupon-discount">Up to Rs. 500 Extra OFF</div>
                  <div className="hero-coupon-desc">
                    Universal PW Ambassador Code for Vishwas Diwas flagship batches on pw.live &amp; PW App
                  </div>
                </div>
                <CopyCouponButton
                  couponCode={code}
                  id="vishwas-hero-copy-universal"
                  section="vishwas-hero"
                  className="hero-coupon-btn"
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 12, marginTop: 16 }}>
                <div style={{ padding: "14px 16px", border: "1px solid var(--border)", borderRadius: 12, background: "var(--bg-white)" }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: "#15803d", textTransform: "uppercase" }}>JEE / NEET / Foundation</div>
                  <div style={{ fontSize: 20, fontWeight: 800, fontFamily: "monospace", margin: "4px 0" }}>{jeeCode}</div>
                  <CopyCouponButton couponCode={jeeCode} id="vishwas-copy-jee" className="btn-secondary" label="Copy JEE/NEET Code" />
                </div>
                <div style={{ padding: "14px 16px", border: "1px solid var(--border)", borderRadius: 12, background: "var(--bg-white)" }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: "#c2410c", textTransform: "uppercase" }}>Test Series (RTS / MIP)</div>
                  <div style={{ fontSize: 20, fontWeight: 800, fontFamily: "monospace", margin: "4px 0" }}>{testCode}</div>
                  <CopyCouponButton couponCode={testCode} id="vishwas-copy-test" className="btn-secondary" label="Copy Test Series Code" />
                </div>
                <div style={{ padding: "14px 16px", border: "1px solid var(--border)", borderRadius: 12, background: "var(--bg-white)" }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: "#1d4ed8", textTransform: "uppercase" }}>PW Store (Books &amp; Kits)</div>
                  <div style={{ fontSize: 20, fontWeight: 800, fontFamily: "monospace", margin: "4px 0" }}>{storeCode}</div>
                  <CopyCouponButton couponCode={storeCode} id="vishwas-copy-store" className="btn-secondary" label="Copy Store Code" />
                </div>
              </div>

              <p className="hero-subtext" style={{ marginTop: 20 }}>
                Vishwas Diwas is Physics Wallah&apos;s annual flagship academic event where new full-year batches for JEE, NEET, Foundation, GATE, UPSC, and Govt exams open at introductory prices. Applying verified ambassador code <strong>{code}</strong> at checkout adds extra savings on top of the event pricing.
              </p>
            </div>
          </div>
        </section>

        <section className="section-border" style={{ padding: "36px 0" }}>
          <div className="container" style={{ maxWidth: 860 }}>
            <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 12 }}>What Happens During PW Vishwas Diwas?</h2>
            <p style={{ color: "var(--text-secondary)", lineHeight: 1.7, marginBottom: 14 }}>
              Held annually around late February (traditionally February 28) into mid-March, PW Vishwas Diwas is the main launch window for Physics Wallah&apos;s next-session batches. Students preparing for Class 11, Class 12 boards + entrance, or a dropper year get early-bird pricing alongside Infinity and Infinity Pro upgrades (which bundle Khazana recorded lectures, mentorship, and test series).
            </p>
            <p style={{ color: "var(--text-secondary)", lineHeight: 1.7 }}>
              Rather than waiting for random third-party promo codes that expire within hours, using an official PW Campus Ambassador code ensures consistent tiered savings whenever you check out.
            </p>

            <h2 style={{ fontSize: 22, fontWeight: 700, marginTop: 32, marginBottom: 14 }}>Major Batches Covered &amp; Coupon Savings</h2>
            <div style={{ overflowX: "auto", marginBottom: 20 }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }} aria-label="PW Vishwas Diwas batches and savings">
                <thead>
                  <tr style={{ background: "var(--pw-yellow-light)", borderBottom: "2px solid var(--pw-yellow)" }}>
                    <th style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700 }}>Exam Vertical</th>
                    <th style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700 }}>Flagship Vishwas Diwas Batches</th>
                    <th style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700 }}>Expected Benefit</th>
                  </tr>
                </thead>
                <tbody>
                  {VISHWAS_BATCHES.map((row, idx) => (
                    <tr key={idx} style={{ borderBottom: "1px solid var(--border)", background: idx % 2 === 0 ? "var(--bg-white)" : "var(--bg-light)" }}>
                      <td style={{ padding: "10px 14px", fontWeight: 600 }}>{row.category}</td>
                      <td style={{ padding: "10px 14px", color: "var(--text-secondary)" }}>{row.batches}</td>
                      <td style={{ padding: "10px 14px", color: "var(--success)", fontWeight: 600 }}>{row.typicalDiscount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2 style={{ fontSize: 22, fontWeight: 700, marginTop: 32, marginBottom: 14 }}>How to Stack the Coupon Code During Vishwas Diwas</h2>
            <ol style={{ paddingLeft: 20, color: "var(--text-secondary)", lineHeight: 1.8 }}>
              <li>Open pw.live or update the Physics Wallah app to the latest version.</li>
              <li>Select your Vishwas Diwas batch (for example, Arjuna JEE, Lakshya NEET, Yakeen, or Udaan).</li>
              <li>Check whether you want the standard batch or the Infinity / Infinity Pro upgrade.</li>
              <li>On the payment summary screen, paste <strong>{code}</strong> (or <strong>{jeeCode}</strong> for JEE/NEET/Foundation) in the Apply Coupon field.</li>
              <li>Verify that the extra discount is deducted before completing payment.</li>
            </ol>

            <h2 style={{ fontSize: 22, fontWeight: 700, marginTop: 32, marginBottom: 14 }}>Frequently Asked Questions</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {faqItems.map((item, i) => (
                <FaqAccordion key={i} question={item.q} answer={item.a} />
              ))}
            </div>

            <div style={{ marginTop: 32 }}>
              <ReviewCollectionCTA />
            </div>

            <div style={{ marginTop: 32, display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link href="/pw-coupon-code" className="btn-primary">All PW Coupon Codes</Link>
              <Link href="/pw-jee-coupon-code" className="btn-secondary">PW JEE Coupon Code</Link>
              <Link href="/pw-neet-coupon-code" className="btn-secondary">PW NEET Coupon Code</Link>
              <Link href="/pw-test-series-coupon-code" className="btn-secondary">Test Series Code</Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
