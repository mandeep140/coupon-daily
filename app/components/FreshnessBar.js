/**
 * FreshnessBar — Displays editorial metadata signals for EEAT compliance.
 * Shows Published, Updated, Verified dates + Author + Next Verification.
 */
export default function FreshnessBar({
  publishedDate = "January 2024",
  lastUpdated = "August 4, 2026",
  lastVerified = "August 4, 2026",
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
        <div className="freshness-item">
          <div>
            <div className="freshness-label">Last Verified</div>
            <div className="freshness-value">
              <span className="freshness-verified-badge">Live</span> {lastVerified}
            </div>
          </div>
        </div>
        <div className="freshness-divider" />
        <div className="freshness-item">
          <div>
            <div className="freshness-label">Reviewed by</div>
            <div className="freshness-value">{reviewer}</div>
          </div>
        </div>
        <div className="freshness-divider" />
        <div className="freshness-item">
          <div>
            <div className="freshness-label">Next Check</div>
            <div className="freshness-value">{nextVerification} ({verificationFrequency})</div>
          </div>
        </div>
      </div>
    </div>
  );
}
