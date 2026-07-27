import Link from "next/link";

/**
 * Reusable Breadcrumb component.
 * @param {Array} items - [{label, href}] — last item has no href (current page).
 */
export default function Breadcrumb({ items = [] }) {
  return (
    <div style={{ padding: "10px 0", borderBottom: "1px solid var(--border)" }}>
      <div className="container">
        <nav aria-label="Breadcrumb" style={{ fontSize: 13, color: "var(--text-muted)" }}>
          {items.map((item, i) => {
            const isLast = i === items.length - 1;
            return (
              <span key={i}>
                {i > 0 && <span style={{ margin: "0 6px", opacity: 0.6 }}>›</span>}
                {isLast || !item.href ? (
                  <span style={{ color: "var(--text-secondary)", fontWeight: isLast ? 500 : 400 }}>
                    {item.label}
                  </span>
                ) : (
                  <Link
                    href={item.href}
                    style={{ color: "var(--text-muted)", textDecoration: "none" }}
                  >
                    {item.label}
                  </Link>
                )}
              </span>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
