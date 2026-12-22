import Link from "next/link";
import { getSiteData } from "../../lib/siteData";
import CourseTabsGrid from "./CourseTabsGrid";

export default async function CoursesContent() {
  const { batches } = await getSiteData();
  return (
    <div style={{ paddingBottom: 80 }}>
      <div style={{ padding: "10px 0", borderBottom: "1px solid var(--border)" }}>
        <div className="container">
          <nav aria-label="Breadcrumb" style={{ fontSize: 13, color: "var(--text-muted)" }}>
            <Link href="/" style={{ color: "var(--text-muted)", textDecoration: "none" }}>Home</Link>
            <span style={{ margin: "0 6px" }}>›</span>
            <span style={{ color: "var(--text-secondary)" }}>PW Courses</span>
          </nav>
        </div>
      </div>

      <section style={{ padding: "24px 0 16px" }}>
        <div className="container">
          <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 8 }}>Top PW Courses</h1>
          <p style={{ fontSize: 14, color: "var(--text-secondary)", marginBottom: 20 }}>
            Explore the best PW courses with exclusive discounts.
          </p>
        </div>
      </section>

      <CourseTabsGrid batches={batches} />
    </div>
  );
}
