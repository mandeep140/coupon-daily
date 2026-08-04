/**
 * CouponHistoryWidget — Shows active, recently expired, and historical offer timeline.
 */
import CopyCouponButton from "./CopyCouponButton";

export default function CouponHistoryWidget({ history = [], showCopyForActive = true }) {
  const active = history.filter((h) => h.status === "Active");
  const expired = history.filter((h) => h.status !== "Active");

  return (
    <div className="coupon-history-widget">
      {/* Active Coupons */}
      <div className="coupon-history-section">
        <div className="coupon-history-section-title coupon-history-active-title">
          <span className="coupon-history-dot coupon-history-dot-active" />
          Currently Active Codes
        </div>
        {active.map((item, i) => (
          <div key={i} className="coupon-history-row coupon-history-row-active">
            <div className="coupon-history-row-left">
              <div className="coupon-history-period">{item.period}</div>
              <div className="coupon-history-code-wrap">
                <code className="coupon-history-code">{item.code}</code>
                <span className="coupon-history-discount">{item.discount}</span>
              </div>
              <div className="coupon-history-notes">{item.notes}</div>
            </div>
            {showCopyForActive && (
              <CopyCouponButton
                couponCode={item.code}
                id={`history-copy-${i}`}
                className="coupon-history-copy-btn"
                label="Copy"
                successLabel="Copied!"
              />
            )}
          </div>
        ))}
      </div>

      {/* Historical Timeline */}
      {expired.length > 0 && (
        <div className="coupon-history-section" style={{ marginTop: 20 }}>
          <div className="coupon-history-section-title coupon-history-expired-title">
            <span className="coupon-history-dot coupon-history-dot-expired" />
            Historical Offer Timeline
          </div>
          <div className="coupon-history-timeline">
            {expired.map((item, i) => (
              <div key={i} className="coupon-history-timeline-row">
                <div className="coupon-history-timeline-marker" />
                <div className="coupon-history-timeline-content">
                  <div className="coupon-history-timeline-period">{item.period}</div>
                  <div className="coupon-history-timeline-detail">
                    <span className="coupon-history-expired-code">{item.code}</span>
                    <span className="coupon-history-expired-discount">{item.discount}</span>
                    <span className="coupon-history-expired-badge">Expired</span>
                  </div>
                  <div className="coupon-history-timeline-notes">{item.notes}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="coupon-history-footer">
            <p>
              <strong>What this timeline tells you:</strong> Ambassador codes remain active consistently
              throughout the year. Seasonal sales (Guru Purnima, Independence Day, Diwali, Vishwas Diwas)
              allow stacking for maximum combined savings — but the base ambassador code works year-round
              even without an active sale.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
