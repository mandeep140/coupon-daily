import Link from "next/link";
import CopyCouponButton from "../../components/CopyCouponButton";
import { getSiteData } from "../../../lib/siteData";

export const metadata = {
  title: "PW Upcoming Sales & Events Calendar 2027: Year-End, Republic Day & Vishwas Diwas",
  description:
    "Track all upcoming Physics Wallah sales and academic events for December 2026 and 2027: Year-End Sale, Republic Day Offer, Vishwas Diwas 2027, Guru Purnima, and Diwali Sale plus verified coupon stacking.",
  openGraph: {
    title: "PW Upcoming Sales & Events Calendar 2027: Year-End, Republic Day & Vishwas Diwas",
    description:
      "Full 2027 Physics Wallah sale calendar with expected dates, batch launches, and verified ambassador coupon stacking rules.",
    url: "https://www.coupondaily.in/blog/pw-upcoming-sales-events-calendar-2027",
    siteName: "CouponDaily",
    type: "article",
    images: [{ url: "https://www.coupondaily.in/og-image.png", width: 1200, height: 630, alt: "PW Upcoming Sales 2027" }],
    locale: "en_IN",
  },
  alternates: {
    canonical: "https://www.coupondaily.in/blog/pw-upcoming-sales-events-calendar-2027",
  },
};

function buildJsonLd(code) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": "https://www.coupondaily.in/blog/pw-upcoming-sales-events-calendar-2027#article",
        headline: "PW Upcoming Sales & Events Calendar 2027: Year-End, Republic Day & Vishwas Diwas",
        image: "https://www.coupondaily.in/og-image.png",
        url: "https://www.coupondaily.in/blog/pw-upcoming-sales-events-calendar-2027",
        datePublished: "2026-12-07",
        dateModified: "2026-12-07T06:00:00.000Z",
        author: { "@id": "https://www.coupondaily.in/#person" },
        publisher: { "@id": "https://www.coupondaily.in/#organization" },
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": "https://www.coupondaily.in/blog/pw-upcoming-sales-events-calendar-2027",
        },
        isPartOf: { "@id": "https://www.coupondaily.in/#website" },
        inLanguage: "en-IN",
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.coupondaily.in/blog/pw-upcoming-sales-events-calendar-2027#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.coupondaily.in" },
          { "@type": "ListItem", position: 2, name: "Blog", item: "https://www.coupondaily.in/blog" },
          {
            "@type": "ListItem",
            position: 3,
            name: "PW Upcoming Sales & Events 2027",
            item: "https://www.coupondaily.in/blog/pw-upcoming-sales-events-calendar-2027",
          },
        ],
      },
    ],
  };
}

export default async function UpcomingSales2027Page() {
  const data = await getSiteData();
  const code = data.codes.universal;
  const jsonLd = buildJsonLd(code);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="blog-article-page">
        <header className="blog-article-header">
          <div className="container">
            <div className="blog-article-tag">2027 Sale Calendar</div>
            <h1 className="blog-article-h1">
              PW Upcoming Sales &amp; Events 2027: Year-End Sale, Republic Day &amp; Vishwas Diwas Guide
            </h1>
            <div className="blog-article-meta">
              <span>By Priyanshu Shekhar</span>
              <span>December 7, 2026</span>
              <span>6 min read</span>
            </div>
          </div>
        </header>

        <div className="container">
          <nav aria-label="Breadcrumb" style={{ marginBottom: 16, fontSize: 13, color: "var(--text-secondary)" }}>
            <Link href="/" style={{ color: "var(--text-secondary)", textDecoration: "none" }}>Home</Link>
            <span style={{ margin: "0 6px" }}>/</span>
            <Link href="/blog" style={{ color: "var(--text-secondary)", textDecoration: "none" }}>Blog</Link>
            <span style={{ margin: "0 6px" }}>/</span>
            <span style={{ color: "var(--text-primary)", fontWeight: 600 }}>Upcoming PW Sales 2027</span>
          </nav>

          <article className="blog-article-body">
            <div className="blog-coupon-box">
              <div className="blog-coupon-box-code">{code}</div>
              <div className="blog-coupon-box-label">
                Use this verified PW Campus Ambassador code year-round and during upcoming sales for Rs. 150 to Rs. 500 extra off
              </div>
              <div style={{ marginTop: 12 }}>
                <CopyCouponButton couponCode={code} id="blog-upcoming-sales-2027-copy" className="btn-primary" />
              </div>
            </div>

            <p>
              With December 2026 underway, students preparing for 2027 Boards, JEE, NEET, GATE, UPSC, and Government exams often ask when the next Physics Wallah price drop is coming. Here is the realistic PW upcoming sales and academic events schedule from late December 2026 through 2027, along with how ambassador coupon stacking works during each window.
            </p>

            <h2>PW Upcoming Sales &amp; Events Calendar (Dec 2026 - 2027)</h2>
            <div style={{ overflowX: "auto", marginBottom: 16 }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }} aria-label="PW Upcoming Sales Calendar 2027">
                <thead>
                  <tr style={{ background: "var(--pw-yellow-light)", borderBottom: "2px solid var(--pw-yellow)" }}>
                    <th style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700 }}>Event / Sale</th>
                    <th style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700 }}>Expected Window</th>
                    <th style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700 }}>Key Batches &amp; Focus</th>
                    <th style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700 }}>Coupon Stacking</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      event: "PW Year-End & New Year Sale",
                      window: "Late Dec 2026 - Jan 1, 2027",
                      focus: "Board Fast-Track, JEE/NEET Reality Check, GATE Rank Booster, Early 2027-28 batches",
                      stack: `Yes (${code} / ${data.codes.testSeries})`,
                    },
                    {
                      event: "PW Republic Day Offer",
                      window: "January 24 - 28, 2027",
                      focus: "SSC, Banking, Railway Mahapacks, UPSC OnlyIAS, Vidyapeeth early admissions",
                      stack: `Yes (${code})`,
                    },
                    {
                      event: "PW Vishwas Diwas 2027",
                      window: "Feb 28 - Mid March 2027",
                      focus: "Main 2027-28 launch: Arjuna, Lakshya, Yakeen, Prayas, Udaan, Neev, Infinity Pro",
                      stack: `Yes (${code} / ${data.codes.jee})`,
                    },
                    {
                      event: "PW Guru Purnima Sale",
                      window: "July 2027",
                      focus: "GATE, UPSC, IIT JAM, MBA & mid-year dropper batches",
                      stack: `Yes (${code})`,
                    },
                    {
                      event: "Independence Day & Diwali Sales",
                      window: "Aug & Oct-Nov 2027",
                      focus: "Crash courses, test series passes, and 2028-29 foundation batches",
                      stack: `Yes (${code})`,
                    },
                  ].map((row, i) => (
                    <tr key={i} style={{ borderBottom: "1px solid var(--border)", background: i % 2 === 0 ? "var(--bg-white)" : "var(--bg-light)" }}>
                      <td style={{ padding: "10px 14px", fontWeight: 600 }}>{row.event}</td>
                      <td style={{ padding: "10px 14px", color: "var(--text-secondary)" }}>{row.window}</td>
                      <td style={{ padding: "10px 14px", color: "var(--text-secondary)" }}>{row.focus}</td>
                      <td style={{ padding: "10px 14px", color: "var(--success)", fontWeight: 700 }}>{row.stack}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2>1. PW Year-End &amp; New Year Sale (Late Dec 2026 - Jan 1, 2027)</h2>
            <p>
              Right before January exams, Physics Wallah focuses on short-term revision and test-series packages alongside early-bird 2027-2028 registrations. Expect promotional pricing on Class 10 and Class 12 Board revision batches, JEE Main Session 1 mocks, and GATE 2027 Rank Improvement batches.
            </p>

            <h2>2. PW Republic Day Offer (Late January 2027)</h2>
            <p>
              In late January, PW typically runs Republic Day discounts across Government exam Mahapacks (SSC, Banking, Railway), UPSC OnlyIAS foundation batches, and early classroom seat bookings for Vidyapeeth centers starting in March.
            </p>

            <h2>3. PW Vishwas Diwas 2027 (Late Feb - Mid March 2027)</h2>
            <p>
              Vishwas Diwas is PW&apos;s biggest annual academic festival, launching flagship full-year batches (Arjuna, Lakshya, Yakeen, Prayas, Udaan, Neev) at introductory prices. See our{" "}
              <Link href="/pw-vishwas-diwas-coupon-code" style={{ color: "var(--link)", fontWeight: 600 }}>
                PW Vishwas Diwas 2027 Coupon Code
              </Link>{" "}
              page for full stacking details.
            </p>

            <h2>Should You Wait for a Sale or Enroll Now?</h2>
            <p>
              If your exam is in January, February, or March 2027 (JEE Session 1, GATE 2027, or Class 10/12 Boards), waiting a month to save an extra Rs. 200 hurts your syllabus timeline far more than it helps your wallet. Ambassador code <strong>{code}</strong> is active every day, so you can enroll whenever your preparation requires it.
            </p>

            <div style={{ marginTop: 32, display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link href="/pw-vishwas-diwas-coupon-code" className="btn-primary">PW Vishwas Diwas Guide</Link>
              <Link href="/coupons" className="btn-secondary">View All Coupon Codes</Link>
            </div>

            <div style={{ marginTop: 32, paddingTop: 24, borderTop: "1px solid var(--border)" }}>
              <p style={{ fontSize: 13, color: "var(--text-muted)" }}>
                Last updated: December 7, 2026. Written by Priyanshu Shekhar, Official PW Campus Ambassador, IIT Patna.
              </p>
            </div>
          </article>
        </div>
      </div>
    </>
  );
}
