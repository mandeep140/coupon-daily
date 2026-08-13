/**
 * FreshnessBar — Displays editorial metadata signals for EEAT compliance.
 * Shows Published, Updated, Verified dates + Author + Next Verification.
 */
export default function FreshnessBar({
  publishedDate = "January 2026",
  lastUpdated = "August 8, 2026",
  lastVerified = "August 8, 2026",
  author = "Priyanshu Shekhar",
  authorTitle = "Official PW Campus Ambassador, IIT Patna",
  reviewer = "CouponDaily Editorial Team",
  nextVerification = "August 11, 2026",
  verificationFrequency = "Weekly",
}) {
  return (
    <div className="freshness-bar" role="complementary" aria-label="Content verification details">
      <div className="freshness-bar-inner">
        <div className="freshness-item">
          <div>
            <div className="freshness-label">Written by</div>
            <div className="freshness-value">
              <strong>{author}</strong> — {authorTitle}
            </div>
          </div>
        </div>
        <div className="freshness-divider" />
        <div className="freshness-item">
          <div>
            <div className="freshness-label">Published</div>
            <div className="freshness-value">{publishedDate}</div>
          </div>
        </div>
        <div className="freshness-divider" />
        <div className="freshness-item">
          <div>
            <div className="freshness-label">Last Updated</div>
            <div className="freshness-value">{lastUpdated}</div>
          </div>
        </div>
        <div className="freshness-divider" />
        {/* <div className="freshness-item">
          <div>
            <div className="freshness-label">Last Verified</div>
            <div className="freshness-value">
              <span className="freshness-verified-badge">Live</span> {lastVerified}
            </div>
          </div>
        </div> */}
        <div className="freshness-divider" />
        <div className="freshness-item">
          <div>
            <div className="freshness-label">Next Check</div>
            <div className="freshness-value">{nextVerification} ({verificationFrequency})</div>
          </div>
        </div>
      </div>

      {/* Trust Signals: Verification Checklist & Editorial Process */}
      <div style={{ marginTop: "16px", paddingTop: "16px", borderTop: "1px dashed var(--border)", display: "flex", flexDirection: "column", gap: "12px" }}>

        <details style={{ fontSize: "14px", color: "var(--text-secondary)" }}>
          <summary style={{ cursor: "pointer", fontWeight: "600", color: "var(--pw-blue)", userSelect: "none" }}>
            How We Verify: CouponDaily 7-Point Editorial Checklist
          </summary>
          <div style={{ marginTop: "12px", background: "var(--bg-light)", padding: "16px", borderRadius: "8px", border: "1px solid var(--border)" }}>
            <p style={{ marginBottom: "12px", fontSize: "13px" }}>
              Every coupon code on this page undergoes manual testing before publication to ensure 100% accuracy and functionality.
              Our <strong>Revision History</strong> logs these updates every {verificationFrequency.toLowerCase()}.
            </p>
            <ul style={{ listStyleType: "none", padding: 0, margin: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "10px", fontSize: "13px" }}>
              <li><span style={{ color: "var(--success)", marginRight: "6px" }}>✓</span> Coupon Tested in PW App</li>
              <li><span style={{ color: "var(--success)", marginRight: "6px" }}>✓</span> Price Verified on pw.live</li>
              <li><span style={{ color: "var(--success)", marginRight: "6px" }}>✓</span> Batch Availability Checked</li>
              <li><span style={{ color: "var(--success)", marginRight: "6px" }}>✓</span> Official Offer Compared</li>
              <li><span style={{ color: "var(--success)", marginRight: "6px" }}>✓</span> Checkout Flow Verified</li>
              <li><span style={{ color: "var(--success)", marginRight: "6px" }}>✓</span> Verification Timestamp: {lastVerified}</li>
              <li><span style={{ color: "var(--success)", marginRight: "6px" }}>✓</span> Reviewed By: {reviewer}</li>
            </ul>
          </div>
        </details>

        <div style={{ fontSize: "13px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px" }}>
          <span style={{ color: "var(--text-muted)" }}>
            <strong>Editorial Process:</strong> We prioritize user savings. This page is maintained independently.
          </span>
          <a href="https://wa.me/message/MU75BTWC3XWUK1" target="_blank" style={{ color: "var(--text-secondary)", textDecoration: "underline" }}>
            Report Incorrect Information
          </a>
        </div>
      </div>
    </div>
  );
}
