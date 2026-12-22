import Link from "next/link";
import CopyCouponButton from "../../components/CopyCouponButton";
import { getSiteData } from "../../../lib/siteData";

export const metadata = {
  title: "PW Batch Wise Coupon Codes & Discount List (2026)",
  description:
    "Complete batch-wise Physics Wallah coupon code list for 2026. Get verified discount codes for Arjuna JEE, Lakshya NEET, Yakeen 3.0, GATE Wallah, PW OnlyIAS UPSC, and School Foundation batches.",
  openGraph: {
    title: "PW Batch Wise Coupon Codes & Discount List (2026)",
    description:
      "Comprehensive list of verified Physics Wallah coupon codes for JEE, NEET, GATE, UPSC, SSC, and Foundation batches. Save up to Rs. 5000 on enrollment.",
    url: "https://www.coupondaily.in/blog/pw-batch-wise-coupon-codes-list-2026",
  },
  alternates: {
    canonical: "https://www.coupondaily.in/blog/pw-batch-wise-coupon-codes-list-2026",
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting",
      "@id": "https://www.coupondaily.in/blog/pw-batch-wise-coupon-codes-list-2026#article",
      headline: "PW Batch Wise Coupon Codes &amp; Discount List (2026)",
      image: "https://www.coupondaily.in/og-image.png",
      url: "https://www.coupondaily.in/blog/pw-batch-wise-coupon-codes-list-2026",
      datePublished: "2026-07-22",
      dateModified: "2026-09-24T12:00:00.000Z",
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
        "@id": "https://www.coupondaily.in/blog/pw-batch-wise-coupon-codes-list-2026",
      },
      isPartOf: { "@id": "https://www.coupondaily.in/#website" },
      inLanguage: "en-IN",
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.coupondaily.in/blog/pw-batch-wise-coupon-codes-list-2026#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.coupondaily.in" },
        { "@type": "ListItem", position: 2, name: "Blog", item: "https://www.coupondaily.in/blog" },
        { "@type": "ListItem", position: 3, name: "PW Batch Wise Coupon Codes 2026", item: "https://www.coupondaily.in/blog/pw-batch-wise-coupon-codes-list-2026" },
      ],
    },
  ],
};

function getBatchData(code, jeeCode) {
  return [
  {
    category: "JEE Batches",
    batches: [
      { name: "Arjuna JEE 2027 (Class 11)", standardFee: "Rs. 4,800", coupon: `${code} / ${jeeCode}`, finalFee: "Rs. 4,300", savings: "Rs. 500 OFF" },
      { name: "Lakshya JEE 2027 (Class 12)", standardFee: "Rs. 4,800", coupon: `${code} / ${jeeCode}`, finalFee: "Rs. 4,300", savings: "Rs. 500 OFF" },
      { name: "Prayas JEE 2027 (Droppers)", standardFee: "Rs. 5,200", coupon: `${code} / ${jeeCode}`, finalFee: "Rs. 4,700", savings: "Rs. 500 OFF" },
    ],
  },
  {
    category: "NEET Batches",
    batches: [
      { name: "Arjuna NEET 2027 (Class 11)", standardFee: "Rs. 4,800", coupon: `${code} / ${jeeCode}`, finalFee: "Rs. 4,300", savings: "Rs. 500 OFF" },
      { name: "Lakshya NEET 2027 (Class 12)", standardFee: "Rs. 4,800", coupon: `${code} / ${jeeCode}`, finalFee: "Rs. 4,300", savings: "Rs. 500 OFF" },
      { name: "Yakeen NEET 3.0 2027 (Droppers)", standardFee: "Rs. 4,600", coupon: `${code} / ${jeeCode}`, finalFee: "Rs. 4,100", savings: "Rs. 500 OFF" },
    ],
  },
  {
    category: "Foundation Batches (Class 6–10)",
    batches: [
      { name: "Class 8 Foundation (Neev 2027)", standardFee: "Rs. 1,800", coupon: `${code} / ${jeeCode}`, finalFee: "Rs. 1,650", savings: "Rs. 150 OFF" },
      { name: "Class 9 Foundation (Neev 2027)", standardFee: "Rs. 2,200", coupon: `${code} / ${jeeCode}`, finalFee: "Rs. 2,000", savings: "Rs. 200 OFF" },
      { name: "Class 10 Foundation (Udaan 2027)", standardFee: "Rs. 2,500", coupon: `${code} / ${jeeCode}`, finalFee: "Rs. 2,300", savings: "Rs. 200 OFF" },
    ],
  },
  {
    category: "GATE & Engineering",
    batches: [
      { name: "Parakram GATE 2027 (CS/IT/EC/EE/ME/CE)", standardFee: "Rs. 6,500", coupon: code, finalFee: "Rs. 6,000", savings: "Rs. 500 OFF" },
      { name: "Shreshtha GATE 2028 (2-Year Batch)", standardFee: "Rs. 10,500", coupon: code, finalFee: "Rs. 9,500", savings: "Rs. 1,000 OFF" },
    ],
  },
  {
    category: "UPSC CSE & State PCS",
    batches: [
      { name: "Sankalp UPSC CSE 2027 (Bilingual)", standardFee: "Rs. 10,999", coupon: code, finalFee: "Rs. 9,999", savings: "Rs. 1,000 OFF" },
      { name: "Prahar UPSC CSE 2027 (English/Hindi)", standardFee: "Rs. 9,999", coupon: code, finalFee: "Rs. 8,999", savings: "Rs. 1,000 OFF" },
    ],
  },
  {
    category: "SSC, Banking & Government Exams",
    batches: [
      { name: "SSC CGL Super Batch 2026", standardFee: "Rs. 2,499", coupon: code, finalFee: "Rs. 2,299", savings: "Rs. 200 OFF" },
      { name: "Bank Foundation Mahapack 2026", standardFee: "Rs. 3,199", coupon: code, finalFee: "Rs. 2,899", savings: "Rs. 300 OFF" },
    ],
  },
  ];
}

export default async function PWBatchWiseCouponCodesPage() {
  const data = await getSiteData();
  const BATCH_DATA = getBatchData(data.codes.universal, data.codes.jee);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <div className="blog-article-page">
        <header className="blog-article-header">
          <div className="container">
            <div className="blog-article-tag">Batch Breakdown</div>
            <h1 className="blog-article-h1">
              PW Batch Wise Coupon Codes & Discount List (2026)
            </h1>
            <div className="blog-article-meta">
              <span>By Priyanshu Shekhar</span>
              <span>July 22, 2026</span>
              <span>6 min read</span>
            </div>
          </div>
        </header>

        <div className="container">

          <nav aria-label="Breadcrumb" style={{ marginBottom: 16, fontSize: 13, color: "var(--text-secondary)" }}>
            <Link href="/" style={{ color: "var(--text-secondary)", textDecoration: "none" }}>Home</Link>
            <span style={{ margin: "0 6px" }}>›</span>
            <Link href="/blog" style={{ color: "var(--text-secondary)", textDecoration: "none" }}>Blog</Link>
            <span style={{ margin: "0 6px" }}>›</span>
            <span style={{ color: "var(--text-primary)", fontWeight: 500 }}>PW Batch Wise Coupon Codes</span>
          </nav>
          <article className="blog-article-body">

            <p>
              Physics Wallah offers specialized preparation batches across competitive engineering, medical, civil services, state examinations, and school curricula. Because course fees vary according to exam complexity and batch duration, finding the exact discount applicable to your specific batch is essential.
            </p>
            <p>
              This guide provides an updated, batch-by-batch breakdown of Physics Wallah courses for the 2026 academic session, complete with base prices, applicable coupon codes, net payable amounts, and effective savings.
            </p>

            <div className="blog-coupon-box">
              <div className="blog-coupon-box-code">{data.codes.universal}</div>
              <div className="blog-coupon-box-label">
                Universal Ambassador Code — Valid for All PW Batches
              </div>
              <div style={{ marginTop: 12 }}>
                <CopyCouponButton
                  couponCode={data.codes.universal}
                  id="blog-batch-list-copy-universal"
                  className="btn-primary"
                />
              </div>
            </div>

            <div className="blog-coupon-box" style={{ marginTop: 12 }}>
              <div className="blog-coupon-box-code">{data.codes.jee}</div>
              <div className="blog-coupon-box-label">
                JEE, NEET &amp; Foundation Code — Valid on Arjuna, Lakshya, Yakeen &amp; Class 6–10 Batches
              </div>
              <div style={{ marginTop: 12 }}>
                <CopyCouponButton
                  couponCode={data.codes.jee}
                  id="blog-batch-list-copy-say100"
                  className="btn-outline"
                />
              </div>
            </div>

            <h2>Comprehensive PW Batch Fee & Discount Breakdown</h2>
            <p>
              The table below outlines current batch pricing across major verticals on pw.live and the PW mobile application when applying the verified campus ambassador code <strong>{data.codes.universal}</strong>.
            </p>

            {BATCH_DATA.map((group, idx) => (
              <div key={idx} style={{ marginBottom: 32 }}>
                <h3 style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginBottom: 12 }}>
                  {group.category}
                </h3>
                <div style={{ overflowX: "auto" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }} aria-label={`${group.category} fee breakdown`}>
                    <thead>
                      <tr style={{ background: "var(--pw-yellow-light)", borderBottom: "2px solid var(--pw-yellow)" }}>
                        <th style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: "var(--text-primary)" }}>Batch Name</th>
                        <th style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: "var(--text-primary)" }}>Standard Fee</th>
                        <th style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: "var(--text-primary)" }}>Coupon Code</th>
                        <th style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: "var(--text-primary)" }}>Discounted Fee</th>
                        <th style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: "var(--text-primary)" }}>Total Savings</th>
                      </tr>
                    </thead>
                    <tbody>
                      {group.batches.map((row, bIdx) => (
                        <tr key={bIdx} style={{ borderBottom: "1px solid var(--border)", background: bIdx % 2 === 0 ? "var(--bg-white)" : "var(--bg-light)" }}>
                          <td style={{ padding: "10px 14px", color: "var(--text-primary)", fontWeight: 600 }}>{row.name}</td>
                          <td style={{ padding: "10px 14px", color: "var(--text-secondary)" }}>{row.standardFee}</td>
                          <td style={{ padding: "10px 14px", color: "var(--text-primary)", fontWeight: 700 }}>{row.coupon}</td>
                          <td style={{ padding: "10px 14px", color: "var(--success)", fontWeight: 700 }}>{row.finalFee}</td>
                          <td style={{ padding: "10px 14px", color: "var(--success)" }}>{row.savings}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}

            <h2>Understanding How Tiered Ambassador Discounts Work</h2>
            <p>
              Physics Wallah campus ambassador codes operate under a structured tiered discount model. This structure ensures that savings scale proportionally with the cost of the course:
            </p>
            <ul>
              <li><strong>Minimum Tier (Orders under Rs. 1,999):</strong> Provides a flat discount of Rs. 150.</li>
              <li><strong>Mid Tier 1 (Orders between Rs. 1,999 and Rs. 2,999):</strong> Provides a flat discount of Rs. 200.</li>
              <li><strong>Mid Tier 2 (Orders between Rs. 2,999 and Rs. 4,999):</strong> Provides a flat discount of Rs. 300.</li>
              <li><strong>Upper Tier (Orders Rs. 4,999 and above):</strong> Provides a flat discount of Rs. 500.</li>
              <li><strong>Long-Term & Multi-Year Programs:</strong> Long-term offline and premium programs can receive discounts up to Rs. 5,000.</li>
            </ul>

            <h2>Key Steps to Ensure Your Coupon Code Applies Successfully</h2>
            <ol style={{ paddingLeft: 20, display: "flex", flexDirection: "column", gap: 10 }}>
              <li>Open the official Physics Wallah application or visit <strong>pw.live</strong> in your Web browser.</li>
              <li>Log in with your registered mobile number to ensure batch access links to your account.</li>
              <li>Navigate to your desired batch (for instance, Arjuna JEE 2027 or Yakeen NEET 3.0).</li>
              <li>Click <strong>Buy Now</strong> to reach the payment summary screen.</li>
              <li>Locate the <strong>Apply Coupon</strong> box on the right sidebar (on desktop) or bottom drawer (on mobile).</li>
              <li>Enter <strong>{data.codes.universal}</strong> into the text field and click <strong>Apply</strong>.</li>
              <li>Confirm that the total payable fee updates before completing the payment via UPI, debit/credit card, or net banking.</li>
            </ol>

            <div style={{ marginTop: 32, display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link href="/coupons" className="btn-primary">
                View All Active Coupons
              </Link>
              <Link href="/blog/pw-say100-coupon-code-jee-neet-foundation" className="btn-outline">
                SAY100 Code Details
              </Link>
              <a
                href="https://wa.me/message/MU75BTWC3XWUK1"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                WhatsApp Ambassador Assistance
              </a>
            </div>

            <div style={{ marginTop: 32, paddingTop: 24, borderTop: "1px solid var(--border)" }}>
              <p style={{ fontSize: 13, color: "var(--text-muted)" }}>
                Last updated: August 23, 2026 — Authored by Priyanshu Shekhar, Official PW Campus Ambassador, IIT Patna
              </p>
            </div>
          </article>
        </div>
      </div>
    </>
  );
}
