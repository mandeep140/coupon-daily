import Link from "next/link";
import data from "../../public/data/coupons.json";

/**
 * Static CTA linking to a Google Form for collecting real user reviews.
 * No database, no API, no server-side storage — just an outbound link.
 * The form URL is sourced from coupons.json so it can be updated in one place.
 */
export default function ReviewCollectionCTA() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 16,
        padding: "16px 20px",
        background: "var(--bg-light)",
        border: "1px solid var(--border)",
        borderRadius: 10,
        flexWrap: "wrap",
      }}
    >
      <div>
        <div style={{ fontSize: 15, fontWeight: 700, color: "var(--text-primary)", marginBottom: 2 }}>
          Did this code work for you?
        </div>
        <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>
          Share your experience — it helps other students trust the code before enrolling.
        </div>
      </div>
      <a
        href={data.reviewFormUrl}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          padding: "10px 20px",
          background: "var(--pw-blue)",
          color: "#fff",
          borderRadius: 8,
          fontSize: 14,
          fontWeight: 600,
          textDecoration: "none",
          whiteSpace: "nowrap",
          flexShrink: 0,
        }}
      >
        Tell us →
      </a>
    </div>
  );
}
