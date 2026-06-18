import data from "../../public/data/coupons.json";

const { freeResources, ambassador } = data;

export const metadata = {
  title: "Free Study Resources – Notes, PYQs, Exam Updates & More",
  description:
    "Access free study resources by Priyanshu PW Ambassador – chapter-wise notes, previous year question papers, study planners, exam updates, and topper interviews for JEE & NEET.",
  keywords: [
    "JEE study notes",
    "NEET PYQ papers",
    "free JEE resources",
    "free NEET resources",
    "study planner JEE",
    "PW study material",
    "topper interviews JEE",
    "exam updates 2026",
  ],
  alternates: {
    canonical: "https://priyanshu-pw.vercel.app/resources",
  },
  openGraph: {
    title: "Free Study Resources – JEE & NEET | Priyanshu PW",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "Priyanshu – India's #1 PW Brand Ambassador",
      }
    ],
    description:
      "Free study resources by Priyanshu – notes, PYQs, exam updates & more. Join Telegram for instant access.",
    url: "https://priyanshu-pw.vercel.app/resources",
  },
};

export default function ResourcesPage() {
  return (
    <div style={{ paddingBottom: 80 }}>
      <section style={{ padding: "24px 0 40px" }}>
        <div className="container">
          <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 8 }}>Student Resources</h1>
          <p style={{ fontSize: 14, color: "var(--text-secondary)", marginBottom: 24 }}>
            Free resources to help you prepare better.
          </p>

          <div className="card" style={{ padding: 0, overflow: "hidden" }}>
            {freeResources.map((res, i) => (
              <a
                key={res.id}
                href={ambassador.social.telegram}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "18px 20px",
                  borderBottom: i < freeResources.length - 1 ? "1px solid var(--border)" : "none",
                  textDecoration: "none",
                  color: "var(--text-primary)",
                }}
                aria-label={`${res.title} – ${res.description}`}
              >
                <div>
                  <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 2 }}>{res.title}</div>
                  <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>{res.description}</div>
                </div>
                <span style={{ color: "var(--text-muted)", fontSize: 18, flexShrink: 0, marginLeft: 16 }}>→</span>
              </a>
            ))}
          </div>


          <div
            className="card"
            style={{ padding: 24, marginTop: 24, textAlign: "center" }}
          >
            <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>
              Join Telegram for Instant Access
            </h2>
            <p style={{ fontSize: 14, color: "var(--text-secondary)", marginBottom: 20 }}>
              Get all resources, coupon updates, and study guidance in one place.
            </p>
            <a
              href={ambassador.social.telegram}
              target="_blank"
              rel="noopener noreferrer"
              id="resources-telegram"
              className="btn-primary"
              style={{ display: "inline-flex" }}
            >
              Join Telegram Channel
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
