/**
 * EditorialInsightsBox — Genuine editorial insights section.
 * Content must be unique per page and feel like first-hand experience.
 */
export default function EditorialInsightsBox({ title = "From Our Editorial Team", insights = [] }) {
  if (!insights || insights.length === 0) return null;

  return (
    <div className="editorial-box">
      <div className="editorial-box-header">
        <span className="editorial-box-label">{title}</span>
      </div>
      <div className="editorial-box-body">
        {insights.map((item, i) => (
          <div key={i} className="editorial-insight-item">
            <div className="editorial-insight-content">
              {item.heading && (
                <div className="editorial-insight-heading">{item.heading}</div>
              )}
              <div className="editorial-insight-body">{item.body}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
