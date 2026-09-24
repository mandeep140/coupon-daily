import Link from "next/link";
import CopyCouponButton from "../../components/CopyCouponButton";
import { getSiteData } from "../../../lib/siteData";

export const metadata = {
  title: "PW Independence Day Sale August 2026 – Sale Recap & What Came Next",
  description:
    "PW Independence Day Sale August 2026 ran August 13–15. This recap covers which batch categories were discounted, how much students saved by stacking the ambassador code, and what to expect next for Diwali 2026.",
  openGraph: {
    title: "PW Independence Day Sale August 2026 – Recap & Savings Summary",
    description:
      "Recap of PW Independence Day Sale 2026 — which batches were discounted, stacking with ambassador code, and next sale windows.",
    url: "https://www.coupondaily.in/blog/pw-independence-day-sale-august-2026",
    siteName: "CouponDaily",
    type: "article",
    images: [
      {
        url: "https://www.coupondaily.in/og-image.png",
        width: 1200,
        height: 630,
        alt: "PW Independence Day Sale August 2026 – Discount Guide",
      },
    ],
    locale: "en_IN",
  },
  alternates: {
    canonical: "https://www.coupondaily.in/blog/pw-independence-day-sale-august-2026",
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting",
      "@id": "https://www.coupondaily.in/blog/pw-independence-day-sale-august-2026#article",
      headline: "PW Independence Day Sale August 2026 – Complete Discount Guide for All Batches",
      image: "https://www.coupondaily.in/og-image.png",
      url: "https://www.coupondaily.in/blog/pw-independence-day-sale-august-2026",
      datePublished: "2026-08-01",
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
        "@id": "https://www.coupondaily.in/blog/pw-independence-day-sale-august-2026",
      },
      isPartOf: { "@id": "https://www.coupondaily.in/#website" },
      inLanguage: "en-IN",
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.coupondaily.in/blog/pw-independence-day-sale-august-2026#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.coupondaily.in" },
        { "@type": "ListItem", position: 2, name: "Blog", item: "https://www.coupondaily.in/blog" },
        { "@type": "ListItem", position: 3, name: "PW Independence Day Sale August 2026", item: "https://www.coupondaily.in/blog/pw-independence-day-sale-august-2026" },
      ],
    },
  ],
};

export default async function IndependenceDaySaleBlogPage() {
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
            <div className="blog-article-tag">Sale Recap</div>
            <h1 className="blog-article-h1">
              PW Independence Day Sale August 2026 – Sale Recap &amp; Savings Summary
            </h1>
            <div className="blog-article-meta">
              <span>By Priyanshu Shekhar</span>
              <span>Updated August 17, 2026</span>
              <span>5 min read</span>
            </div>
          </div>
        </header>

        <div className="container">
          <nav aria-label="Breadcrumb" style={{ marginBottom: 16, fontSize: 13, color: "var(--text-secondary)" }}>
            <Link href="/" style={{ color: "var(--text-secondary)", textDecoration: "none" }}>Home</Link>
            <span style={{ margin: "0 6px" }}>/</span>
            <Link href="/blog" style={{ color: "var(--text-secondary)", textDecoration: "none" }}>Blog</Link>
            <span style={{ margin: "0 6px" }}>/</span>
            <span style={{ color: "var(--text-primary)", fontWeight: 600 }}>Independence Day Sale</span>
          </nav>
          <article className="blog-article-body">
            <div className="blog-coupon-box">
              <div className="blog-coupon-box-code">{data.codes.universal}</div>
              <div className="blog-coupon-box-label">
                Active year-round — apply at checkout on any PW batch to save ₹150–₹500
              </div>
              <div style={{ marginTop: 12 }}>
                <CopyCouponButton
                  couponCode={data.codes.universal}
                  id="blog-independence-day-sale-copy"
                  className="btn-primary"
                />
              </div>
            </div>

            <p>
              The PW Independence Day Sale 2026 ran from <strong>August 13 to August 15, 2026</strong> and has now concluded. Physics Wallah applied platform-wide discounts across most major exam categories during this window. Students who stacked the ambassador code on top of the sale price got the deepest discounts of the year so far.
            </p>

            <p>
              If you missed the sale window, the ambassador code <strong>{data.codes.universal}</strong> is still active year-round and gives you ₹150–₹500 off at checkout on any batch — no sale required. The next major discount window is the <strong>Diwali Sale</strong>, expected in October–November 2026.
            </p>

            <h2>What the Independence Day Sale 2026 Looked Like</h2>
            <p>
              Physics Wallah has held Independence Day Sales consistently since 2021, and the 2026 edition followed the established pattern. The sale went live around August 13 and ran through August 15 (3 days). PW applied discounts directly on the batch listing price — visible on the batch card before checkout — and the ambassador code applied a separate additional reduction on top.
            </p>
            <p>
              JEE and NEET batches saw sale discounts of Rs. 200 to Rs. 500. UPSC and GATE batches historically get Rs. 300 to Rs. 600 off during this event. SSC and Banking batches saw Rs. 100 to Rs. 250 off. The PW Store also ran a parallel offer on physical books and study materials during the same window.
            </p>

            <h2>How Stacking Worked During the Sale</h2>
            <p>
              This is the saving strategy most students miss. During the Independence Day Sale, PW reduced the displayed price on the batch card. At the checkout screen, the coupon field was still active. Entering <strong>{data.codes.universal}</strong> applied an additional Rs. 150 to Rs. 500 off on top of the already-discounted sale price.
            </p>
            <p>The step-by-step process (works year-round, not just during sales):</p>
            <ol>
              <li>Open pw.live or the PW app and find your batch. During a sale, the discounted price shows on the batch card itself.</li>
              <li>Click Buy Now or Enroll Now to go to the checkout screen.</li>
              <li>On the payment summary page, find the Apply Coupon field.</li>
              <li>Enter <strong>{data.codes.universal}</strong> and click Apply.</li>
              <li>You will see an additional Rs. 150 to Rs. 500 deducted from the already-discounted sale price.</li>
              <li>Complete payment via UPI, card, or net banking.</li>
            </ol>
            <p>
              For a batch originally priced at Rs. 7,000 — a sale brings it to around Rs. 6,400, and the code takes off another Rs. 500, landing at Rs. 5,900. Total saving: Rs. 1,100 from the original price.
            </p>

            <h2>Which Batch Categories Were Covered</h2>
            <ul>
              <li><strong>JEE Main and Advanced:</strong> Arjuna JEE 2027 (Class 11), Lakshya JEE 2027 (Class 12), Prayas JEE 2027 (Droppers). All plan tiers — Base, Infinity, Infinity Pro — were covered.</li>
              <li><strong>NEET UG:</strong> Arjuna NEET 3.0 2027, Lakshya NEET 2027, Yakeen NEET 3.0 2027 (Droppers).</li>
              <li><strong>GATE:</strong> Parakram 2.0 GATE 2027, Shreshth 2.0 GATE 2028, Nirmaan GATE 2029.</li>
              <li><strong>UPSC CSE:</strong> PW OnlyIAS Sankalp 3.0, Prahar 4.0, Pinnacle 3.0, Prarambh batches.</li>
              <li><strong>SSC and Banking:</strong> SSC CGL Super Batch, SSC Mahapack, Banking Wallah courses.</li>
              <li><strong>Foundation:</strong> Class 6 to 10 school foundation batches.</li>
            </ul>

            <h2>Summary Table — Observed Discount Ranges</h2>
            <div style={{ overflowX: "auto", marginBottom: 16 }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }} aria-label="Independence Day Sale observed discounts table">
                <thead>
                  <tr style={{ background: "var(--pw-yellow-light)", borderBottom: "2px solid var(--pw-yellow)" }}>
                    <th style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: "var(--text-primary)" }}>Category</th>
                    <th style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: "var(--text-primary)" }}>Sale Discount</th>
                    <th style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: "var(--text-primary)" }}>With Code {data.codes.universal}</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { category: "JEE Main and Advanced", discount: "Rs. 200 to Rs. 500", extra: "Rs. 150 to Rs. 500 additional" },
                    { category: "NEET UG (Medical)", discount: "Rs. 200 to Rs. 500", extra: "Rs. 150 to Rs. 500 additional" },
                    { category: "GATE and ESE", discount: "Rs. 300 to Rs. 600", extra: "Rs. 150 to Rs. 500 additional" },
                    { category: "UPSC CSE", discount: "Rs. 300 to Rs. 600", extra: "Rs. 200 to Rs. 500 additional" },
                    { category: "SSC and Banking", discount: "Rs. 100 to Rs. 250", extra: "Rs. 150 to Rs. 300 additional" },
                    { category: "Foundation (Class 6-10)", discount: "Rs. 100 to Rs. 200", extra: "Rs. 150 to Rs. 200 additional" },
                    { category: "PW Store (Books)", discount: "10% to 20% sitewide", extra: "Ambassador code may apply" },
                  ].map((row, i) => (
                    <tr key={i} style={{ borderBottom: "1px solid var(--border)", background: i % 2 === 0 ? "var(--bg-white)" : "var(--bg-light)" }}>
                      <td style={{ padding: "10px 14px", color: "var(--text-primary)", fontWeight: 600 }}>{row.category}</td>
                      <td style={{ padding: "10px 14px", color: "var(--success)", fontWeight: 700 }}>{row.discount}</td>
                      <td style={{ padding: "10px 14px", color: "var(--success)", fontWeight: 600 }}>{row.extra}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2>What&apos;s Next — Diwali Sale 2026</h2>
            <p>
              The Independence Day Sale window has closed. The next major anticipated sale on Physics Wallah is the <strong>Diwali Sale</strong>, expected in October–November 2026. Based on past years, the Diwali Sale runs for 5–10 days and covers all exam categories including JEE, NEET, UPSC, GATE, SSC, and PW Skills. It is historically one of the deepest discount events of the year.
            </p>
            <p>
              In the meantime, the ambassador code <strong>{data.codes.universal}</strong> remains active year-round. If your batch has already started classes and you are missing content by waiting, enroll now with the code — the difference between the sale price and the code-only price is typically Rs. 200–Rs. 500, which is not worth missing weeks of live lectures.
            </p>

            <h2>Enroll Now — Ambassador Code Is Active</h2>
            <p>
              Apply <strong>{data.codes.universal}</strong> at checkout on pw.live or the PW app to get ₹150–₹500 off on any batch right now. If you need help deciding between batches — Arjuna vs Lakshya for JEE/NEET, or which UPSC batch fits your preparation stage — send a message on WhatsApp.
            </p>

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
                Last updated: August 17, 2026 — Written by Priyanshu Shekhar, Official PW Campus Ambassador, IIT Patna. The Independence Day Sale 2026 ran August 13–15 and is now concluded.
              </p>
            </div>
          </article>
        </div>
      </div>
    </>
  );
}
