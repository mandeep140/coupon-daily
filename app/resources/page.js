import Link from "next/link";
import data from "../../public/data/coupons.json";

const { freeResources, ambassador } = data;

export const metadata = {
  title: "Free Study Resources – JEE, NEET, GATE Notes, PYQs & Exam Updates | CouponDaily",
  description:
    "Access free study resources by Priyanshu, India's #1 PW Campus Ambassador from IIT Patna – chapter-wise notes, previous year question papers, study planners, exam updates, and topper interviews for JEE, NEET, GATE & UPSC.",
  keywords: [
    "JEE study notes",
    "NEET PYQ papers",
    "GATE study material",
    "free JEE resources",
    "free NEET resources",
    "study planner JEE",
    "PW study material",
    "topper interviews JEE",
    "exam updates 2026",
  ],
  alternates: {
    canonical: "https://www.coupondaily.in/resources",
  },
  openGraph: {
    title: "Free Study Resources – JEE, NEET, GATE | CouponDaily",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Free Study Resources by Priyanshu – India's #1 PW Campus Ambassador",
      },
    ],
    description:
      "Free study resources by Priyanshu, India's #1 PW Campus Ambassador from IIT Patna – notes, PYQs, exam updates & more.",
    url: "https://www.coupondaily.in/resources",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.coupondaily.in/resources#webpage",
      url: "https://www.coupondaily.in/resources",
      name: "Free Study Resources – JEE, NEET, GATE Notes & PYQs",
      description: "Free study resources by Priyanshu, India's #1 PW Campus Ambassador from IIT Patna.",
      isPartOf: { "@id": "https://www.coupondaily.in/#website" },
      author: { "@id": "https://www.coupondaily.in/#person" },
      inLanguage: "en-IN",
      datePublished: "2024-01-01",
      dateModified: new Date().toISOString().split("T")[0],
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.coupondaily.in/resources#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.coupondaily.in" },
        { "@type": "ListItem", position: 2, name: "Student Resources", item: "https://www.coupondaily.in/resources" },
      ],
    },
  ],
};

export default function ResourcesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div style={{ paddingBottom: 80 }}>
        {/* Breadcrumb */}
        <div style={{ padding: "12px 0 0", borderBottom: "1px solid var(--border)" }}>
          <div className="container">
            <nav aria-label="Breadcrumb" style={{ fontSize: 13, color: "var(--text-muted)" }}>
              <Link href="/" style={{ color: "var(--text-muted)", textDecoration: "none" }}>Home</Link>
              <span style={{ margin: "0 6px" }}>›</span>
              <span style={{ color: "var(--text-secondary)" }}>Student Resources</span>
            </nav>
          </div>
        </div>

        <section style={{ padding: "24px 0 40px" }}>
          <div className="container">
            <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 8 }}>
              Free Study Resources for JEE, NEET, GATE &amp; UPSC
            </h1>
            <p style={{ fontSize: 14, color: "var(--text-secondary)", marginBottom: 24 }}>
              Free resources to help you prepare better for JEE, NEET, GATE, UPSC &amp; more.
            </p>

            <div className="card" style={{ padding: 0, overflow: "hidden" }}>
              {freeResources.map((res, i) => (
                <a
                  key={res.id}
                  href={ambassador.social.whatsapp}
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
                Get Resources on WhatsApp
              </h2>
              <p style={{ fontSize: 14, color: "var(--text-secondary)", marginBottom: 20 }}>
                Get all resources, PW coupon code updates, and study guidance directly on WhatsApp.
              </p>
              <a
                href={ambassador.social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                id="resources-whatsapp"
                className="btn-whatsapp"
                style={{ display: "inline-flex" }}
              >
                💬 Chat on WhatsApp
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
