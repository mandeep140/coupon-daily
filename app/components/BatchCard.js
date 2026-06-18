export default function BatchCard({ batch }) {
  const savings = batch.originalPrice - batch.discountedPrice;

  return (
    <article
      className="card course-card"
      style={{ padding: 20 }}
      itemScope
      itemType="https://schema.org/Course"
    >

      <div style={{ marginBottom: 12 }}>
        <span className={`badge badge-${batch.badgeColor}`}>{batch.badge}</span>
      </div>

      <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 4 }} itemProp="name">
        {batch.name}
      </h3>
      <p style={{ fontSize: 13, color: "var(--text-secondary)", marginBottom: 16 }}>
        {batch.subtitle}
      </p>


      <ul style={{ listStyle: "none", marginBottom: 16 }}>
        {batch.features.map((f, i) => (
          <li
            key={i}
            style={{
              fontSize: 14,
              color: "var(--text-secondary)",
              padding: "4px 0",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <span style={{ color: "var(--success)", fontWeight: 700, flexShrink: 0 }}>✓</span>
            {f}
          </li>
        ))}
      </ul>


      <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 16 }}>
        <span style={{ fontSize: 20, fontWeight: 700, color: "var(--text-primary)" }} itemProp="price">
          ₹{batch.discountedPrice.toLocaleString("en-IN")}
        </span>
        <span style={{ fontSize: 14, color: "var(--text-muted)", textDecoration: "line-through" }}>
          ₹{batch.originalPrice.toLocaleString("en-IN")}
        </span>
        <span style={{ fontSize: 13, color: "var(--success)", fontWeight: 600 }}>
          Save ₹{savings}
        </span>
      </div>

      <a
        href={batch.pwUrl}
        target="_blank"
        rel="noopener noreferrer"
        id={`batch-${batch.id}`}
        className="btn-primary"
        style={{ width: "100%", fontSize: 14, display: "flex", alignItems: "center", justifyContent: "center" }}
        aria-label={`View ${batch.name} batch on PW`}
      >
        View Details
      </a>
    </article>
  );
}
