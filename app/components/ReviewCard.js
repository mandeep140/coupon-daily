export default function ReviewCard({ review }) {
  return (
    <article
      className="card"
      style={{ padding: 20 }}
      itemScope
      itemType="https://schema.org/Review"
    >
      <div
        itemProp="itemReviewed"
        itemScope
        itemType="https://schema.org/Organization"
      >
        <meta itemProp="name" content="PW with Priyanshu" />
        <meta itemProp="url" content="https://www.coupondaily.in" />
      </div>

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
          <div
            itemProp="author"
            itemScope
            itemType="https://schema.org/Person"
            style={{ fontWeight: 700, fontSize: 15 }}
          >
            <span itemProp="name">{review.name}</span>
          </div>

          <div
            itemProp="reviewRating"
            itemScope
            itemType="https://schema.org/Rating"
            className="stars"
            style={{ fontSize: 13 }}
          >
            <meta itemProp="ratingValue" content={String(review.rating)} />
            <meta itemProp="bestRating" content="5" />
            {"★".repeat(review.rating)}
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
        itemProp="reviewBody"
        style={{
          fontSize: 14,
          color: "var(--text-secondary)",
          lineHeight: 1.7,
          marginBottom: 8,
        }}
      >
        &ldquo;{review.review}&rdquo;
      </p>

      <p
        style={{
          fontSize: 13,
          color: "var(--text-muted)",
        }}
      >
        {review.course}
      </p>
    </article>
  );
}