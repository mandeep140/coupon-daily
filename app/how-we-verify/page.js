import Link from "next/link";

export const metadata = {
  title: "How We Verify PW Coupon Codes – Our Process | CouponDaily",
  description:
    "Learn how CouponDaily verifies every Physics Wallah coupon code before publishing. 5-step verification process by Priyanshu – an Official PW Campus Ambassador from IIT Patna.",
  alternates: {
    canonical: "https://www.coupondaily.in/how-we-verify",
  },
  openGraph: {
    title: "How We Verify PW Coupon Codes – Our Process | CouponDaily",
    description:
      "CouponDaily's 5-step process for verifying Physics Wallah coupon codes. Every code is tested live on pw.live before publishing.",
    url: "https://www.coupondaily.in/how-we-verify",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "How CouponDaily Verifies PW Coupon Codes" }],
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.coupondaily.in/how-we-verify#webpage",
      url: "https://www.coupondaily.in/how-we-verify",
      name: "How We Verify PW Coupon Codes – Our Process",
      description: "CouponDaily's 5-step verification process for Physics Wallah coupon codes.",
      isPartOf: { "@id": "https://www.coupondaily.in/#website" },
      author: { "@id": "https://www.coupondaily.in/#person" },
      inLanguage: "en-IN",
      datePublished: "2026-07-10",
      dateModified: "2026-07-10T00:00:00.000Z",
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.coupondaily.in/how-we-verify#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.coupondaily.in" },
        { "@type": "ListItem", position: 2, name: "How We Verify", item: "https://www.coupondaily.in/how-we-verify" },
      ],
    },
    {
      "@type": "HowTo",
      "@id": "https://www.coupondaily.in/how-we-verify#howto-verify",
      name: "How CouponDaily Verifies PW Coupon Codes",
      description: "The step-by-step process used by Priyanshu Shekhar to verify every Physics Wallah coupon code before publishing on CouponDaily.",
      step: [
        {
          "@type": "HowToStep",
          position: 1,
          name: "Source Verification",
          text: "The code is confirmed to originate from Priyanshu's official PW Campus Ambassador account. Only codes from the official ambassador program are published — never codes collected from random internet sources.",
        },
        {
          "@type": "HowToStep",
          position: 2,
          name: "Live Testing on pw.live",
          text: "The code is entered at checkout on pw.live for at least one active batch to confirm it applies the correct discount. The discount amount shown at checkout is verified against the stated discount.",
        },
        {
          "@type": "HowToStep",
          position: 3,
          name: "Category Confirmation",
          text: "The code is tested across multiple batch categories (JEE, NEET, GATE, UPSC, SSC) to confirm whether it is category-specific or universal.",
        },
        {
          "@type": "HowToStep",
          position: 4,
          name: "Expiry Verification",
          text: "The code's validity period is confirmed through the ambassador program. Expiry dates displayed on the website are accurate as of the last verification date.",
        },
        // {
        //   "@type": "HowToStep",
        //   position: 5,
        //   name: "Last Verified Date Update",
        //   text: "After passing all steps, the 'Last Verified' date on the coupon card is updated to reflect when the code was last confirmed working.",
        // },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.coupondaily.in/how-we-verify#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "How does CouponDaily verify PW coupon codes?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "CouponDaily uses a 5-step process: (1) source verification through the official PW Campus Ambassador program, (2) live testing on pw.live, (3) cross-category testing, (4) expiry verification, and (5) updating the Last Verified date. Every code published has passed all five steps.",
          },
        },
        {
          "@type": "Question",
          name: "How often are PW coupon codes re-verified?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Coupon codes are re-verified regularly. When Physics Wallah changes a code or discount structure, Priyanshu is notified through the ambassador program and the website is updated the same day. Each coupon card shows a 'Last Verified' date so you always know how recently the code was confirmed working.",
          },
        },
        {
          "@type": "Question",
          name: "What happens if a verified code stops working?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "If a code stops working after being published, you can message Priyanshu directly on WhatsApp. He will personally confirm the latest working code and help you troubleshoot. The website is updated as quickly as possible — typically within hours of learning about a change.",
          },
        },
      ],
    },
  ],
};

const VERIFICATION_STEPS = [
  {
    step: "Step 1",
    title: "Source Verification",
    icon: "",
    desc: "The coupon code is confirmed to originate from Priyanshu's official PW Campus Ambassador account. We do not collect codes from social media posts, forums, or other websites. The source is always the official ambassador program.",
    detail: "This eliminates the most common problem with coupon websites — publishing expired, fake, or third-party codes that have never actually worked.",
  },
  {
    step: "Step 2",
    title: "Live Testing on pw.live",
    icon: "",
    desc: "The code is entered at actual checkout on pw.live for at least one active batch. We verify that the discount is applied immediately and that the discount amount matches what is stated on the website.",
    detail: "We take note of the exact discount shown (₹150, ₹200, ₹300, ₹500, etc.) and confirm it matches our published discount structure.",
  },
  {
    step: "Step 3",
    title: "Cross-Category Testing",
    icon: "",
    desc: "For universal ambassador codes, we test the code across multiple categories — at minimum JEE, NEET, and one other category (GATE or UPSC) — to confirm it is not restricted to a single batch or exam type.",
    detail: "Category-specific codes (e.g. a code that only works for GATE) are clearly labeled as such on the website.",
  },
  {
    step: "Step 4",
    title: "Expiry Verification",
    icon: "",
    desc: "The code's validity period is confirmed through Priyanshu's ambassador account. The expiry date displayed on the coupon card reflects the actual expiry date as communicated by Physics Wallah.",
    detail: "If a code is set to expire, we monitor it and remove or update it before the expiry date.",
  },
  // {
  //   step: "Step 5",
  //   title: "Last Verified Date Update",
  //   icon: "",
  //   desc: "After a code passes all four previous steps, the 'Last Verified' date on its coupon card is updated. This date is visible on every coupon and tells you exactly when the code was last confirmed working.",
  //   detail: "A recent Last Verified date is the strongest signal that a code is currently active.",
  // },
];

export default function HowWeVerifyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div style={{ paddingBottom: 80 }}>
        {/* Breadcrumb */}
        <div style={{ padding: "12px 0 0", borderBottom: "1px solid var(--border)" }}>
          <div className="container">
            <nav aria-label="Breadcrumb" style={{ fontSize: 13, color: "var(--text-muted)" }}>
              <Link href="/" style={{ color: "var(--text-muted)", textDecoration: "none" }}>Home</Link>
              <span style={{ margin: "0 6px" }}>›</span>
              <span style={{ color: "var(--text-secondary)" }}>How We Verify</span>
            </nav>
          </div>
        </div>

        {/* Hero */}
        <section className="hero-section" aria-label="How We Verify PW Coupon Codes">
          <div className="container">
            <div className="hero-top">
              <div className="hero-badge-strip">
                <span className="hero-badge">✓ 5-Step Process</span>
                <span className="hero-badge">✓ Live Tested</span>
                <span className="hero-badge">✓ Official Ambassador</span>
              </div>
              <h1 className="hero-h1">How We Verify PW Coupon Codes</h1>
              <p className="hero-subtext">
                Every coupon code on CouponDaily goes through a 5-step verification process before it appears on this website. Here is exactly how we confirm every code is working before it goes live.
              </p>
            </div>
          </div>
        </section>

        {/* Why Verification Matters */}
        <section className="section section-border" aria-labelledby="why-verify">
          <div className="container">
            <h2 id="why-verify" className="section-heading">Why Verification Matters</h2>
            <div style={{ fontSize: 15, color: "var(--text-secondary)", lineHeight: 1.8 }}>
              <p style={{ marginBottom: 14 }}>
                Most coupon websites do not verify the codes they publish. They collect codes from social media, other coupon sites, or bot-scraped sources — and publish them without ever testing whether they work. The result is that students waste time trying codes that expired months ago, are restricted to specific batches, or were never real to begin with.
              </p>
              <p>
                CouponDaily is different because Priyanshu is an <strong>official PW Campus Ambassador</strong>. The active coupon code shown on this site is issued directly to him by Physics Wallah through the ambassador program. This means he is not guessing, searching, or compiling from third-party sources — the code comes from the same official source as Physics Wallah itself.
              </p>
            </div>
          </div>
        </section>

        {/* Verification Steps */}
        <section className="section section-border" aria-labelledby="verification-steps">
          <div className="container">
            <h2 id="verification-steps" className="section-heading">The 5-Step Verification Process</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
              {VERIFICATION_STEPS.map((item, i, arr) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    gap: 20,
                    padding: "24px 0",
                    borderBottom: i < arr.length - 1 ? "1px solid var(--border)" : "none",
                    alignItems: "flex-start",
                  }}
                >
                  <div
                    style={{
                      background: "var(--pw-yellow)",
                      color: "var(--pw-black)",
                      padding: "6px 12px",
                      borderRadius: 8,
                      fontSize: 11,
                      fontWeight: 700,
                      flexShrink: 0,
                      marginTop: 2,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {item.step}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 16, color: "var(--text-primary)", marginBottom: 6 }}>
                      {item.icon} {item.title}
                    </div>
                    <p style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.7, marginBottom: 8 }}>
                      {item.desc}
                    </p>
                    <p style={{ fontSize: 13, color: "var(--text-muted)", lineHeight: 1.6, fontStyle: "italic" }}>
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What Last Verified Means */}
        <section className="section section-border" aria-labelledby="last-verified">
          <div className="container">
            <h2 id="last-verified" className="section-heading">What &quot;Last Verified&quot; Means</h2>
            <p style={{ fontSize: 15, color: "var(--text-secondary)", lineHeight: 1.8, marginBottom: 16 }}>
              Every coupon card on CouponDaily shows a <strong>&quot;Last Verified&quot;</strong> date. This is the date when the code was most recently tested and confirmed working through all 5 steps above.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                { label: "Verified within 7 days", meaning: "The code is almost certainly still active. Safe to use immediately." },
                { label: "Verified within 30 days", meaning: "The code is very likely still active. Physics Wallah rarely changes codes within a month." },
                { label: "Verified 30–90 days ago", meaning: "The code should still work. If you have issues, message Priyanshu on WhatsApp to confirm." },
                { label: "Expiry date shown", meaning: "Codes with an expiry date are valid until that date unless Physics Wallah changes them earlier." },
              ].map((item, i) => (
                <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                  <span style={{ color: "var(--success)", fontWeight: 700, fontSize: 15, flexShrink: 0, marginTop: 2 }}>✓</span>
                  <div>
                    <span style={{ fontWeight: 700, fontSize: 14, color: "var(--text-primary)" }}>{item.label}:</span>{" "}
                    <span style={{ fontSize: 14, color: "var(--text-secondary)" }}>{item.meaning}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section section-border" aria-labelledby="verify-faq">
          <div className="container">
            <h2 id="verify-faq" className="section-heading">Frequently Asked Questions</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
              {[
                {
                  q: "How does CouponDaily verify PW coupon codes?",
                  a: "CouponDaily uses a 5-step process: source verification through the official PW Campus Ambassador program, live testing on pw.live, cross-category testing, expiry verification, and updating the Last Verified date. Every published code has passed all five steps.",
                },
                {
                  q: "How often are PW coupon codes re-verified?",
                  a: "Codes are re-verified regularly. When Physics Wallah changes a code, Priyanshu is notified through the ambassador program and the website is updated the same day. The Last Verified date on each coupon tells you exactly when it was last confirmed.",
                },
                {
                  q: "What if a code I copied from here doesn't work?",
                  a: "Message Priyanshu directly on WhatsApp. He personally replies and will confirm the latest working code or help troubleshoot the issue. This is available at no charge.",
                },
                {
                  q: "Can I trust the discount amounts stated on this website?",
                  a: "Yes. All discount amounts are verified by actually applying the code at pw.live checkout and confirming the discount shown. We do not publish estimated or inflated savings figures.",
                },
              ].map((item, i, arr) => (
                <div key={i} style={{ padding: "16px 0", borderBottom: i < arr.length - 1 ? "1px solid var(--border)" : "none" }}>
                  <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 6, color: "var(--text-primary)" }}>{item.q}</div>
                  <div style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.7 }}>{item.a}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section section-border">
          <div className="container" style={{ textAlign: "center" }}>
            <p style={{ fontSize: 15, color: "var(--text-secondary)", marginBottom: 20 }}>
              Have a question about a specific code? Contact Priyanshu directly.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/pw-coupon-code" className="btn-primary" style={{ fontSize: 14 }}>
                View Verified Codes
              </Link>
              <a
                href="https://wa.me/message/MU75BTWC3XWUK1"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
                style={{ fontSize: 14 }}
              >
                WhatsApp Priyanshu
              </a>
            </div>
          </div>
        </section>

      </div>
    </>
  );
}
