import Link from "next/link";
import CopyCouponButton from "../../components/CopyCouponButton";
import { getSiteData } from "../../../lib/siteData";

export const metadata = {
  title: "PW Parakram GATE 2028 & Shreshth GATE 2029 CS & IT Batch B: Fees and Coupon Code",
  description:
    "Compare Parakram GATE 2028 (Rs. 14,499) and Shreshth GATE 2029 (Rs. 18,999) + PSUs + Placement Preparation Batch B for Computer Science & IT on Physics Wallah. Starts Nov 26, 2026. Apply PW coupon code at checkout.",
  openGraph: {
    title: "PW Parakram GATE 2028 & Shreshth GATE 2029 CS & IT Batch B: Fees and Coupon Code",
    description:
      "Full breakdown of GATE Wallah Parakram 2028 and Shreshth 2029 CS & IT + Placement Batch B starting November 26, 2026, with verified PW coupon code savings.",
    url: "https://www.coupondaily.in/blog/pw-parakram-shreshth-gate-cs-it-2028-2029",
    siteName: "CouponDaily",
    type: "article",
    images: [
      {
        url: "https://www.coupondaily.in/og-image.png",
        width: 1200,
        height: 630,
        alt: "PW Parakram GATE 2028 and Shreshth GATE 2029 CS IT Batch B Coupon Code",
      },
    ],
    locale: "en_IN",
  },
  alternates: {
    canonical: "https://www.coupondaily.in/blog/pw-parakram-shreshth-gate-cs-it-2028-2029",
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting",
      "@id": "https://www.coupondaily.in/blog/pw-parakram-shreshth-gate-cs-it-2028-2029#article",
      headline: "PW Parakram GATE 2028 & Shreshth GATE 2029 CS & IT Batch B: Fees and Coupon Code",
      image: "https://www.coupondaily.in/og-image.png",
      url: "https://www.coupondaily.in/blog/pw-parakram-shreshth-gate-cs-it-2028-2029",
      datePublished: "2026-11-25",
      dateModified: "2026-11-25T16:00:00.000Z",
      author: {
        "@type": "Person",
        name: "Priyanshu Shekhar",
        url: "https://www.coupondaily.in/about",
        jobTitle: "an Official PW Campus Ambassador",
        affiliation: {
          "@type": "Organization",
          name: "Physics Wallah",
          url: "https://pw.live",
        },
      },
      publisher: {
        "@type": "Organization",
        name: "CouponDaily",
        url: "https://www.coupondaily.in",
        logo: {
          "@type": "ImageObject",
          url: "https://www.coupondaily.in/og-image.png",
        },
      },
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.coupondaily.in/blog/pw-parakram-shreshth-gate-cs-it-2028-2029",
      },
      isPartOf: { "@id": "https://www.coupondaily.in/#website" },
      inLanguage: "en-IN",
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.coupondaily.in/blog/pw-parakram-shreshth-gate-cs-it-2028-2029#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.coupondaily.in" },
        { "@type": "ListItem", position: 2, name: "Blog", item: "https://www.coupondaily.in/blog" },
        {
          "@type": "ListItem",
          position: 3,
          name: "Parakram & Shreshth GATE CS & IT Batch B",
          item: "https://www.coupondaily.in/blog/pw-parakram-shreshth-gate-cs-it-2028-2029",
        },
      ],
    },
  ],
};

export default async function GateCsItBatchBPage() {
  const data = await getSiteData();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <div className="blog-article-page">
        <header className="blog-article-header">
          <div className="container">
            <div className="blog-article-tag">GATE CS &amp; IT</div>
            <h1 className="blog-article-h1">
              Parakram GATE 2028 &amp; Shreshth GATE 2029 CS &amp; IT Batch B: Complete Guide and Coupon Code
            </h1>
            <div className="blog-article-meta">
              <span>By Priyanshu Shekhar</span>
              <span>November 25, 2026</span>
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
            <span style={{ color: "var(--text-primary)", fontWeight: 600 }}>GATE CS &amp; IT 2028 &amp; 2029 Batch B</span>
          </nav>

          <article className="blog-article-body">
            <div className="blog-coupon-box">
              <div className="blog-coupon-box-code">{data.codes.universal}</div>
              <div className="blog-coupon-box-label">
                Use this PW coupon code on Parakram GATE 2028 or Shreshth GATE 2029 CS &amp; IT Batch B for Rs. 500 instant extra savings
              </div>
              <div style={{ marginTop: 12 }}>
                <CopyCouponButton
                  couponCode={data.codes.universal}
                  id="blog-gate-cs-it-copy"
                  className="btn-primary"
                />
              </div>
            </div>

            <p>
              GATE Wallah has launched Batch B of its flagship Computer Science and IT programs: <strong>Parakram GATE 2028 + PSUs + Placement Preparation</strong> and <strong>Shreshth GATE 2029 + PSUs + Placement Preparation</strong>. Both start on <strong>26th November 2026</strong> in Hinglish. Notice that unlike Civil, Mechanical, Electrical, and Electronics, the CS &amp; IT batches focus on GATE, PSU recruitment, and software placement preparation rather than UPSC ESE (which does not have a CS paper).
            </p>

            <h2>Parakram 2028 vs Shreshth 2029 (CS &amp; IT Batch B) Pricing</h2>
            <div style={{ overflowX: "auto", marginBottom: 16 }}>
              <table
                style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}
                aria-label="GATE CS and IT Batch B comparison table"
              >
                <thead>
                  <tr style={{ background: "var(--pw-yellow-light)", borderBottom: "2px solid var(--pw-yellow)" }}>
                    <th style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: "var(--text-primary)" }}>Batch Name</th>
                    <th style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: "var(--text-primary)" }}>Target Exam</th>
                    <th style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: "var(--text-primary)" }}>Starts</th>
                    <th style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: "var(--text-primary)" }}>Offer Price</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      name: "Parakram GATE 2028 + PSUs + Placement Batch B",
                      target: "GATE 2028 (CS & IT)",
                      starts: "26th Nov 2026",
                      price: "Rs. 14,499 (was Rs. 23,999 - 40% OFF)",
                    },
                    {
                      name: "Shreshth GATE 2029 + PSUs + Placement Batch B",
                      target: "GATE 2029 (CS & IT)",
                      starts: "26th Nov 2026",
                      price: "Rs. 18,999 (was Rs. 31,999 - 41% OFF)",
                    },
                  ].map((row, i) => (
                    <tr
                      key={i}
                      style={{
                        borderBottom: "1px solid var(--border)",
                        background: i % 2 === 0 ? "var(--bg-white)" : "var(--bg-light)",
                      }}
                    >
                      <td style={{ padding: "10px 14px", color: "var(--text-primary)", fontWeight: 600 }}>{row.name}</td>
                      <td style={{ padding: "10px 14px", color: "var(--text-secondary)" }}>{row.target}</td>
                      <td style={{ padding: "10px 14px", color: "var(--text-secondary)" }}>{row.starts}</td>
                      <td style={{ padding: "10px 14px", color: "var(--success)", fontWeight: 700 }}>{row.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              Both batches are priced above Rs. 4,999, so applying the ambassador coupon code <strong>{data.codes.universal}</strong> gives you the highest flat tier reduction (Rs. 500 off) on top of the current 40% to 41% platform discount.
            </p>

            <h2>What Is Included in Both CS &amp; IT Batches</h2>
            <p>
              Whether you pick Parakram 2028 or Shreshth 2029, the academic toolkit and delivery format follow the same GATE Wallah structure:
            </p>
            <ul>
              <li>
                <strong>Complete Technical &amp; Non-Tech Syllabus:</strong> Full coverage of core CS/IT subjects (Algorithms, Data Structures, OS, DBMS, Computer Networks, TOC, Compiler Design, Digital Logic, COA, Discrete Math) plus Engineering Mathematics and General Aptitude.
              </li>
              <li>
                <strong>Placement &amp; PSU Orientation:</strong> Dedicated modules and problem-solving sessions aimed at campus software interviews and PSU technical rounds alongside GATE preparation.
              </li>
              <li>
                <strong>Live + Recorded Access:</strong> Scheduled live classes (Monday to Friday/Saturday) with unlimited recorded playback so you can manage college labs and exams without falling behind.
              </li>
              <li>
                <strong>MCQ, MSQ &amp; NAT Practice:</strong> Daily Practice Problems (DPPs) with text and video solutions, chapter-wise Previous Year Questions (PYQs), and All-India Test Series (AITS) aligned with the latest IIT/IISc GATE pattern.
              </li>
              <li>
                <strong>Doubt Engine &amp; Lecture Planners:</strong> Dedicated doubt resolution portal and subject-wise trackers uploaded in the batch notice section.
              </li>
            </ul>

            <h2>Parakram 2028 vs Shreshth 2029: Which One Fits You?</h2>
            <p>
              The syllabus is identical, so the choice comes down strictly to your graduation timeline and current semester:
            </p>
            <ul>
              <li>
                <strong>Choose Parakram GATE 2028 (Rs. 14,499)</strong> if you are currently in your 2nd or 3rd year (or a graduate) targeting the <strong>GATE 2028</strong> exam cycle. The pacing spans roughly 14 to 15 months, balancing core subjects and revision efficiently before February 2028.
              </li>
              <li>
                <strong>Choose Shreshth GATE 2029 (Rs. 18,999)</strong> if you are in your 1st or early 2nd year of B.Tech/BE and want a multi-year foundation leading into <strong>GATE 2029</strong>. You get extended validity, foundation builder classes for early-semester topics, and more breathing room alongside college CGPA maintenance.
              </li>
            </ul>

            <h2>How to Apply the PW Coupon Code at Checkout</h2>
            <ol>
              <li>Visit pw.live or open the PW app and go to the GATE Wallah (CS &amp; IT) section.</li>
              <li>Select either Parakram GATE 2028 Batch B or Shreshth GATE 2029 Batch B and click Buy Now.</li>
              <li>In the Apply Coupon box on the payment summary screen, enter <strong>{data.codes.universal}</strong> and click Apply.</li>
              <li>Your additional Rs. 500 discount will be deducted from the Rs. 14,499 or Rs. 18,999 offer price.</li>
            </ol>

            <div style={{ marginTop: 24, padding: "16px 20px", background: "var(--bg-light)", borderRadius: 8, borderLeft: "4px solid var(--pw-yellow)" }}>
              <p style={{ margin: 0, fontSize: 14, color: "var(--text-secondary)" }}>
                For all GATE Wallah batches, test series discounts, and eligibility rules, visit the{" "}
                <Link href="/pw-gate-coupon-code" style={{ color: "var(--link)", fontWeight: 600 }}>
                  PW GATE Coupon Code
                </Link>{" "}
                page.
              </p>
            </div>

            <div style={{ marginTop: 32, display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link href="/coupons" className="btn-primary">
                View All Coupon Codes
              </Link>
              <a
                href="https://wa.me/message/MU75BTWC3XWUK1"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                Ask on WhatsApp
              </a>
            </div>

            <div style={{ marginTop: 32, paddingTop: 24, borderTop: "1px solid var(--border)" }}>
              <p style={{ fontSize: 13, color: "var(--text-muted)" }}>
                Last updated: November 25, 2026. Written by Priyanshu Shekhar, Official PW Campus Ambassador, IIT Patna.
              </p>
            </div>
          </article>
        </div>
      </div>
    </>
  );
}
