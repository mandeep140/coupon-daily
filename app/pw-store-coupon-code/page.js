import Link from "next/link";
import CopyCouponButton from "../components/CopyCouponButton";
import FaqAccordion from "../components/FaqAccordion";
import ReviewCollectionCTA from "../components/ReviewCollectionCTA";
import { getSiteData } from "../../lib/siteData";

export const metadata = {
  title: "PW Store Coupon Code 2026–2027 – ₹200–₹500 Off Books, Modules & Study Kits | Priyanshu",
  description:
    "Use the PW Store coupon code to save ₹200–₹500 on books, printed DPP modules, welcome kits, and stationery at store.pw.live. Maximum discount coupon code for PW books. Verified by Priyanshu Shekhar, Official PW Campus Ambassador, IIT Patna.",
  openGraph: {
    title: "PW Store Coupon Code 2026–2027 – ₹200–₹500 Off Books, Modules & Study Kits",
    description:
      "PW Store coupon code for maximum discount on books, printed DPP modules, welcome kits, and stationery at store.pw.live. Verified by Priyanshu Shekhar, IIT Patna.",
    url: "https://www.coupondaily.in/pw-store-coupon-code",
    siteName: "CouponDaily",
    images: [
      {
        url: "https://www.coupondaily.in/og-image.png",
        width: 1200,
        height: 630,
        alt: "PW Store Coupon Code – Save on Physics Wallah Books & Kits",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  alternates: {
    canonical: "https://www.coupondaily.in/pw-store-coupon-code",
  },
};

function buildJsonLd(data) {
  const storeCode = data.codes.store;
  const storeLastVerified = data.couponCodes.store.lastVerified;
  return {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.coupondaily.in/pw-store-coupon-code#webpage",
      url: "https://www.coupondaily.in/pw-store-coupon-code",
      name: "PW Store Coupon Code – Save on Books, Study Kits & Stationery (2026)",
      description: `Use the PW Store coupon code (${storeCode}) to get ₹200 off on books, printed DPP modules, welcome kits, and stationery at store.pw.live.`,
      isPartOf: { "@id": "https://www.coupondaily.in/#website" },
      author: { "@id": "https://www.coupondaily.in/#person" },
      inLanguage: "en-IN",
      datePublished: "2026-08-08",
      dateModified: storeLastVerified,
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.coupondaily.in/pw-store-coupon-code#breadcrumb",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.coupondaily.in",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "PW Store Coupon Code",
          item: "https://www.coupondaily.in/pw-store-coupon-code",
        },
      ],
    },
    {
      "@type": "Product",
      "@id": "https://www.coupondaily.in/pw-store-coupon-code#product",
      name: "Physics Wallah Books, Modules & Study Kits",
      description: `PW Store printed books, DPP modules, revision kits, and stationery with verified discount code ${storeCode} giving ₹200 off at store.pw.live.`,
      brand: {
        "@type": "Brand",
        name: "Physics Wallah",
      },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "INR",
        category: "Discount Offer",
        name: `PW Store Coupon Code ${storeCode}`,
        description: `Verified ambassador discount code giving ₹200 off at store.pw.live`,
        url: "https://www.coupondaily.in/pw-store-coupon-code",
        seller: { "@id": "https://www.coupondaily.in/#organization" },
      },
    },
    {
      "@type": "HowTo",
      "@id": "https://www.coupondaily.in/pw-store-coupon-code#howto",
      name: `How to Apply PW Store Coupon Code ${storeCode} at store.pw.live`,
      description: `Step-by-step guide to applying the coupon code ${storeCode} on the PW Store to save ₹200 on books and study kits.`,
      totalTime: "PT2M",
      step: [
        {
          "@type": "HowToStep",
          position: 1,
          name: "Copy the Coupon Code",
          text: `Copy the code ${storeCode} to your clipboard.`,
        },
        {
          "@type": "HowToStep",
          position: 2,
          name: "Visit store.pw.live",
          text: "Go to store.pw.live and add your desired books, study kits, or stationery to the cart.",
        },
        {
          "@type": "HowToStep",
          position: 3,
          name: "Proceed to Checkout",
          text: "Click on Cart and proceed to checkout to view your order summary.",
        },
        {
          "@type": "HowToStep",
          position: 4,
          name: `Apply Code ${storeCode}`,
          text: `Enter ${storeCode} into the Apply Coupon field and click Apply to claim your ₹200 discount.`,
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.coupondaily.in/pw-store-coupon-code#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is the current PW Store coupon code?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `The current verified PW Store coupon code is ${storeCode} (last checked ${storeLastVerified.slice(0, 10)}). Use it at checkout on store.pw.live to get ₹200 off on eligible orders including books, printed DPP modules, welcome kits, and stationery.`,
          },
        },
        {
          "@type": "Question",
          name: `How do I use coupon code ${storeCode} on the PW Store?`,
          acceptedAnswer: {
            "@type": "Answer",
            text: `Go to store.pw.live and add your items to the cart. Proceed to checkout, find the Apply Coupon field on the order summary screen, enter ${storeCode} (without any spaces), and click Apply. The ₹200 discount will be reflected in your total before payment.`,
          },
        },
        {
          "@type": "Question",
          name: "What is the PW Store and what does it sell?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The PW Store (store.pw.live) is Physics Wallah's official e-commerce platform for physical study materials and merchandise. It sells JEE, NEET, UPSC, SSC, and CBSE books, printed DPP modules, welcome kits, stationery, study accessories, and branded merchandise.",
          },
        },
        {
          "@type": "Question",
          name: `Does ${storeCode} work on all PW Store products?`,
          acceptedAnswer: {
            "@type": "Answer",
            text: `${storeCode} works on books, printed study modules, welcome kits, and stationery at store.pw.live. Check that your cart meets any minimum order value shown at checkout. If the code shows an error on a specific item, it may be excluded from the promotion.`,
          },
        },
        {
          "@type": "Question",
          name: "Can I use the store code along with online batch coupon codes?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The PW Store code is specifically for store.pw.live. For online courses on pw.live, use the ambassador codes available on the home page. Both can be used independently on their respective platforms in the same day.",
          },
        },
        {
          "@type": "Question",
          name: "What are the most popular products on the PW Store in 2026?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Top products include: BASE Welcome Kit 2026 (bag + pens + tracker diary), Combo Batch Kit (bag + Infinity Pro diary + stationery set), PW UDAAN Welcome Kit, printed JEE and NEET DPP collections, UPSC printed notes, CBSE school books, study lamps, and branded water bottles.",
          },
        },
        {
          "@type": "Question",
          name: "What is the PW book coupon code?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `The current PW book coupon code for store.pw.live is ${storeCode}. It gives ₹200 off on printed JEE books, NEET books, UPSC printed notes, CBSE books, and other study materials at the PW Store. Apply it at checkout on store.pw.live.`,
          },
        },
        {
          "@type": "Question",
          name: "Is there a PW Store coupon code for ₹500 off?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `The standard PW Store coupon code ${storeCode} gives ₹200 off on eligible orders. For savings of ₹500 or more at the PW Store, you typically need to wait for a sale event (such as the PW Independence Day Sale or Diwali Sale) where additional discounts are stacked with the coupon code. The combined saving during sale events can reach ₹500+.`,
          },
        },
        {
          "@type": "Question",
          name: "Is there a PW coupon code for study material discount?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `Yes. Use ${storeCode} at store.pw.live to get ₹200 off on printed study materials including DPP modules, formula booklets, revision notes, and chapter-wise practice books. This is the maximum discount coupon code for PW store study material as of August 2026.`,
          },
        },
        {
          "@type": "Question",
          name: "What is the PW module coupon code?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `For PW printed modules and DPP booklets at store.pw.live, use the coupon code ${storeCode} at checkout. It gives ₹200 off on module orders that meet the minimum order value.`,
          },
        },
      ],
    },
  ],
  };
}

function getFaqData(storeCode, storeLastVerified) {
  return [
  {
    q: "What is the current PW Store coupon code?",
    a: `The current verified PW Store coupon code is ${storeCode}. Use it at store.pw.live to get ₹200 off on eligible orders including books, printed DPP modules, welcome kits, and stationery. Last checked ${storeLastVerified.slice(0, 10)}.`,
  },
  {
    q: `How do I use coupon code ${storeCode} on the PW Store?`,
    a: `Go to store.pw.live, add items to your cart, proceed to checkout, enter ${storeCode} in the Apply Coupon field (without extra spaces), and click Apply. The ₹200 discount reflects immediately in your order total.`,
  },
  {
    q: "What is the PW Store and what does it sell?",
    a: "The PW Store (store.pw.live) is Physics Wallah's official e-commerce platform for physical study materials and merchandise — books, printed DPP modules, welcome kits, stationery, study accessories, and branded merchandise.",
  },
  {
    q: `Does ${storeCode} work on all PW Store products?`,
    a: `${storeCode} works on books, printed study modules, welcome kits, and stationery at store.pw.live. Verify your cart meets any minimum order value shown at checkout. If a specific item shows an error, it may be excluded from the promotion.`,
  },
  {
    q: "Can I use the store code along with online batch coupon codes?",
    a: "The PW Store code is specifically for store.pw.live. For online courses on pw.live, use the ambassador codes listed on our home page. Both can be used independently on their respective platforms.",
  },
  {
    q: "What are the most popular products on the PW Store in 2026?",
    a: "Top products: BASE Welcome Kit 2026, Combo Batch Kit, PW UDAAN Welcome Kit, printed JEE and NEET DPP collections, UPSC printed notes, CBSE school books, study lamps, and branded water bottles.",
  },
  ];
}

const STORE_PRODUCTS = [
  {
    category: "Books & Printed Modules",
    items: [
      "JEE Main & Advanced – Physics, Chemistry, Maths (PW Printed)",
      "NEET UG – Biology, Physics, Chemistry (Chapter-wise)",
      "UPSC CSE – GS Foundation Notes & Optional Modules",
      "SSC CGL, Banking & Reasoning Printed Modules",
      "CBSE Class 9–12 – All Subjects (NCERT-Based)",
      "Printed DPP Collections (Daily Practice Papers)",
    ],
    link: "/pw-coupon-code",
    linkLabel: "PW Coupon Code",
  },
  {
    category: "Welcome Kits & Combos",
    items: [
      "BASE Welcome Kit 2026 – Bag + 5 Pens + Tracker Diary",
      "Combo Batch Kit – Bag + Infinity Pro Diary + Sticky Notes + Pens + Highlighters",
      "PW UDAAN Welcome Kit – Bag + Tracker Diary + Motivational Poster + Pens",
      "JEE/NEET Starter Pack – Stationery + First Week Practice Set",
    ],
    link: "/pw-jee-coupon-code",
    linkLabel: "JEE Coupon Code",
  },
  {
    category: "Stationery & Writing Tools",
    items: [
      "Gel Pens (PW-branded, multi-colour packs)",
      "Highlighters (6-colour sets)",
      "Erasable Pens",
      "Spiral Notebooks & Subject Registers",
      "Graph Paper Pads, Flashcard Sets",
      "Sticky Notes (Large & Mini packs)",
    ],
    link: "/pw-neet-coupon-code",
    linkLabel: "NEET Coupon Code",
  },
  {
    category: "Study Gear & Accessories",
    items: [
      "Folding Laptop / Study Table",
      "LED Study Lamp (USB-powered)",
      "Mobile Stand for Online Class Viewing",
      "Desk Organizer & Pen Stand",
      "Anti-Blue Light Glasses",
      "Table Clock (Silent Sweep)",
    ],
    link: "/pw-gate-coupon-code",
    linkLabel: "GATE Coupon Code",
  },
  {
    category: "Branded Merchandise",
    items: [
      "PW Unisex T-Shirts (Black, Navy, White)",
      "PW Pride Cap",
      "PW Backpacks (14L and 20L)",
      "PW Insulated Water Bottle (500ml & 1L)",
    ],
    link: "/pw-upsc-coupon-code",
    linkLabel: "UPSC Coupon Code",
  },
];

export default async function PWStoreCouponCodePage() {
  const data = await getSiteData();
  const jsonLd = buildJsonLd(data);
  const FAQ_DATA = getFaqData(data.codes.store, data.couponCodes.store.lastVerified);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div style={{ paddingBottom: 80 }}>
        {/* Breadcrumb */}
        <div style={{ padding: "10px 0", borderBottom: "1px solid var(--border)" }}>
          <div className="container">
            <nav aria-label="Breadcrumb" style={{ fontSize: 13, color: "var(--text-muted)" }}>
              <Link href="/" style={{ color: "var(--text-muted)", textDecoration: "none" }}>
                Home
              </Link>
              <span style={{ margin: "0 6px" }}>›</span>
              <Link href="/coupons" style={{ color: "var(--text-muted)", textDecoration: "none" }}>
                All Coupons
              </Link>
              <span style={{ margin: "0 6px" }}>›</span>
              <span style={{ color: "var(--text-secondary)" }}>PW Store Coupon Code</span>
            </nav>
          </div>
        </div>

        {/* Hero */}
        <section className="hero-section" aria-label="PW Store Coupon Code 2026">
          <div className="container">
            <div className="hero-top">
              <div className="hero-badge-strip">
                <span className="hero-badge">PW Store</span>
                <span className="hero-badge">store.pw.live</span>
                <span className="hero-badge">Regularly Verified</span>
                <span className="hero-badge">Regularly Verified</span>
              </div>

              <h1 className="hero-h1">
                PW Store Coupon Code {data.codes.store} – Save ₹200 on Books, Study Kits & Stationery (2026)
              </h1>

              {/* Single Coupon Card */}
              <div style={{ marginTop: 28 }}>
                <div className="hero-coupon-card">
                  <div className="hero-coupon-left">
                    <div className="hero-coupon-code">{data.codes.store}</div>
                    <div className="hero-coupon-discount">₹200 OFF</div>
                    <div className="hero-coupon-desc">
                      PW Store coupon — use at store.pw.live on books, kits & stationery
                    </div>
                  </div>
                  <CopyCouponButton
                    couponCode={data.codes.store}
                    id="store-hero-copy-code"
                    className="hero-coupon-btn"
                  />
                </div>
              </div>

              <p className="hero-subtext" style={{ marginTop: 16 }}>
                The PW Store at <strong>store.pw.live</strong> is Physics Wallah&apos;s official
                platform for physical study materials — printed JEE and NEET modules, welcome
                kits, stationery, and branded gear. Use coupon code <strong>{data.codes.store}</strong> at
                checkout to get ₹200 off on eligible orders. Last verified {data.couponCodes.store.lastVerified.slice(0, 10)}.
              </p>

              <div className="hero-cta-row" style={{ marginTop: 24 }}>
                <a
                  href="https://store.pw.live"
                  target="_blank"
                  rel="noopener noreferrer"
                  id="store-visit-btn"
                  className="btn-primary"
                >
                  Visit PW Store & Apply {data.codes.store}
                </a>
                <Link href="/" className="btn-secondary">
                  View All PW Coupon Codes
                </Link>
              </div>

              <p style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 16 }}>
                Looking for online course coupon codes? Head to the{" "}
                <Link href="/" style={{ color: "var(--pw-blue)" }}>home page</Link> for JEE,
                NEET, GATE, UPSC, and SSC batch discounts.
              </p>
            </div>
          </div>
        </section>

        {/* What Is PW Store */}
        <section className="section section-border" aria-labelledby="what-is-pw-store">
          <div className="container">
            <h2 id="what-is-pw-store" className="section-heading">
              What Is the PW Store?
            </h2>
            <div
              className="blog-content"
              style={{ fontSize: 15, color: "var(--text-secondary)", lineHeight: 1.8 }}
            >
              <p style={{ marginBottom: 16 }}>
                Physics Wallah launched its official online store — available at{" "}
                <strong>store.pw.live</strong> — as a one-stop destination for students who want
                physical versions of their study resources alongside digital course access. While
                pw.live handles online coaching (for which you can use the coupon codes on our{" "}
                <Link href="/" style={{ color: "var(--pw-blue)" }}>home page</Link>), the PW Store
                takes care of everything tangible: printed books, structured module sets, daily
                practice paper (DPP) collections, welcome kits, and study accessories.
              </p>
              <p style={{ marginBottom: 16 }}>
                What sets the PW Store apart is that its catalogue is built specifically around
                the Indian competitive exam ecosystem. Every book and module is tied to a real PW
                curriculum — so when you buy a printed JEE DPP collection, it directly complements
                the online lectures in your{" "}
                <Link href="/pw-jee-coupon-code" style={{ color: "var(--pw-blue)" }}>
                  Arjuna or Lakshya JEE batch
                </Link>
                . Similarly, NEET students can find printed materials aligned with{" "}
                <Link href="/pw-neet-coupon-code" style={{ color: "var(--pw-blue)" }}>
                  Yakeen, Arjuna, or Lakshya NEET batches
                </Link>
                .
              </p>
              <p>
                The store ships nationwide and accepts prepaid orders via UPI, debit/credit cards,
                and net banking. Orders above a certain cart value typically qualify for free or
                reduced shipping.
              </p>
            </div>
          </div>
        </section>

        {/* How to Use the Store Code */}
        <section className="section section-border" aria-labelledby="how-to-use-store-code">
          <div className="container">
            <h2 id="how-to-use-store-code" className="section-heading">
              How to Apply Coupon Code {data.codes.store} at PW Store
            </h2>
            <p
              style={{
                fontSize: 15,
                color: "var(--text-secondary)",
                marginBottom: 20,
                marginTop: -8,
              }}
            >
              Applying {data.codes.store} takes less than a minute. Here is the exact checkout flow:
            </p>
            <ol
              style={{
                paddingLeft: 20,
                display: "flex",
                flexDirection: "column",
                gap: 14,
                color: "var(--text-secondary)",
                fontSize: 15,
                lineHeight: 1.7,
              }}
            >
              <li>
                Open <strong>store.pw.live</strong> in your browser or tap the Store tab inside
                the PW app.
              </li>
              <li>
                Log in with your registered mobile number (same account linked to your online
                batches on pw.live).
              </li>
              <li>
                Browse the catalogue and add books, stationery, kits, or accessories to your
                cart.
              </li>
              <li>
                Click the <strong>Cart</strong> icon and review your items. Check quantities and
                editions before proceeding.
              </li>
              <li>
                Click <strong>Proceed to Checkout</strong>. You will reach the order summary
                screen.
              </li>
              <li>
                Find the field labelled <strong>Apply Coupon Code</strong> or{" "}
                <strong>Have a Promo Code?</strong> — it appears just above the price breakdown.
              </li>
              <li>
                Type or paste <strong>{data.codes.store}</strong> into the field — no spaces before or after.
              </li>
              <li>
                Click <strong>Apply</strong>. The ₹200 discount reflects immediately in your
                order total.
              </li>
              <li>
                Confirm the reduced amount and complete payment via UPI, debit/credit card, or
                net banking.
              </li>
            </ol>

            <div
              style={{
                marginTop: 24,
                padding: 16,
                background: "var(--pw-yellow-light)",
                borderRadius: 10,
                border: "1px solid var(--pw-yellow)",
                fontSize: 14,
                color: "var(--text-primary)",
              }}
            >
              <strong>Troubleshooting:</strong> If {data.codes.store} shows a &ldquo;Code Not Valid&rdquo;
              error — check that there are no trailing spaces in the field after pasting, and
              confirm your cart meets any minimum order threshold shown on the checkout screen.
              For further help,{" "}
              <a
                href="https://wa.me/message/MU75BTWC3XWUK1"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "var(--pw-blue)", fontWeight: 600 }}
              >
                message Priyanshu on WhatsApp
              </a>
              .
            </div>

            {/* Quick copy CTA */}
            <div style={{ marginTop: 24, display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
              <span style={{ fontSize: 14, color: "var(--text-secondary)", fontWeight: 600 }}>
                Copy {data.codes.store} now:
              </span>
              <CopyCouponButton
                couponCode={data.codes.store}
                id="store-how-to-copy"
                className="hero-coupon-btn"
              />
            </div>
          </div>
        </section>

        {/* Product Categories */}
        <section className="section section-border" aria-labelledby="store-products-heading">
          <div className="container">
            <h2 id="store-products-heading" className="section-heading">
              What Can You Buy at the PW Store? (August 2026)
            </h2>
            <p
              style={{
                fontSize: 15,
                color: "var(--text-secondary)",
                marginBottom: 24,
                marginTop: -8,
              }}
            >
              The store is organised into five main product categories. {data.codes.store} applies to eligible
              items at checkout.
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
                gap: 20,
              }}
            >
              {STORE_PRODUCTS.map((cat, i) => (
                <div
                  key={i}
                  style={{
                    border: "1px solid var(--border)",
                    borderRadius: 12,
                    padding: 20,
                    background: "var(--bg-white)",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <h3
                    style={{
                      fontSize: 15,
                      fontWeight: 700,
                      color: "var(--text-primary)",
                      marginBottom: 14,
                    }}
                  >
                    {cat.category}
                  </h3>
                  <ul
                    style={{
                      paddingLeft: 18,
                      display: "flex",
                      flexDirection: "column",
                      gap: 6,
                      color: "var(--text-secondary)",
                      fontSize: 13,
                      lineHeight: 1.5,
                      flexGrow: 1,
                    }}
                  >
                    {cat.items.map((item, j) => (
                      <li key={j}>{item}</li>
                    ))}
                  </ul>
                  <Link
                    href={cat.link}
                    style={{
                      marginTop: 14,
                      fontSize: 13,
                      fontWeight: 600,
                      color: "var(--pw-blue)",
                      textDecoration: "none",
                    }}
                  >
                    {cat.linkLabel} for online batches →
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Buy from PW Store */}
        <section className="section section-border" aria-labelledby="why-pw-store">
          <div className="container">
            <h2 id="why-pw-store" className="section-heading">
              Why Buy Study Materials from the PW Store?
            </h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
                gap: 20,
              }}
            >
              {[
                {
                  title: "Curriculum-Aligned Content",
                  desc: "Every printed module and DPP collection is built around the exact syllabus taught in PW's online batches. What you study online, you practise offline — with zero mismatch.",
                },
                {
                  title: "IIT & Medical Faculty Authored",
                  desc: "Books and modules are authored by the same faculty who teach online lectures — IITians and medical professionals — giving you the same pedagogy in physical form.",
                },
                {
                  title: "Better Retention with Paper",
                  desc: "Handwriting notes from printed DPPs improves memory retention compared to passive screen reading. Physical materials complement your digital batch effectively.",
                },
                {
                  title: "Affordable Pricing",
                  desc: `PW Store pricing is significantly lower than similar publications from traditional coaching institutes. Apply ${data.codes.store} at checkout and save an additional ₹200.`,
                },
                {
                  title: "Fast Pan-India Shipping",
                  desc: "Orders ship to most Indian pin codes within 3–7 business days. Welcome kits for newly enrolled students are dispatched automatically after batch purchase.",
                },
                {
                  title: "Seasonal Sale Events",
                  desc: "The store runs sale events aligned with the academic calendar — Independence Day, Vishwas Diwas, and batch launch windows offer the best combined discounts.",
                },
              ].map((card, i) => (
                <div
                  key={i}
                  style={{
                    border: "1px solid var(--border)",
                    borderRadius: 12,
                    padding: 20,
                    background: "var(--bg-white)",
                  }}
                >
                  <h3
                    style={{
                      fontSize: 15,
                      fontWeight: 700,
                      color: "var(--text-primary)",
                      marginBottom: 8,
                    }}
                  >
                    {card.title}
                  </h3>
                  <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.6 }}>
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Savings Strategy */}
        <section className="section section-border" aria-labelledby="store-savings-guide">
          <div className="container">
            <h2 id="store-savings-guide" className="section-heading">
              How to Maximise Savings at the PW Store
            </h2>
            <div
              className="blog-content"
              style={{ fontSize: 15, color: "var(--text-secondary)", lineHeight: 1.8 }}
            >
              <h3
                style={{
                  fontSize: 17,
                  fontWeight: 700,
                  color: "var(--text-primary)",
                  marginTop: 8,
                  marginBottom: 10,
                }}
              >
                Use {data.codes.store} During Sale Windows
              </h3>
              <p style={{ marginBottom: 16 }}>
                The most effective strategy is to time your PW Store order during one of PW&apos;s
                seasonal sale events and apply {data.codes.store} at checkout on top. The next big opportunity
                is the{" "}
                <Link
                  href="/blog/pw-independence-day-sale-august-2026"
                  style={{ color: "var(--pw-blue)" }}
                >
                  Independence Day Sale expected around August 15, 2026
                </Link>
                . Based on past patterns, the PW Store usually offers flat-off deals on books and
                module bundles during this window.
              </p>

              <h3
                style={{
                  fontSize: 17,
                  fontWeight: 700,
                  color: "var(--text-primary)",
                  marginTop: 20,
                  marginBottom: 10,
                }}
              >
                Stack Your Store Order with Your Online Batch Purchase
              </h3>
              <p style={{ marginBottom: 16 }}>
                If you are enrolling in a PW batch this season, you get two separate discount
                opportunities: one on the online batch (using the ambassador coupon from our{" "}
                <Link href="/" style={{ color: "var(--pw-blue)" }}>home page</Link>), and one on
                the physical study kit using {data.codes.store}. It works independently — so use both.
              </p>
              <p>
                For a deeper breakdown of all the ways to save on PW courses and the store, read
                our guide on{" "}
                <Link
                  href="/blog/5-ways-to-save-money-on-pw-courses"
                  style={{ color: "var(--pw-blue)" }}
                >
                  5 proven ways to save money on Physics Wallah in 2026
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="section section-border" aria-labelledby="store-faq-heading">
          <div className="container">
            <h2 id="store-faq-heading" className="section-heading">
              Frequently Asked Questions – PW Store Coupon Code
            </h2>
            <div>
              {FAQ_DATA.map((item, i) => (
                <FaqAccordion key={i} question={item.q} answer={item.a} />
              ))}
            </div>
            <div style={{ marginTop: 24 }}>
              <ReviewCollectionCTA />
            </div>
          </div>
        </section>

        {/* Internal Links — All PW Coupon Pages */}
        <section className="section section-border" aria-labelledby="related-pages-heading">
          <div className="container">
            <h2 id="related-pages-heading" className="section-heading">
              PW Coupon Codes by Exam Category
            </h2>
            <p
              style={{
                fontSize: 14,
                color: "var(--text-secondary)",
                marginBottom: 20,
                marginTop: -8,
              }}
            >
              Use the verified ambassador coupon codes on pw.live to save on your online batch
              alongside {data.codes.store} on the PW Store.
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
                gap: 12,
              }}
            >
              {[
                { label: "PW Coupon Code (All)", href: "/pw-coupon-code" },
                { label: "JEE Coupon Code", href: "/pw-jee-coupon-code" },
                { label: "NEET Coupon Code", href: "/pw-neet-coupon-code" },
                { label: "GATE Coupon Code", href: "/pw-gate-coupon-code" },
                { label: "UPSC Coupon Code", href: "/pw-upsc-coupon-code" },
                { label: "SSC Coupon Code", href: "/pw-ssc-coupon-code" },
                { label: "PW Skills Coupon", href: "/pw-skills-coupon-code" },
                { label: "Vidyapeeth Coupon", href: "/pw-vidyapeeth-coupon-code" },
                { label: "Ambassador Code", href: "/pw-coupon-code" },
                { label: "Physics Wallah Coupon", href: "/pw-coupon-code" },
                { label: "All Coupons", href: "/coupons" },
                { label: "PW Courses", href: "/courses" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  style={{
                    display: "block",
                    padding: "12px 16px",
                    border: "1px solid var(--border)",
                    borderRadius: 8,
                    fontSize: 14,
                    fontWeight: 600,
                    color: "var(--pw-blue)",
                    textDecoration: "none",
                    background: "var(--bg-white)",
                  }}
                >
                  {link.label} →
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Blog & Guide Links */}
        <section className="section section-border" aria-labelledby="store-guides-heading">
          <div className="container">
            <h2 id="store-guides-heading" className="section-heading">
              Related Guides & Articles
            </h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
                gap: 16,
              }}
            >
              {[
                {
                  href: "/blog/pw-store-coupon-code-2026",
                  title: "PW Store Coupon Code 2026 – Complete Savings Guide",
                  tag: "Store Guide",
                  desc: "Full guide: active codes, product breakdown, checkout steps, and the best sale windows to order books and kits.",
                },
                {
                  href: "/blog/pw-independence-day-sale-august-2026",
                  title: "PW Independence Day Sale August 2026 – Discount Guide",
                  tag: "Sale Alert",
                  desc: "Expected discounts on JEE, NEET, UPSC, GATE, SSC batches. Stack the store coupon code on store purchases during the sale.",
                },
                {
                  href: "/blog/5-ways-to-save-money-on-pw-courses",
                  title: "5 Proven Ways to Save Money on PW Courses in 2026",
                  tag: "Tips",
                  desc: "From scholarship tests to referral programs — real strategies students use to cut PW fees by up to 90%.",
                },
                {
                  href: "/blog/best-time-to-buy-pw-courses-2026",
                  title: "Best Time to Buy PW Courses in 2026 – Sale Calendar",
                  tag: "Strategy",
                  desc: "Complete PW sale calendar for 2026 with timing, discount levels, and stacking strategy for maximum savings.",
                },
                {
                  href: "/how-to-use-pw-coupon-code",
                  title: "How to Use a PW Coupon Code – Step-by-Step",
                  tag: "Guide",
                  desc: "Detailed walkthrough of applying PW coupon codes on both pw.live and the PW app.",
                },
                {
                  href: "/blog",
                  title: "All PW Coupon Code Guides & Articles",
                  tag: "Blog",
                  desc: "Browse all guides, sale alerts, and money-saving tips for Physics Wallah students.",
                },
              ].map((post) => (
                <Link
                  key={post.href}
                  href={post.href}
                  className="blog-card"
                  id={`store-guide-${post.href.replace(/\//g, "-")}`}
                >
                  <span className="blog-card-tag">{post.tag}</span>
                  <h3 className="blog-card-title">{post.title}</h3>
                  <p className="blog-card-excerpt">{post.desc}</p>
                  <span className="blog-card-read">Read More →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
