import Link from "next/link";

export const metadata = {
  title: "Affiliate Disclosure – CouponDaily",
  description:
    "CouponDaily's affiliate disclosure. We participate in affiliate programs including Physics Wallah's Campus Ambassador program. Read how this affects our content and recommendations.",
  alternates: {
    canonical: "https://www.coupondaily.in/affiliate-disclosure",
  },
  openGraph: {
    title: "Affiliate Disclosure – CouponDaily",
    description: "CouponDaily participates in affiliate programs. Read how this works and how it affects our content.",
    url: "https://www.coupondaily.in/affiliate-disclosure",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "CouponDaily Affiliate Disclosure" }],
  },
  robots: { index: true, follow: true },
};

const lastUpdated = "July 10, 2026";

export default function AffiliateDisclosurePage() {
  return (
    <div style={{ paddingBottom: 80 }}>
      {/* Breadcrumb */}
      <div style={{ padding: "12px 0 0", borderBottom: "1px solid var(--border)" }}>
        <div className="container">
          <nav aria-label="Breadcrumb" style={{ fontSize: 13, color: "var(--text-muted)" }}>
            <Link href="/" style={{ color: "var(--text-muted)", textDecoration: "none" }}>Home</Link>
            <span style={{ margin: "0 6px" }}>›</span>
            <span style={{ color: "var(--text-secondary)" }}>Affiliate Disclosure</span>
          </nav>
        </div>
      </div>

      <section style={{ padding: "32px 0" }}>
        <div className="container">

          <div style={{ marginBottom: 32 }}>
            <h1 style={{ fontSize: 26, fontWeight: 700, marginBottom: 8 }}>
              Affiliate Disclosure
            </h1>
            <p style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 8 }}>
              Last updated: {lastUpdated}
            </p>
            <p style={{ fontSize: 15, color: "var(--text-secondary)", lineHeight: 1.7 }}>
              Transparency is important to us. This page explains how CouponDaily earns revenue and how that relationship affects (and does not affect) what we publish.
            </p>
          </div>

          <div style={{ fontSize: 15, color: "var(--text-secondary)", lineHeight: 1.8, display: "flex", flexDirection: "column", gap: 28 }}>

            <section aria-labelledby="short-version">
              <div
                style={{
                  background: "var(--pw-yellow-light)",
                  border: "1px solid var(--pw-yellow)",
                  borderRadius: 12,
                  padding: "20px 24px",
                }}
              >
                <h2 id="short-version" style={{ fontSize: 17, fontWeight: 700, color: "var(--text-primary)", marginBottom: 8 }}>
                  Short Version
                </h2>
                <p style={{ fontSize: 14, lineHeight: 1.7 }}>
                  CouponDaily participates in affiliate programs. We may earn a commission when users purchase through certain links on this site. <strong>This never affects our coupon verification process, recommendations, or editorial decisions.</strong> We only publish codes we have personally verified.
                </p>
              </div>
            </section>

            <section aria-labelledby="pw-ambassador-program">
              <h2 id="pw-ambassador-program" style={{ fontSize: 20, fontWeight: 700, color: "var(--text-primary)", marginBottom: 12 }}>
                Physics Wallah Campus Ambassador Program
              </h2>
              <p style={{ marginBottom: 12 }}>
                Priyanshu Shekhar, who operates CouponDaily, is officially enrolled in Physics Wallah&apos;s Campus Ambassador program and holds the Official rank in India within that program. As part of this program, Priyanshu earns a commission from Physics Wallah when students use his coupon codes (such as 1662SALE) to purchase PW courses.
              </p>
              <p style={{ marginBottom: 12 }}>
                This commission is paid by Physics Wallah and does not increase the price you pay. When you use a coupon code from this site, you pay the <em>discounted</em> price — not the original price. The commission is funded entirely by Physics Wallah as part of their ambassador program.
              </p>
              <p>
                In other words: using a coupon code from CouponDaily <strong>saves you money</strong> and does not cost you anything extra.
              </p>
            </section>

            <section aria-labelledby="what-this-means">
              <h2 id="what-this-means" style={{ fontSize: 20, fontWeight: 700, color: "var(--text-primary)", marginBottom: 12 }}>
                What This Means for Our Content
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {[
                  {
                    title: "Verification is never compromised",
                    desc: "We only publish coupon codes that we have personally tested and confirmed working. If a code earns us a commission but doesn't work, it doesn't go on this website.",
                  },
                  {
                    title: "We don't promote false discounts",
                    desc: "All discount amounts stated on this website reflect actual discounts applied at checkout on pw.live. We do not inflate savings figures.",
                  },
                  {
                    title: "Batch recommendations are genuine",
                    desc: "When we recommend a batch (such as Lakshya JEE or GATE Wallah), it is because Priyanshu, as a student at IIT Patna, genuinely considers it a good choice — not because of commission rates.",
                  },
                  {
                    title: "We disclose when content is relevant",
                    desc: "On pages where affiliate relationships are directly relevant, we note this clearly. This disclosure page covers our entire website.",
                  },
                ].map((item, i) => (
                  <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                    <span style={{ color: "var(--success)", fontWeight: 700, fontSize: 16, flexShrink: 0, marginTop: 2 }}>✓</span>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 14, color: "var(--text-primary)", marginBottom: 3 }}>{item.title}</div>
                      <div style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.6 }}>{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section aria-labelledby="external-links">
              <h2 id="external-links" style={{ fontSize: 20, fontWeight: 700, color: "var(--text-primary)", marginBottom: 12 }}>
                External Links to pw.live
              </h2>
              <p>
                Links to pw.live and Physics Wallah batch pages on this website are affiliate links as part of the PW Campus Ambassador program. When you click through and complete a purchase, Priyanshu may receive a commission from Physics Wallah. This commission arrangement is standard within the ambassador program and is disclosed here in compliance with FTC guidelines and Indian advertising standards.
              </p>
            </section>

            <section aria-labelledby="contact-disclosure">
              <h2 id="contact-disclosure" style={{ fontSize: 20, fontWeight: 700, color: "var(--text-primary)", marginBottom: 12 }}>
                Questions
              </h2>
              <p>
                If you have any questions about this disclosure or our affiliate relationships, contact Priyanshu on{" "}
                <a
                  href="https://wa.me/message/MU75BTWC3XWUK1"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "var(--text-primary)", fontWeight: 600 }}
                >
                  WhatsApp
                </a>{" "}
                or visit the{" "}
                <Link href="/about" style={{ color: "var(--text-primary)", fontWeight: 600 }}>
                  About page
                </Link>.
              </p>
            </section>

          </div>

          {/* Related Links */}
          <div style={{ marginTop: 40, display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Link href="/editorial-policy" className="btn-secondary" style={{ fontSize: 13 }}>
              Editorial Policy
            </Link>
            <Link href="/privacy-policy" className="btn-secondary" style={{ fontSize: 13 }}>
              Privacy Policy
            </Link>
            <Link href="/about" className="btn-secondary" style={{ fontSize: 13 }}>
              About Priyanshu
            </Link>
          </div>

        </div>
      </section>
    </div>
  );
}
