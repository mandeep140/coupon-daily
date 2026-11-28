import Link from "next/link";
import CopyCouponButton from "../../components/CopyCouponButton";
import { getSiteData } from "../../../lib/siteData";

export const metadata = {
  title: "Shreshth GATE 2029 CS & IT Batch B: Fees, Validity, Syllabus and Coupon Code",
  description:
    "Full guide to PW Shreshth GATE 2029 + PSUs + Placement Preparation Batch B (Computer Science & IT). Starts Nov 26, 2026, valid till March 31, 2029 at Rs. 18,999 (41% off). Check curriculum, faculty, and apply PW coupon code.",
  openGraph: {
    title: "Shreshth GATE 2029 CS & IT Batch B: Fees, Validity, Syllabus and Coupon Code",
    description:
      "Shreshth GATE 2029 + PSUs + Placement Batch B (CS & IT) starts Nov 26, 2026 at Rs. 18,999. Multi-year roadmap for 1st/2nd year B.Tech students plus Rs. 500 extra off with PW coupon code.",
    url: "https://www.coupondaily.in/blog/pw-shreshth-gate-2029-cs-it-batch-b-coupon-code",
    siteName: "CouponDaily",
    type: "article",
    images: [
      {
        url: "https://www.coupondaily.in/og-image.png",
        width: 1200,
        height: 630,
        alt: "Shreshth GATE 2029 CS IT Batch B Coupon Code",
      },
    ],
    locale: "en_IN",
  },
  alternates: {
    canonical: "https://www.coupondaily.in/blog/pw-shreshth-gate-2029-cs-it-batch-b-coupon-code",
  },
};

function buildJsonLd(code) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": "https://www.coupondaily.in/blog/pw-shreshth-gate-2029-cs-it-batch-b-coupon-code#article",
        headline: "Shreshth GATE 2029 CS & IT Batch B: Fees, Validity, Syllabus and Coupon Code",
        image: "https://www.coupondaily.in/og-image.png",
        url: "https://www.coupondaily.in/blog/pw-shreshth-gate-2029-cs-it-batch-b-coupon-code",
        datePublished: "2026-11-28",
        dateModified: "2026-11-28T15:00:00.000Z",
        author: {
          "@type": "Person",
          name: "Priyanshu Shekhar",
          url: "https://www.coupondaily.in/about",
          jobTitle: "Official PW Campus Ambassador",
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
          "@id": "https://www.coupondaily.in/blog/pw-shreshth-gate-2029-cs-it-batch-b-coupon-code",
        },
        isPartOf: { "@id": "https://www.coupondaily.in/#website" },
        inLanguage: "en-IN",
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.coupondaily.in/blog/pw-shreshth-gate-2029-cs-it-batch-b-coupon-code#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.coupondaily.in" },
          { "@type": "ListItem", position: 2, name: "Blog", item: "https://www.coupondaily.in/blog" },
          {
            "@type": "ListItem",
            position: 3,
            name: "Shreshth GATE 2029 CS & IT Batch B",
            item: "https://www.coupondaily.in/blog/pw-shreshth-gate-2029-cs-it-batch-b-coupon-code",
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.coupondaily.in/blog/pw-shreshth-gate-2029-cs-it-batch-b-coupon-code#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "What is the PW coupon code for Shreshth GATE 2029 CS & IT Batch B?",
            acceptedAnswer: {
              "@type": "Answer",
              text: `Enter the verified PW Campus Ambassador code ${code} at checkout on pw.live or the PW app to save an extra Rs. 500 on the Rs. 18,999 offer price.`,
            },
          },
          {
            "@type": "Question",
            name: "How long is Shreshth GATE 2029 Batch B valid?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Shreshth GATE 2029 Batch B starts on November 26, 2026 and remains valid until March 31, 2029, covering over two full years of classes, revisions, and test series.",
            },
          },
          {
            "@type": "Question",
            name: "Why does Shreshth GATE 2029 cost more than Parakram GATE 2028?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Shreshth GATE 2029 (Rs. 18,999) includes an extra year of batch validity (until March 2029 instead of March 2028) and foundation-level pacing tailored for 1st and 2nd year engineering students.",
            },
          },
        ],
      },
    ],
  };
}

export default async function ShreshthGate2029CsItPage() {
  const data = await getSiteData();
  const code = data.codes.universal;
  const jsonLd = buildJsonLd(code);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="blog-article-page">
        <header className="blog-article-header">
          <div className="container">
            <div className="blog-article-tag">GATE 2029 CS &amp; IT</div>
            <h1 className="blog-article-h1">
              Shreshth GATE 2029 + PSUs + Placement Preparation Batch B (CS &amp; IT): Fees, Validity, and Coupon Code
            </h1>
            <div className="blog-article-meta">
              <span>By Priyanshu Shekhar</span>
              <span>November 28, 2026</span>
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
            <span style={{ color: "var(--text-primary)", fontWeight: 600 }}>Shreshth GATE 2029 CS &amp; IT Batch B</span>
          </nav>

          <article className="blog-article-body">
            <div className="blog-coupon-box">
              <div className="blog-coupon-box-code">{code}</div>
              <div className="blog-coupon-box-label">
                Use this PW coupon code at checkout on Shreshth GATE 2029 CS &amp; IT Batch B for Rs. 500 extra savings on top of the 41% offer
              </div>
              <div style={{ marginTop: 12 }}>
                <CopyCouponButton
                  couponCode={code}
                  id="blog-shreshth-2029-cs-copy"
                  className="btn-primary"
                />
              </div>
            </div>

            <p>
              <strong>Shreshth GATE 2029 + PSUs + Placement Preparation Batch B</strong> is Physics Wallah&apos;s multi-year foundation program for Computer Science and IT students targeting the 2029 exam cycle. Starting on <strong>26th November 2026</strong> in Hinglish, it is currently listed at <strong>Rs. 18,999</strong> (down from Rs. 31,999, 41% off). With validity running all the way until <strong>31st March 2029</strong>, it is designed for early college starters who want to prepare for GATE, PSUs, and software placements without rushing through university semesters.
            </p>

            <h2>Shreshth GATE 2029 Batch B: Snapshot</h2>
            <div style={{ overflowX: "auto", marginBottom: 16 }}>
              <table
                style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}
                aria-label="Shreshth GATE 2029 CS IT Batch B details"
              >
                <thead>
                  <tr style={{ background: "var(--pw-yellow-light)", borderBottom: "2px solid var(--pw-yellow)" }}>
                    <th style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: "var(--text-primary)" }}>Feature</th>
                    <th style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: "var(--text-primary)" }}>Batch Specification</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { label: "Batch Name", value: "Shreshth GATE 2029 + PSUs + Placement Preparation Batch B" },
                    { label: "Branch", value: "Computer Science & Information Technology (CS / IT)" },
                    { label: "Start Date", value: "26th November 2026" },
                    { label: "Validity Ends", value: "31st March 2029 (2+ years access)" },
                    { label: "Medium", value: "Hinglish (Live + Recorded Backup)" },
                    { label: "Offer Price", value: "Rs. 18,999 (MRP Rs. 31,999, 41% OFF)" },
                    { label: "Coupon Code Discount", value: `Use ${code} for Rs. 500 extra off (Final ~Rs. 18,499)` },
                  ].map((row, i) => (
                    <tr
                      key={i}
                      style={{
                        borderBottom: "1px solid var(--border)",
                        background: i % 2 === 0 ? "var(--bg-white)" : "var(--bg-light)",
                      }}
                    >
                      <td style={{ padding: "10px 14px", color: "var(--text-primary)", fontWeight: 600 }}>{row.label}</td>
                      <td style={{ padding: "10px 14px", color: "var(--text-secondary)" }}>{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2>Why Early Starters Pick Shreshth 2029</h2>
            <p>
              Most 1st-year and early 2nd-year B.Tech students have not yet studied Operating Systems, DBMS, or Computer Networks in college. Shreshth 2029 accounts for that by spacing out the schedule over two academic years:
            </p>
            <ul>
              <li>
                <strong>Foundation-First Pacing:</strong> Starts with C Programming, Discrete Math, and Data Structures before moving into heavier 3rd-year subjects like Theory of Computation, Compiler Design, and COA.
              </li>
              <li>
                <strong>Helps University CGPA:</strong> Because core GATE CS subjects match your B.Tech semester syllabus, learning them early with senior educators such as Vishvadeep Gothi Sir and the GATE Wallah CS panel directly improves college exam scores as well.
              </li>
              <li>
                <strong>Placement &amp; PSU Coverage:</strong> Alongside GATE 2029 (and GATE 2028 practice attempt in 3rd year), the batch includes technical interview prep and problem-solving for software engineering placements and PSU selections.
              </li>
            </ul>

            <h2>Included Study Material &amp; Practice Features</h2>
            <ul>
              <li><strong>Complete GATE CS Syllabus:</strong> All core CS/IT subjects, Engineering Mathematics, and General Aptitude in Hinglish.</li>
              <li><strong>Live + Recorded Classes:</strong> Attend live sessions or watch recorded backups anytime up to March 31, 2029.</li>
              <li><strong>DPPs &amp; PYQ Bank:</strong> Daily Practice Problems with text/video solutions and chapter-wise Previous Year Questions in quiz format.</li>
              <li><strong>Exam Pattern Tests:</strong> Sectional and full-length mock tests built around MCQ, MSQ, and NAT question types.</li>
              <li><strong>Doubt Engine:</strong> Dedicated academic doubt support portal inside the PW app.</li>
            </ul>

            <h2>Shreshth 2029 vs Parakram 2028</h2>
            <p>
              The core faculty pool and teaching quality are identical. Pick <strong>Shreshth GATE 2029 (Rs. 18,999)</strong> if your final graduation/target year is 2029 and you want 2+ years of validity. If you are already in your 2nd/3rd year or a graduate aiming for the February 2028 attempt,{" "}
              <Link href="/blog/pw-parakram-gate-2028-cs-it-batch-b-coupon-code" style={{ color: "var(--link)", fontWeight: 600 }}>
                Parakram GATE 2028 Batch B
              </Link>{" "}
              at Rs. 14,499 is the better fit.
            </p>

            <h2>How to Apply Coupon Code {code}</h2>
            <ol>
              <li>Go to pw.live or open the PW mobile app and open GATE Wallah (CS &amp; IT).</li>
              <li>Select <strong>Shreshth GATE 2029 + PSUs + Placement Preparation Batch B</strong> and click Buy Now.</li>
              <li>On the payment summary page, enter <strong>{code}</strong> in the Apply Coupon box and click Apply.</li>
              <li>Confirm the Rs. 500 extra reduction on the Rs. 18,999 offer price before completing checkout.</li>
            </ol>

            <h2>Frequently Asked Questions</h2>
            <h3>What is the PW coupon code for Shreshth GATE 2029 CS &amp; IT Batch B?</h3>
            <p>
              You can apply the official PW Campus Ambassador code <strong>{code}</strong> at checkout for an additional Rs. 500 discount.
            </p>
            <h3>Can I attempt GATE 2028 while enrolled in Shreshth 2029?</h3>
            <p>
              Yes. Many 3rd-year students enrolled in Shreshth 2029 take GATE 2028 as a trial attempt and then use their remaining validity until March 31, 2029 to improve their rank in GATE 2029.
            </p>

            <div style={{ marginTop: 24, padding: "16px 20px", background: "var(--bg-light)", borderRadius: 8, borderLeft: "4px solid var(--pw-yellow)" }}>
              <p style={{ margin: 0, fontSize: 14, color: "var(--text-secondary)" }}>
                Check all active GATE batch and test series discounts on our{" "}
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
                Last updated: November 28, 2026. Written by Priyanshu Shekhar, Official PW Campus Ambassador, IIT Patna.
              </p>
            </div>
          </article>
        </div>
      </div>
    </>
  );
}
