import data from "../../public/data/coupons.json";
import CourseTabsGrid from "./CourseTabsGrid";

const { batches } = data;

export default function CoursesContent() {
  return (
    <div style={{ paddingBottom: 80 }}>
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
