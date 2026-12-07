import Link from "next/link";
import data from "../../public/data/coupons.json";

const { ambassador } = data;

export default function SiteFooter() {
  const couponLinks = [
    { href: "/pw-coupon-code", label: "PW Coupon Code" },
    { href: "/coupons", label: "All Coupons" },
    { href: "/pw-vishwas-diwas-coupon-code", label: "PW Vishwas Diwas" },
    { href: "/pw-test-series-coupon-code", label: "Test Series Coupon" },
    { href: "/pw-store-coupon-code", label: "PW Store Coupon" },
    { href: "/how-to-use-pw-coupon-code", label: "How to Use PW Coupon" },
  ];

  const examLinks = [
    { href: "/pw-jee-coupon-code", label: "JEE Coupon Code" },
    { href: "/pw-neet-coupon-code", label: "NEET Coupon Code" },
    { href: "/pw-gate-coupon-code", label: "GATE Coupon Code" },
    { href: "/pw-upsc-coupon-code", label: "UPSC Coupon Code" },
    { href: "/pw-ssc-coupon-code", label: "SSC Coupon Code" },
    { href: "/pw-banking-coupon-code", label: "Banking Coupon Code" },
    { href: "/pw-railway-coupon-code", label: "Railway Coupon Code" },
    { href: "/pw-mba-coupon-code", label: "MBA (CAT/GMAT) Code" },
    { href: "/pw-ca-coupon-code", label: "CA Coupon Code" },
    { href: "/pw-cs-executive-coupon-code", label: "CS Executive Code" },
    { href: "/pw-acca-coupon-code", label: "ACCA Coupon Code" },
    { href: "/pw-clat-coupon-code", label: "CLAT / Law Code" },
    { href: "/pw-judiciary-coupon-code", label: "Judiciary Coupon Code" },
    { href: "/pw-iit-jam-coupon-code", label: "IIT JAM Coupon Code" },
    { href: "/pw-ugc-net-coupon-code", label: "UGC NET Coupon Code" },
    { href: "/pw-csir-net-coupon-code", label: "CSIR NET Code" },
    { href: "/pw-bpsc-coupon-code", label: "BPSC Coupon Code" },
    { href: "/pw-skills-coupon-code", label: "Skills Coupon Code" },
    { href: "/pw-vidyapeeth-coupon-code", label: "Vidyapeeth Coupon" },
  ];

  const guideLinks = [
    { href: "/blog", label: "Blog" },
    { href: "/blog/pw-coupon-code-kaise-use-kare-2026", label: "How to Use PW Coupon" },
    { href: "/blog/physics-wallah-goat-sale-july-2026", label: "PW GOAT Sale 2026" },
    { href: "/blog/5-ways-to-save-money-on-pw-courses", label: "5 Ways to Save" },
    { href: "/courses", label: "PW Courses" },
    { href: "/resources", label: "Free Resources" },
    { href: "/about", label: "About Priyanshu" },
    { href: "/editorial-policy", label: "Editorial Policy" },
    { href: "/how-we-verify", label: "How We Verify" },
  ];

  const legalLinks = [
    { href: "/privacy-policy", label: "Privacy Policy" },
    { href: "/affiliate-disclosure", label: "Affiliate Disclosure" },
    { href: "/editorial-policy", label: "Editorial Policy" },
  ];

  const socialLinks = [
    { label: "WhatsApp", href: ambassador.social.whatsapp },
    { label: "YouTube", href: ambassador.social.youtube },
    { label: "Instagram", href: ambassador.social.instagram },
  ];

  const currentYear = new Date().getFullYear();
  const lastUpdated = new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <footer className="site-footer" role="contentinfo">
      <div className="container">

        <div style={{ marginBottom: 28 }}>
          <Link href="/" style={{ textDecoration: "none" }}>
            <div style={{ fontSize: 16, fontWeight: 700, color: "var(--text-primary)", marginBottom: 4 }}>
              PW with Priyanshu
            </div>
          </Link>
          <div style={{ fontSize: 13, color: "var(--text-secondary)", marginBottom: 2 }}>
            Official PW Campus Ambassador
          </div>
          <div style={{ fontSize: 13, color: "var(--text-secondary)", marginBottom: 2 }}>
            Student of IIT Patna
          </div>
          <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 6 }}>
            Last updated: {lastUpdated}
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 28, marginBottom: 28 }}>

          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: "var(--text-primary)", marginBottom: 12, textTransform: "uppercase", letterSpacing: "0.07em" }}>
              Coupon Codes
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {couponLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  style={{ color: "var(--text-secondary)", fontSize: 13, textDecoration: "none" }}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: "var(--text-primary)", marginBottom: 12, textTransform: "uppercase", letterSpacing: "0.07em" }}>
              By Exam
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {examLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  style={{ color: "var(--text-secondary)", fontSize: 13, textDecoration: "none" }}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: "var(--text-primary)", marginBottom: 12, textTransform: "uppercase", letterSpacing: "0.07em" }}>
              Guides & More
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {guideLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  style={{ color: "var(--text-secondary)", fontSize: 13, textDecoration: "none" }}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: "var(--text-primary)", marginBottom: 12, textTransform: "uppercase", letterSpacing: "0.07em" }}>
              Connect
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "var(--text-secondary)", fontSize: 13, textDecoration: "none" }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* Affiliate Disclosure */}
        <div style={{ padding: "16px", background: "var(--bg-light)", borderRadius: 10, marginBottom: 20, border: "1px solid var(--border)" }}>
          <p style={{ fontSize: 12, color: "var(--text-muted)", lineHeight: 1.6 }}>
            <strong style={{ color: "var(--text-secondary)" }}>Affiliate Disclosure:</strong>{" "}
            CouponDaily participates in affiliate programs. We may earn a commission when users purchase through certain links. This never affects our coupon verification process, recommendations, or editorial decisions.{" "}
            <Link href="/affiliate-disclosure" style={{ color: "var(--text-secondary)", fontWeight: 600, textDecoration: "underline" }}>
              Read full disclosure →
            </Link>
          </p>
        </div>

        <div style={{ height: 1, background: "var(--border)", marginBottom: 16 }} />

        <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8, marginBottom: 12 }}>
          <p style={{ fontSize: 12, color: "var(--text-muted)" }}>
            © {currentYear} CouponDaily / PW with Priyanshu. All rights reserved.
          </p>
          <p style={{ fontSize: 12, color: "var(--text-muted)" }}>
            Official PW Campus Ambassador | IIT Patna.
          </p>
        </div>

        {/* Legal Links */}
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          {legalLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              style={{ fontSize: 12, color: "var(--text-muted)", textDecoration: "none" }}
            >
              {link.label}
            </Link>
          ))}
        </div>

      </div>
    </footer>
  );
}
