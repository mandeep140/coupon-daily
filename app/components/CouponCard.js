import CopyCouponButton from "./CopyCouponButton";
import Link from "next/link";

function formatVerifiedDate(dateStr) {
  if (!dateStr) return null;
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function CouponCard({ coupon }) {
  const verifiedDate = formatVerifiedDate(coupon.lastVerified);

  return (
    <article
      className="card"
      style={{ padding: 20 }}
      aria-label={`PW Coupon Code ${coupon.code} – ${coupon.discount}`}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <span className={`badge badge-${coupon.badgeColor}`}>{coupon.badge}</span>
        <span className="verified-badge" aria-label="Verified coupon code">✓ Verified</span>
      </div>

      <div style={{ marginBottom: 12 }}>
        <div className="coupon-code-display" aria-label={`Coupon code: ${coupon.code}`}>
          {coupon.code}
        </div>
      </div>

      <div style={{ marginBottom: 4 }}>
        <span style={{ fontSize: 22, fontWeight: 700, color: "var(--text-primary)" }}>
          {coupon.discount}
        </span>
      </div>

      <p style={{ fontSize: 14, color: "var(--text-secondary)", marginBottom: 8 }}>
        {coupon.description}
      </p>

      {verifiedDate && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            marginBottom: 4,
            fontSize: 12,
            color: "var(--success)",
            fontWeight: 600,
          }}
          title="This coupon was last verified on this date"
        >
          <span aria-hidden="true">✓</span>
          <span>Last verified: {verifiedDate}</span>
        </div>
      )}

      <p style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 20 }}>
        Valid until: {coupon.expiresAt}
      </p>

      <div style={{ display: "flex", gap: 10 }}>
        <CopyCouponButton
          couponCode={coupon.code}
          id={`copy-${coupon.id}`}
          className="btn-primary"
          style={{ flex: 1, fontSize: 14, padding: "12px 16px" }}
          label="Copy Code"
          successLabel="✓ Copied!"
        />
        <a
          href="https://www.pw.live"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary"
          style={{ fontSize: 14, padding: "12px 16px" }}
          aria-label="View courses on pw.live"
        >
          View Course
        </a>
      </div>

      {/* Trust footer */}
      <div style={{ marginTop: 12, paddingTop: 12, borderTop: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Link
          href="/how-we-verify"
          style={{ fontSize: 11, color: "var(--text-muted)", textDecoration: "none" }}
          aria-label="Learn how we verify coupon codes"
        >
          How we verify →
        </Link>
        <span style={{ fontSize: 11, color: "var(--text-muted)" }}>
          {coupon.successRate}% success rate
        </span>
      </div>
    </article>
  );
}
