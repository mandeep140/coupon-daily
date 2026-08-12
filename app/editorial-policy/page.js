import Link from "next/link";

export const metadata = {
  title: "Editorial Policy – How We Verify PW Coupon Codes | CouponDaily",
  description:
    "CouponDaily's editorial policy explains how Priyanshu verifies every Physics Wallah coupon code before publishing. Learn our verification standards, update process, and commitment to accuracy.",
  alternates: {
    canonical: "https://www.coupondaily.in/editorial-policy",
  },
  openGraph: {
    title: "Editorial Policy – How We Verify PW Coupon Codes | CouponDaily",
    description:
      "How CouponDaily verifies every PW coupon code. Editorial standards, verification process, and update policy from an Official PW Campus Ambassador.",
    url: "https://www.coupondaily.in/editorial-policy",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "CouponDaily Editorial Policy" }],
  },
  robots: { index: true, follow: true },
};

const lastUpdated = "August 1, 2026";

export default function EditorialPolicyPage() {
  return (
    <div style={{ paddingBottom: 80 }}>
      {/* Breadcrumb */}
      <div style={{ padding: "12px 0 0", borderBottom: "1px solid var(--border)" }}>
        <div className="container">
          <nav aria-label="Breadcrumb" style={{ fontSize: 13, color: "var(--text-muted)" }}>
            <Link href="/" style={{ color: "var(--text-muted)", textDecoration: "none" }}>Home</Link>
            <span style={{ margin: "0 6px" }}>›</span>
            <span style={{ color: "var(--text-secondary)" }}>Editorial Policy</span>
          </nav>
        </div>
      </div>

      <section style={{ padding: "32px 0" }}>
        <div className="container">

          <div style={{ marginBottom: 32 }}>
            <h1 style={{ fontSize: 26, fontWeight: 700, marginBottom: 8 }}>
              Editorial Policy
            </h1>
            <p style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 8 }}>
              Last updated: {lastUpdated}
            </p>
            <p style={{ fontSize: 15, color: "var(--text-secondary)", lineHeight: 1.7 }}>
              CouponDaily is operated by Priyanshu Shekhar, Official PW Campus Ambassador | IIT Patna | Ranked #1 in 2024.
              Every coupon code, batch recommendation, and piece of content on this website is produced
              according to the standards described below.
            </p>
          </div>

          <div style={{ fontSize: 15, color: "var(--text-secondary)", lineHeight: 1.8, display: "flex", flexDirection: "column", gap: 32 }}>

            {/* Who We Are */}
            <section aria-labelledby="who-we-are">
              <h2 id="who-we-are" style={{ fontSize: 20, fontWeight: 700, color: "var(--text-primary)", marginBottom: 12 }}>
                Who We Are
              </h2>
              <p style={{ marginBottom: 12 }}>
                CouponDaily is run by <strong>Priyanshu Shekhar</strong>, a student at IIT Patna and an Official PW Campus Ambassador, ranked #1 in India in 2024, as officially recognized by Physics Wallah. Priyanshu participates directly in the PW Campus Ambassador program, which means he receives coupon codes and information directly from Physics Wallah — not from third-party sources.
              </p>
              <p>
                This direct relationship with PW gives CouponDaily a level of accuracy that random coupon aggregator websites cannot match. Every code published here comes from the same program that Priyanshu is officially part of.
              </p>
            </section>

            {/* Verification Process */}
            <section aria-labelledby="verification-process" id="how-we-verify">
              <h2 id="verification-process" style={{ fontSize: 20, fontWeight: 700, color: "var(--text-primary)", marginBottom: 16 }}>
                How We Verify PW Coupon Codes
              </h2>

              <p style={{ marginBottom: 16 }}>
                Every coupon code published on CouponDaily goes through the following verification steps before it appears on the website:
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
                {[
                  {
                    step: "Step 1",
                    title: "Source Verification",
                    desc: "The code is confirmed to be part of Priyanshu's official PW Campus Ambassador account. Codes are not collected from unverified sources, social media posts, or other websites.",
                  },
                  {
                    step: "Step 2",
                    title: "Live Testing on pw.live",
                    desc: "The code is entered at checkout on pw.live for at least one active batch to confirm it applies a discount. We verify that the stated discount amount matches the actual discount shown at checkout.",
                  },
                  {
                    step: "Step 3",
                    title: "Category Confirmation",
                    desc: "We confirm which batch categories the code applies to. Since 8809ZAHZ is a universal code, we test it across multiple categories (JEE, NEET, GATE, UPSC, SSC) to confirm universal applicability.",
                  },
                  {
                    step: "Step 4",
                    title: "Expiry Check",
                    desc: "We verify the coupon's validity through December 2026. If Physics Wallah changes a code, Priyanshu is notified through the ambassador program and the website is updated immediately.",
                  },
                  {
                    step: "Step 5",
                    title: "Last Verified Date Update",
                    desc: "After verification, we update the 'Last Verified' date on the coupon card. This date tells visitors exactly when the code was last confirmed working.",
                  },
                ].map((item, i, arr) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      gap: 20,
                      padding: "20px 0",
                      borderBottom: i < arr.length - 1 ? "1px solid var(--border)" : "none",
                      alignItems: "flex-start",
                    }}
                  >
                    <div
                      style={{
                        background: "var(--pw-yellow)",
                        color: "var(--pw-black)",
                        padding: "4px 10px",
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
                      <div style={{ fontWeight: 700, fontSize: 15, color: "var(--text-primary)", marginBottom: 4 }}>
                        {item.title}
                      </div>
                      <div style={{ fontSize: 14, lineHeight: 1.7 }}>{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Update Policy */}
            <section aria-labelledby="update-policy">
              <h2 id="update-policy" style={{ fontSize: 20, fontWeight: 700, color: "var(--text-primary)", marginBottom: 12 }}>
                Update Policy
              </h2>
              <p style={{ marginBottom: 12 }}>
                Coupon codes are reviewed and re-verified regularly. When Physics Wallah changes a code or discount structure, Priyanshu is informed through the ambassador program. The website is updated as quickly as possible — typically the same day.
              </p>
              <p style={{ marginBottom: 12 }}>
                Each coupon card displays a <strong>&quot;Last Verified&quot;</strong> date so visitors always know how recently a code was confirmed working.
              </p>
              <p>
                Batch information, course pricing, and discount tiers are reviewed monthly or whenever Physics Wallah announces changes to their course structure.
              </p>
            </section>

            {/* Independence */}
            <section aria-labelledby="editorial-independence">
              <h2 id="editorial-independence" style={{ fontSize: 20, fontWeight: 700, color: "var(--text-primary)", marginBottom: 12 }}>
                Editorial Independence
              </h2>
              <p style={{ marginBottom: 12 }}>
                CouponDaily participates in affiliate programs, including the Physics Wallah Campus Ambassador program, and may earn a commission on purchases made through our links. However, <strong>this commission relationship does not influence our editorial decisions in any way.</strong>
              </p>
              <p style={{ marginBottom: 12 }}>
                We do not publish false coupon codes, inflated discount claims, or promotional content that we have not independently verified. If a code stops working, it is either updated or removed — it is never left online to mislead visitors.
              </p>
              <p>
                For full details on our affiliate relationships, please read the{" "}
                <Link href="/affiliate-disclosure" style={{ color: "var(--text-primary)", fontWeight: 600 }}>
                  Affiliate Disclosure
                </Link>.
              </p>
            </section>

            {/* Content Standards */}
            <section aria-labelledby="content-standards">
              <h2 id="content-standards" style={{ fontSize: 20, fontWeight: 700, color: "var(--text-primary)", marginBottom: 12 }}>
                Content Standards
              </h2>
              <ul style={{ paddingLeft: 20, display: "flex", flexDirection: "column", gap: 10 }}>
                <li>All coupon codes published are tested and confirmed working at the time of publication.</li>
                <li>Discount amounts are stated accurately based on Physics Wallah&apos;s current pricing structure.</li>
                <li>Student reviews shown on the site are genuine reviews from students who have used the coupon codes.</li>
                <li>Statistics such as &quot;50,000+ students helped&quot; and &quot;₹2.5 Cr+ total savings&quot; reflect Priyanshu&apos;s actual ambassador program performance as recognized by Physics Wallah.</li>
                <li>We do not fabricate data, fake reviews, or invent testimonials.</li>
                <li>Content is written in plain English to be genuinely helpful to students, not merely for search engine ranking.</li>
              </ul>
            </section>

            {/* Contact */}
            <section aria-labelledby="editorial-contact">
              <h2 id="editorial-contact" style={{ fontSize: 20, fontWeight: 700, color: "var(--text-primary)", marginBottom: 12 }}>
                Questions or Corrections
              </h2>
              <p>
                If you find an error, an expired code, or incorrect information on this website, please contact Priyanshu directly on{" "}
                <a
                  href="https://wa.me/message/MU75BTWC3XWUK1"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "var(--text-primary)", fontWeight: 600 }}
                >
                  WhatsApp
                </a>. We treat correction requests seriously and act on them promptly.
              </p>
            </section>

          </div>

          {/* Related Links */}
          <div style={{ marginTop: 40, display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Link href="/how-we-verify" className="btn-primary" style={{ fontSize: 13 }}>
              Coupon Verification Details
            </Link>
            <Link href="/affiliate-disclosure" className="btn-secondary" style={{ fontSize: 13 }}>
              Affiliate Disclosure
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
