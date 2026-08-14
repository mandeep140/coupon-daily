import Link from "next/link";
import { getSiteData } from "../../lib/siteData";
import CouponTabsGrid from "./CouponTabsGrid";

export default async function CouponsContent() {
  const data = await getSiteData();
  const { coupons, ambassador } = data;
  return (
    <div style={{ paddingBottom: 80 }}>
      <div style={{ padding: "12px 0" }}>
        <div className="container">
          <nav aria-label="Breadcrumb" style={{ fontSize: 13, color: "var(--text-muted)" }}>
            <Link href="/" style={{ color: "var(--text-muted)", textDecoration: "none" }}>Home</Link>
            <span style={{ margin: "0 6px" }}>›</span>
            <span style={{ color: "var(--text-secondary)" }}>Coupon Code</span>
          </nav>
        </div>
      </div>
      <div className="container">
        <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 8 }}>
          Latest Working Coupons
        </h1>
        <p style={{ fontSize: 14, color: "var(--text-secondary)", marginBottom: 20 }}>
          All coupons are regularly checked and updated when a code changes.
        </p>
      </div>
      <CouponTabsGrid coupons={coupons} />
      <section style={{ padding: "24px 0 16px" }}>
        <div className="container">
          <div style={{ padding: "16px 24px", textAlign: "center", gap: 10 }}>
            <p style={{ fontSize: 18, fontWeight: 600, color: "var(--text-primary)" }}>
              If you have any doubt, contact me on whatsapp for assistance
            </p>
            <div style={{ display: "flex", gap: 10, justifyContent: "center", alignItems: "center", margin: "16px 0" }}>
              <a
                href={ambassador.social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                id="hero-whatsapp"
                className="btn-whatsapp"
              >
                WhatsApp
              </a>
              <a
                href={ambassador.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                id="hero-instagram"
                className="btn-instagram"
              >
                Instagram
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
