import Link from "next/link";
import data from "../../public/data/coupons.json";

const { ambassador } = data;

export default function SiteFooter() {
  const quickLinks = [
    { href: "/", label: "Home" },
    { href: "/coupons", label: "Coupons" },
    { href: "/courses", label: "Courses" },
    { href: "/resources", label: "Resources" },
    { href: "/about", label: "About" },
  ];

  const socialLinks = [
    { label: "Telegram", href: ambassador.social.telegram },
    { label: "WhatsApp", href: ambassador.social.whatsapp },
    { label: "Instagram", href: ambassador.social.instagram },
  ];

  return (
    <footer className="site-footer" role="contentinfo">
      <div className="container">

        <div style={{ marginBottom: 24 }}>
          <Link
            href="/"
            style={{ textDecoration: "none" }}
          >
            <div style={{ fontSize: 16, fontWeight: 700, color: "var(--text-primary)", marginBottom: 4 }}>
              PW with Priyanshu
            </div>
          </Link>
          <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>
            Official PW Brand Ambassador · Bihar
          </div>
        </div>

        <div style={{ display: "flex", gap: 40, flexWrap: "wrap", marginBottom: 24 }}>

          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: "var(--text-primary)", marginBottom: 12, textTransform: "uppercase", letterSpacing: "0.06em" }}>
              Quick Links
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {quickLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  style={{ color: "var(--text-secondary)", fontSize: 14, textDecoration: "none" }}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>


          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: "var(--text-primary)", marginBottom: 12, textTransform: "uppercase", letterSpacing: "0.06em" }}>
              Connect
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "var(--text-secondary)", fontSize: 14, textDecoration: "none" }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>


        <div style={{ height: 1, background: "var(--border)", marginBottom: 16 }} />

        <p style={{ fontSize: 13, color: "var(--text-muted)" }}>
          © 2025 PW with Priyanshu. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
