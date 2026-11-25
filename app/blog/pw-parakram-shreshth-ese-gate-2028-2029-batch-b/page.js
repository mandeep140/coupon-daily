import Link from "next/link";
import CopyCouponButton from "../../components/CopyCouponButton";
import { getSiteData } from "../../../lib/siteData";

export const metadata = {
  title: "PW Parakram 2028 & Shreshth 2029 ESE + GATE + PSUs Batch B: Civil, ME, EC, EE Guide",
  description:
    "All details on PW Parakram 2028 (Rs. 14,499) and Shreshth 2029 (Rs. 18,999) ESE + GATE + PSUs Batch B for Civil, Mechanical, Electronics, and Electrical. Check start dates (Nov 23 & Nov 26, 2026) and apply PW coupon code.",
  openGraph: {
    title: "PW Parakram 2028 & Shreshth 2029 ESE + GATE + PSUs Batch B: Civil, ME, EC, EE Guide",
    description:
      "Complete guide to Parakram 2028 and Shreshth 2029 ESE + GATE + PSUs Batch B across Civil, Mechanical, Electronics, and Electrical branches with verified PW coupon code savings.",
    url: "https://www.coupondaily.in/blog/pw-parakram-shreshth-ese-gate-2028-2029-batch-b",
    siteName: "CouponDaily",
    type: "article",
    images: [
      {
        url: "https://www.coupondaily.in/og-image.png",
        width: 1200,
        height: 630,
        alt: "PW Parakram 2028 and Shreshth 2029 ESE GATE PSUs Batch B Coupon Code",
      },
    ],
    locale: "en_IN",
  },
  alternates: {
    canonical: "https://www.coupondaily.in/blog/pw-parakram-shreshth-ese-gate-2028-2029-batch-b",
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting",
      "@id": "https://www.coupondaily.in/blog/pw-parakram-shreshth-ese-gate-2028-2029-batch-b#article",
      headline: "PW Parakram 2028 & Shreshth 2029 ESE + GATE + PSUs Batch B: Civil, ME, EC, EE Guide",
      image: "https://www.coupondaily.in/og-image.png",
      url: "https://www.coupondaily.in/blog/pw-parakram-shreshth-ese-gate-2028-2029-batch-b",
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
        "@id": "https://www.coupondaily.in/blog/pw-parakram-shreshth-ese-gate-2028-2029-batch-b",
      },
      isPartOf: { "@id": "https://www.coupondaily.in/#website" },
      inLanguage: "en-IN",
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.coupondaily.in/blog/pw-parakram-shreshth-ese-gate-2028-2029-batch-b#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.coupondaily.in" },
        { "@type": "ListItem", position: 2, name: "Blog", item: "https://www.coupondaily.in/blog" },
        {
          "@type": "ListItem",
          position: 3,
          name: "Parakram & Shreshth ESE + GATE Batch B",
          item: "https://www.coupondaily.in/blog/pw-parakram-shreshth-ese-gate-2028-2029-batch-b",
        },
      ],
    },
  ],
};

export default async function EseGateBatchBPage() {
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
            <div className="blog-article-tag">ESE + GATE + PSUs</div>
            <h1 className="blog-article-h1">
              Parakram 2028 &amp; Shreshth 2029 ESE + GATE + PSUs Batch B: All Branches, Prices, and Coupon Code
            </h1>
            <div className="blog-article-meta">
              <span>By Priyanshu Shekhar</span>
              <span>November 25, 2026</span>
              <span>7 min read</span>
            </div>
          </div>
        </header>

        <div className="container">
          <nav aria-label="Breadcrumb" style={{ marginBottom: 16, fontSize: 13, color: "var(--text-secondary)" }}>
            <Link href="/" style={{ color: "var(--text-secondary)", textDecoration: "none" }}>Home</Link>
            <span style={{ margin: "0 6px" }}>/</span>
            <Link href="/blog" style={{ color: "var(--text-secondary)", textDecoration: "none" }}>Blog</Link>
            <span style={{ margin: "0 6px" }}>/</span>
            <span style={{ color: "var(--text-primary)", fontWeight: 600 }}>ESE + GATE 2028 &amp; 2029 Batch B</span>
          </nav>

          <article className="blog-article-body">
            <div className="blog-coupon-box">
              <div className="blog-coupon-box-code">{data.codes.universal}</div>
              <div className="blog-coupon-box-label">
                Apply this PW coupon code at checkout on any Parakram 2028 or Shreshth 2029 ESE + GATE Batch B for Rs. 500 extra savings
              </div>
              <div style={{ marginTop: 12 }}>
                <CopyCouponButton
                  couponCode={data.codes.universal}
                  id="blog-ese-gate-batch-b-copy"
                  className="btn-primary"
                />
              </div>
            </div>

            <p>
              Physics Wallah (GATE Wallah) has rolled out Batch B of its combined <strong>ESE + GATE + PSUs</strong> long-term programs across all four core engineering branches: <strong>Civil, Mechanical, Electronics (ECE), and Electrical (EE)</strong>. Every branch offers two tracks in Hinglish: <strong>Parakram 2028</strong> at Rs. 14,499 and <strong>Shreshth 2029</strong> at Rs. 18,999. Because the core structure and pricing are identical across branches, this single guide puts all eight Batch B variants side by side so you can check your branch start date and apply the coupon code without digging through separate pages.
            </p>

            <h2>Branch-Wise Schedule and Pricing (Batch B)</h2>
            <p>
              Notice the slight difference in start dates: Civil and Mechanical batches begin on <strong>23rd November 2026</strong>, while Electronics and Electrical batches begin on <strong>26th November 2026</strong>.
            </p>
            <div style={{ overflowX: "auto", marginBottom: 16 }}>
              <table
                style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}
                aria-label="ESE GATE 2028 and 2029 Batch B branch table"
              >
                <thead>
                  <tr style={{ background: "var(--pw-yellow-light)", borderBottom: "2px solid var(--pw-yellow)" }}>
                    <th style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: "var(--text-primary)" }}>Branch</th>
                    <th style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: "var(--text-primary)" }}>Parakram 2028 (Rs. 14,499)</th>
                    <th style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: "var(--text-primary)" }}>Shreshth 2029 (Rs. 18,999)</th>
                    <th style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: "var(--text-primary)" }}>Starts On</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      branch: "Civil Engineering",
                      parakram: "Parakram 2028 ESE + GATE + PSUs Batch B",
                      shreshth: "Shreshth ESE + GATE 2029 Batch B",
                      starts: "23rd Nov 2026",
                    },
                    {
                      branch: "Mechanical Engineering",
                      parakram: "Parakram 2028 ESE + GATE + PSUs Batch B",
                      shreshth: "Shreshth ESE + GATE 2029 Batch B",
                      starts: "23rd Nov 2026",
                    },
                    {
                      branch: "Electronics (ECE)",
                      parakram: "Parakram 2028 ESE + GATE + PSUs Batch B",
                      shreshth: "Shreshth ESE + GATE 2029 Batch B",
                      starts: "26th Nov 2026",
                    },
                    {
                      branch: "Electrical (EE)",
                      parakram: "Parakram 2028 ESE + GATE + PSUs Batch B",
                      shreshth: "Shreshth ESE + GATE 2029 Batch B",
                      starts: "26th Nov 2026",
                    },
                  ].map((row, i) => (
                    <tr
                      key={i}
                      style={{
                        borderBottom: "1px solid var(--border)",
                        background: i % 2 === 0 ? "var(--bg-white)" : "var(--bg-light)",
                      }}
                    >
                      <td style={{ padding: "10px 14px", color: "var(--text-primary)", fontWeight: 600 }}>{row.branch}</td>
                      <td style={{ padding: "10px 14px", color: "var(--text-secondary)" }}>{row.parakram}</td>
                      <td style={{ padding: "10px 14px", color: "var(--text-secondary)" }}>{row.shreshth}</td>
                      <td style={{ padding: "10px 14px", color: "var(--success)", fontWeight: 700 }}>{row.starts}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              <strong>Pricing summary:</strong> Every Parakram 2028 Batch B is listed at <strong>Rs. 14,499</strong> (MRP Rs. 23,999, 40% off). Every Shreshth 2029 Batch B is listed at <strong>Rs. 18,999</strong> (MRP Rs. 31,999, 41% off). Applying coupon code <strong>{data.codes.universal}</strong> at checkout takes an extra Rs. 500 off either batch.
            </p>

            <h2>How ESE + GATE + PSUs Differs from Standard GATE Batches</h2>
            <p>
              If you are from Civil, Mechanical, Electrical, or Electronics, choosing the combined ESE + GATE + PSUs track gives you broader exam coverage than a GATE-only batch:
            </p>
            <ul>
              <li>
                <strong>UPSC ESE Prelims &amp; Mains Coverage:</strong> Apart from the full GATE technical syllabus, Engineering Mathematics, and General Aptitude, these batches cover the extra theoretical topics, conventional descriptive answer-writing practice for ESE Mains, and General Studies / Engineering Aptitude required for UPSC Engineering Services (IES).
              </li>
              <li>
                <strong>PSU Recruitment Readiness:</strong> Many Maharatna and Navratna PSUs shortlist candidates via GATE scores followed by technical interviews. These batches include subject depth and interview guidance oriented toward PSU selections.
              </li>
              <li>
                <strong>Foundation &amp; Prerequisite Classes:</strong> Both tracks include introductory builder lectures so students who are still in their 2nd or 3rd year of B.Tech do not struggle with advanced derivations.
              </li>
              <li>
                <strong>Daily Practice &amp; Test Series:</strong> Live classes run in Hinglish with full recorded backups, Daily Practice Problems (DPPs) with video solutions, chapter-wise PYQs, Doubt Engine support, and All-India Mock Tests built around MCQ, MSQ, and NAT formats.
              </li>
            </ul>

            <h2>Choosing Between Parakram 2028 and Shreshth 2029</h2>
            <p>
              Faculty quality, Doubt Engine access, and study methodology remain the same across both tracks. Your target graduation year decides which batch makes sense:
            </p>
            <ul>
              <li>
                <strong>Pick Parakram 2028 (Rs. 14,499)</strong> if you are aiming for the 2028 attempt (typically 2nd/3rd year students or recent graduates). It gives you a focused multi-semester timeline running up to early 2028.
              </li>
              <li>
                <strong>Pick Shreshth 2029 (Rs. 18,999)</strong> if you are starting early (1st or 2nd year B.Tech) and targeting the 2029 exam cycle. The extra Rs. 4,500 buys you longer batch validity through early 2029 and a steadier pace alongside university semesters.
              </li>
            </ul>

            <h2>How to Apply the PW Coupon Code on Batch B</h2>
            <ol>
              <li>Open pw.live or the PW app and select the GATE / ESE category.</li>
              <li>Choose your branch (Civil, Mechanical, Electronics, or Electrical) and pick Parakram 2028 or Shreshth 2029 Batch B.</li>
              <li>Click Buy Now to reach the checkout screen.</li>
              <li>Enter <strong>{data.codes.universal}</strong> in the Apply Coupon field and tap Apply.</li>
              <li>Confirm the Rs. 500 extra discount on top of the Rs. 14,499 or Rs. 18,999 offer price before completing payment.</li>
            </ol>

            <div style={{ marginTop: 24, padding: "16px 20px", background: "var(--bg-light)", borderRadius: 8, borderLeft: "4px solid var(--pw-yellow)" }}>
              <p style={{ margin: 0, fontSize: 14, color: "var(--text-secondary)" }}>
                Want to compare GATE test series codes or check other engineering batch offers? Visit our{" "}
                <Link href="/pw-gate-coupon-code" style={{ color: "var(--link)", fontWeight: 600 }}>
                  PW GATE Coupon Code
                </Link>{" "}
                hub, updated whenever codes rotate.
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
