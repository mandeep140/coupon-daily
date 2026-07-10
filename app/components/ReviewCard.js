export default function ReviewCard({ review }) {
  const formattedDate = review.date
    ? new Date(review.date).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : null;

  return (
    <article
      className="card"
      style={{ padding: 20 }}
      aria-label={`Review by ${review.name}`}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          marginBottom: 12,
        }}
      >
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: "50%",
            background: "var(--pw-yellow-light)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: 700,
            fontSize: 15,
            color: "var(--text-primary)",
            flexShrink: 0,
          }}
          aria-hidden="true"
        >
          {review.avatar}
        </div>

        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 700, fontSize: 15 }}>
            {review.name}
          </div>

          <div
            className="stars"
            style={{ fontSize: 13 }}
            aria-label={`${review.rating} out of 5 stars`}
          >
            {"★".repeat(review.rating)}
            {"☆".repeat(5 - review.rating)}
          </div>
        </div>

        <span
          style={{
            background: "var(--success-light)",
            color: "var(--success)",
            padding: "4px 10px",
            borderRadius: 100,
            fontSize: 12,
            fontWeight: 600,
          }}
        >
          Saved {review.saved}
        </span>
      </div>

      <p
        style={{
          fontSize: 14,
          color: "var(--text-secondary)",
          lineHeight: 1.7,
          marginBottom: 8,
        }}
      >
        &ldquo;{review.review}&rdquo;
      </p>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 4 }}>
        <p
          style={{
            fontSize: 13,
            color: "var(--text-muted)",
          }}
        >
          {review.course}
        </p>
        {formattedDate && (
          <time dateTime={review.date} style={{ fontSize: 12, color: "var(--text-muted)" }}>
            {formattedDate}
          </time>
        )}
      </div>
    </article>
  );
}