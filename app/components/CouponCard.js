"use client";

import { useState } from "react";

export default function CouponCard({ coupon, onCopy }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(coupon.code).then(() => {
      setCopied(true);
      if (onCopy) onCopy(coupon.code);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <article
      className="card"
      style={{ padding: 20 }}
      itemScope
      itemType="https://schema.org/Offer"
    >

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <span className={`badge badge-${coupon.badgeColor}`}>{coupon.badge}</span>
        <span className="verified-badge">✓ Verified</span>
      </div>


      <div style={{ marginBottom: 12 }}>
        <div className="coupon-code-display" itemProp="price">{coupon.code}</div>
      </div>


      <div style={{ marginBottom: 4 }}>
        <span style={{ fontSize: 22, fontWeight: 700, color: "var(--text-primary)" }} itemProp="discount">
          {coupon.discount}
        </span>
      </div>


      <p style={{ fontSize: 14, color: "var(--text-secondary)", marginBottom: 8 }} itemProp="description">
        {coupon.description}
      </p>


      <p style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 20 }}>
        Expires {coupon.expiresAt}
      </p>


      <div style={{ display: "flex", gap: 10 }}>
        <button
          id={`copy-${coupon.id}`}
          onClick={handleCopy}
          className={`btn-primary ${copied ? "copy-success" : ""}`}
          style={{ flex: 1, fontSize: 14, padding: "12px 16px" }}
          aria-label={`Copy coupon code ${coupon.code}`}
        >
          {copied ? "✓ Copied!" : "Copy Code"}
        </button>
        <a
          href="https://www.pw.live"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary"
          style={{ fontSize: 14, padding: "12px 16px" }}
        >
          View Course
        </a>
      </div>
    </article>
  );
}
