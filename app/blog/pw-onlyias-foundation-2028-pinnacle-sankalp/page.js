import Link from "next/link";
import CopyCouponButton from "../../components/CopyCouponButton";
import { getSiteData } from "../../../lib/siteData";

export const metadata = {
  title: "PW OnlyIAS Pinnacle 6.0 and Sankalp 6.0: UPSC Foundation 2028 Batch Guide with Coupon Code",
  description:
    "Complete guide to PW OnlyIAS Pinnacle 6.0 (English) and Sankalp 6.0 (Hindi) Foundation 2028 batches for UPSC CSE. Both priced at Rs. 13,000 (was Rs. 22,000). Classes start November 23, 2026. Apply the ambassador coupon code at checkout for extra savings.",
  openGraph: {
    title: "PW OnlyIAS Pinnacle 6.0 and Sankalp 6.0: UPSC Foundation 2028 Batch Guide with Coupon Code",
    description:
      "Pinnacle 6.0 (English) and Sankalp 6.0 (Hindi) are PW OnlyIAS Foundation batches for UPSC CSE 2028, priced at Rs. 13,000 each. Classes start November 23, 2026. Stack the ambassador coupon code for additional savings.",
    url: "https://www.coupondaily.in/blog/pw-onlyias-foundation-2028-pinnacle-sankalp",
    siteName: "CouponDaily",
    type: "article",
    images: [
      {
        url: "https://www.coupondaily.in/og-image.png",
        width: 1200,
        height: 630,
        alt: "PW OnlyIAS Pinnacle 6.0 and Sankalp 6.0 UPSC Foundation 2028 Coupon Code",
      },
    ],
    locale: "en_IN",
  },
  alternates: {
    canonical: "https://www.coupondaily.in/blog/pw-onlyias-foundation-2028-pinnacle-sankalp",
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting",
      "@id": "https://www.coupondaily.in/blog/pw-onlyias-foundation-2028-pinnacle-sankalp#article",
      headline:
        "PW OnlyIAS Pinnacle 6.0 and Sankalp 6.0: UPSC Foundation 2028 Batch Guide with Coupon Code",
      image: "https://www.coupondaily.in/og-image.png",
      url: "https://www.coupondaily.in/blog/pw-onlyias-foundation-2028-pinnacle-sankalp",
      datePublished: "2026-11-08",
      dateModified: "2026-11-08T18:00:00.000Z",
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
        "@id": "https://www.coupondaily.in/blog/pw-onlyias-foundation-2028-pinnacle-sankalp",
      },
      isPartOf: { "@id": "https://www.coupondaily.in/#website" },
      inLanguage: "en-IN",
    },
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://www.coupondaily.in/blog/pw-onlyias-foundation-2028-pinnacle-sankalp#breadcrumb",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.coupondaily.in",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Blog",
          item: "https://www.coupondaily.in/blog",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "PW OnlyIAS Foundation 2028: Pinnacle 6.0 and Sankalp 6.0",
          item: "https://www.coupondaily.in/blog/pw-onlyias-foundation-2028-pinnacle-sankalp",
        },
      ],
    },
  ],
};

export default async function PinnacleAndSankalpFoundation2028Page() {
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
            <div className="blog-article-tag">UPSC Foundation 2028</div>
            <h1 className="blog-article-h1">
              PW OnlyIAS Pinnacle 6.0 and Sankalp 6.0: UPSC Foundation 2028 Batch Guide with Coupon Code
            </h1>
            <div className="blog-article-meta">
              <span>By Priyanshu Shekhar</span>
              <span>November 8, 2026</span>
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
            <span style={{ color: "var(--text-primary)", fontWeight: 600 }}>PW OnlyIAS Foundation 2028: Pinnacle 6.0 and Sankalp 6.0</span>
          </nav>
          <article className="blog-article-body">
            <div className="blog-coupon-box">
              <div className="blog-coupon-box-code">{data.codes.universal}</div>
              <div className="blog-coupon-box-label">
                Apply at checkout on Pinnacle 6.0 or Sankalp 6.0 for additional savings on top of the current sale price
              </div>
              <div style={{ marginTop: 12 }}>
                <CopyCouponButton
                  couponCode={data.codes.universal}
                  id="blog-pinnacle-sankalp-2028-copy"
                  className="btn-primary"
                />
              </div>
            </div>

            <p>
              PW OnlyIAS has opened admissions for its Foundation 2028 batches targeting college students and fresh aspirants preparing for UPSC CSE 2028. <strong>Pinnacle 6.0</strong> is the English medium batch and <strong>Sankalp 6.0</strong> is the Hindi medium batch. Both courses cost <strong>Rs. 13,000</strong> (reduced from the original price of Rs. 22,000), and live classes begin on <strong>November 23, 2026</strong>. If you are starting your UPSC journey early with a clear two-year runway, here is what you need to know about the curriculum, medium differences, and fee savings.
            </p>

            <h2>Pinnacle 6.0 and Sankalp 6.0: What Is the Difference?</h2>
            <p>
              Both batches share the exact same curriculum, study schedule, fee structure, and start date. The only practical difference is the medium of instruction.
            </p>
            <p>
              <strong>Pinnacle 6.0 (English):</strong> Every lecture, class slide, and study note is delivered in English. If you read national dailies like The Hindu or Indian Express in English and plan to write your Mains answers in English, this is the version you should choose.
            </p>
            <p>
              <strong>Sankalp 6.0 (Hindi):</strong> Lectures are delivered in Hindi with Hindi terminology and class notes. If you studied in Hindi medium or feel more confident explaining complex GS concepts in Hindi, choose Sankalp.
            </p>
            <p>
              There is no difference in faculty quality or depth of coverage between the two. Choose the language you think in and write best in, because that makes a massive difference in your daily retention and answer-writing speed.
            </p>

            <h2>What Does the Foundation 2028 Batch Cover?</h2>
            <p>
              These are complete foundation programs covering the entire UPSC CSE syllabus in a phased manner. You do not need to buy separate courses for Prelims, Mains, or CSAT.
            </p>
            <p>Subjects covered:</p>
            <ul>
              <li><strong>GS Paper 1:</strong> History (Ancient, Medieval, Modern), Art and Culture, Geography, and Indian Society</li>
              <li><strong>GS Paper 2:</strong> Indian Constitution, Polity, Governance, Social Justice, and International Relations</li>
              <li><strong>GS Paper 3:</strong> Economy, Agriculture, Environment, Science and Tech, Disaster Management, and Internal Security</li>
              <li><strong>GS Paper 4:</strong> Ethics, Integrity, and Aptitude (including case studies)</li>
              <li><strong>CSAT (Paper 2):</strong> Quantitative aptitude, logical reasoning, and reading comprehension classes</li>
              <li><strong>Current Affairs:</strong> Weekly live roundups, monthly Current Wallah magazines, and Udaan fast-track revision modules</li>
            </ul>
            <p>Daily routine and learning features:</p>
            <ul>
              <li>2 General Studies live lectures every day (roughly 2 hours per session)</li>
              <li>Integrated CSAT classes built directly into the weekly timetable</li>
              <li>Daily Practice Problems (DPP) with MCQs for Prelims practice</li>
              <li>Daily Mains Answer Writing practice with evaluated feedback</li>
              <li>Doubt Engine support to resolve academic questions directly through the PW app</li>
              <li>Periodic mentorship guidance on study plans and revision strategies</li>
            </ul>
            <p>Study materials included:</p>
            <ul>
              <li>UPSC Wallah GS comprehensive booklets (full printed notes set)</li>
              <li>Monthly Current Wallah current affairs booklets</li>
              <li>Udaan Prelims quick revision compilations</li>
              <li>Prahar Mains analytical booklets for Mains answer enrichment</li>
            </ul>
            <p>
              Course validity extends through the UPSC CSE 2028 cycle (covering Prelims, Mains, and interview stages until around October 2028).
            </p>

            <h2>Pricing and Batch Schedule</h2>
            <div style={{ overflowX: "auto", marginBottom: 16 }}>
              <table
                style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}
                aria-label="Pinnacle 6.0 and Sankalp 6.0 pricing table"
              >
                <thead>
                  <tr
                    style={{
                      background: "var(--pw-yellow-light)",
                      borderBottom: "2px solid var(--pw-yellow)",
                    }}
                  >
                    <th style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: "var(--text-primary)" }}>Batch</th>
                    <th style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: "var(--text-primary)" }}>Medium</th>
                    <th style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: "var(--text-primary)" }}>Offer Price</th>
                    <th style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: "var(--text-primary)" }}>Regular Price</th>
                    <th style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: "var(--text-primary)" }}>Discount</th>
                    <th style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: "var(--text-primary)" }}>Starts</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      batch: "Pinnacle 6.0 2028",
                      medium: "English",
                      price: "Rs. 13,000",
                      was: "Rs. 22,000",
                      discount: "41% off",
                      starts: "23 Nov 2026",
                    },
                    {
                      batch: "Sankalp 6.0 Hindi 2028",
                      medium: "Hindi",
                      price: "Rs. 13,000",
                      was: "Rs. 22,000",
                      discount: "41% off",
                      starts: "23 Nov 2026",
                    },
                  ].map((row, i) => (
                    <tr
                      key={i}
                      style={{
                        borderBottom: "1px solid var(--border)",
                        background: i % 2 === 0 ? "var(--bg-white)" : "var(--bg-light)",
                      }}
                    >
                      <td style={{ padding: "10px 14px", color: "var(--text-primary)", fontWeight: 600 }}>{row.batch}</td>
                      <td style={{ padding: "10px 14px", color: "var(--text-secondary)" }}>{row.medium}</td>
                      <td style={{ padding: "10px 14px", color: "var(--success)", fontWeight: 700 }}>{row.price}</td>
                      <td style={{ padding: "10px 14px", color: "var(--text-muted)", textDecoration: "line-through" }}>{row.was}</td>
                      <td style={{ padding: "10px 14px", color: "var(--success)", fontWeight: 600 }}>{row.discount}</td>
                      <td style={{ padding: "10px 14px", color: "var(--text-secondary)" }}>{row.starts}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              Getting a full 2-year UPSC foundation program for Rs. 13,000 breaks down to less than Rs. 600 per month of active preparation. Keep in mind that promotional launch prices are temporary and often increase after orientation week.
            </p>

            <h2>Who Should Enroll in These Batches?</h2>
            <p>
              These batches are ideal for college students in their second or third year, working professionals who want a structured 2-year preparation plan, and beginner aspirants targeting UPSC CSE 2028.
            </p>
            <p>
              If you are aiming for UPSC 2027 or looking for a rapid crash course, do not join this batch. This program is paced for deep concept building and systematic syllabus completion over two full years.
            </p>
            <p>
              Classes kick off on <strong>November 23, 2026</strong>. Joining before day one helps you stay in sync with the lecture order and daily problem sets from lecture one.
            </p>

            <h2>How to Apply the Coupon Code on Pinnacle or Sankalp</h2>
            <p>
              You can apply the official ambassador coupon code <strong>{data.codes.universal}</strong> at checkout on pw.live or inside the PW app to unlock additional fee deductions. Here is the exact walkthrough:
            </p>
            <ol>
              <li>Open the PW app or visit <strong>pw.live</strong>.</li>
              <li>Go to the UPSC category and search for <strong>Pinnacle 6.0</strong> (for English) or <strong>Sankalp 6.0</strong> (for Hindi).</li>
              <li>Click <strong>Buy Now</strong> to open the checkout summary.</li>
              <li>Locate the <strong>Apply Coupon</strong> box on the right or below the bill summary.</li>
              <li>Type or paste <strong>{data.codes.universal}</strong> and click Apply.</li>
              <li>Check your discounted grand total and proceed with UPI, net banking, or card payment.</li>
            </ol>
            <p>
              If the coupon box is not immediately visible on mobile screens, scroll past the batch add-on options to view the discount code field.
            </p>
            <p>
              For more category updates and verified discount codes across all exam verticals, visit our{" "}
              <Link href="/pw-upsc-coupon-code">PW UPSC coupon code</Link> page.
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
                Last updated: November 8, 2026. Written by Priyanshu Shekhar, Official PW Campus Ambassador, IIT Patna.
              </p>
            </div>
          </article>
        </div>
      </div>
    </>
  );
}
