import Link from "next/link";

export const metadata = {
  title: "Privacy Policy – CouponDaily",
  description:
    "CouponDaily privacy policy. Learn how we collect, use, and protect your information when you use our Physics Wallah coupon code website.",
  alternates: {
    canonical: "https://www.coupondaily.in/privacy-policy",
  },
  openGraph: {
    title: "Privacy Policy – CouponDaily",
    description: "How CouponDaily handles your data and privacy.",
    url: "https://www.coupondaily.in/privacy-policy",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "CouponDaily Privacy Policy" }],
  },
  robots: { index: true, follow: true },
};

const lastUpdated = "July 10, 2026";

export default function PrivacyPolicyPage() {
  return (
    <div style={{ paddingBottom: 80 }}>
      {/* Breadcrumb */}
      <div style={{ padding: "12px 0 0", borderBottom: "1px solid var(--border)" }}>
        <div className="container">
          <nav aria-label="Breadcrumb" style={{ fontSize: 13, color: "var(--text-muted)" }}>
            <Link href="/" style={{ color: "var(--text-muted)", textDecoration: "none" }}>Home</Link>
            <span style={{ margin: "0 6px" }}>›</span>
            <span style={{ color: "var(--text-secondary)" }}>Privacy Policy</span>
          </nav>
        </div>
      </div>

      <section style={{ padding: "32px 0" }}>
        <div className="container">
          <h1 style={{ fontSize: 26, fontWeight: 700, marginBottom: 8 }}>Privacy Policy</h1>
          <p style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 32 }}>
            Last updated: {lastUpdated}
          </p>

          <div style={{ fontSize: 15, color: "var(--text-secondary)", lineHeight: 1.8, display: "flex", flexDirection: "column", gap: 24 }}>

            <section aria-labelledby="overview-heading">
              <h2 id="overview-heading" style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginBottom: 12 }}>
                Overview
              </h2>
              <p>
                CouponDaily (accessible at coupondaily.in) is operated by Priyanshu Shekhar, Official PW Campus Ambassador (ranked #1 in 2024). This Privacy Policy explains how we handle information when you visit our website. We are committed to protecting your privacy.
              </p>
            </section>

            <section aria-labelledby="data-collected-heading">
              <h2 id="data-collected-heading" style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginBottom: 12 }}>
                Information We Collect
              </h2>
              <p style={{ marginBottom: 12 }}>
                <strong>We do not collect personal information</strong> directly from visitors. CouponDaily is a static content website. There are no account registrations, login forms, or data submission forms on this site.
              </p>
              <p style={{ marginBottom: 12 }}>
                <strong>Analytics:</strong> We may use anonymous analytics tools (such as Google Analytics or Vercel Analytics) to understand how pages are visited. This data is anonymous and aggregated — it does not identify individual users.
              </p>
              <p>
                <strong>External links:</strong> When you click a WhatsApp link or visit pw.live through our site, you are subject to those platforms&apos; privacy policies, not ours.
              </p>
            </section>

            <section aria-labelledby="cookies-heading">
              <h2 id="cookies-heading" style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginBottom: 12 }}>
                Cookies
              </h2>
              <p>
                CouponDaily itself does not use cookies for tracking or advertising. If third-party analytics are in use, they may place minimal anonymous cookies as per their own policies. You can disable cookies in your browser at any time.
              </p>
            </section>

            <section aria-labelledby="affiliate-heading">
              <h2 id="affiliate-heading" style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginBottom: 12 }}>
                Affiliate Links
              </h2>
              <p>
                CouponDaily participates in affiliate programs including the Physics Wallah Campus Ambassador program. When you use our coupon codes or click links to pw.live, we may earn a commission at no additional cost to you. This commission never influences our editorial decisions or coupon verification standards. For full details, please read our{" "}
                <Link href="/affiliate-disclosure" style={{ color: "var(--text-primary)", fontWeight: 600 }}>
                  Affiliate Disclosure
                </Link>.
              </p>
            </section>

            <section aria-labelledby="third-party-heading">
              <h2 id="third-party-heading" style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginBottom: 12 }}>
                Third-Party Services
              </h2>
              <p>
                This website is hosted on Vercel, which may collect standard server access logs (IP addresses, browser types, access times) as part of normal hosting operations. These logs are governed by{" "}
                <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-primary)", fontWeight: 600 }}>
                  Vercel&apos;s Privacy Policy
                </a>. Google Fonts may be loaded via Google&apos;s CDN, which is governed by Google&apos;s privacy policy.
              </p>
            </section>

            <section aria-labelledby="children-heading">
              <h2 id="children-heading" style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginBottom: 12 }}>
                Children&apos;s Privacy
              </h2>
              <p>
                This website is intended for students of all ages preparing for academic examinations. We do not knowingly collect any personal data from any user, including minors.
              </p>
            </section>

            <section aria-labelledby="contact-heading">
              <h2 id="contact-heading" style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginBottom: 12 }}>
                Contact
              </h2>
              <p>
                If you have any questions about this Privacy Policy, please reach out to Priyanshu directly via{" "}
                <a href="https://wa.me/message/MU75BTWC3XWUK1" target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-primary)", fontWeight: 600 }}>
                  WhatsApp
                </a>{" "}
                or through the{" "}
                <Link href="/about" style={{ color: "var(--text-primary)", fontWeight: 600 }}>
                  About page
                </Link>.
              </p>
            </section>

            <section aria-labelledby="changes-heading">
              <h2 id="changes-heading" style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginBottom: 12 }}>
                Changes to This Policy
              </h2>
              <p>
                We may update this Privacy Policy from time to time. Changes will be reflected by updating the &quot;Last updated&quot; date at the top of this page. Continued use of the website constitutes acceptance of any updated policy.
              </p>
            </section>

          </div>

          {/* Related Links */}
          <div style={{ marginTop: 40, display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Link href="/affiliate-disclosure" className="btn-secondary" style={{ fontSize: 13 }}>
              Affiliate Disclosure
            </Link>
            <Link href="/editorial-policy" className="btn-secondary" style={{ fontSize: 13 }}>
              Editorial Policy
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
