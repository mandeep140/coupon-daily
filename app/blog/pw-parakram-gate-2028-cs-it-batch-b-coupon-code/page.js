import Link from "next/link";
import CopyCouponButton from "../../components/CopyCouponButton";
import { getSiteData } from "../../../lib/siteData";

export const metadata = {
  title: "Parakram GATE 2028 CS & IT Batch B: Fees, Faculty, Validity and Coupon Code",
  description:
    "Complete guide to PW Parakram GATE 2028 + PSUs + Placement Preparation Batch B (Computer Science & IT). Starts Nov 26, 2026, valid till March 31, 2028 at Rs. 14,499 (40% off). Check faculty, syllabus, and apply PW coupon code.",
  openGraph: {
    title: "Parakram GATE 2028 CS & IT Batch B: Fees, Faculty, Validity and Coupon Code",
    description:
      "Parakram GATE 2028 + PSUs + Placement Batch B (CS & IT) starts Nov 26, 2026 at Rs. 14,499. Full syllabus, faculty, validity details, and Rs. 500 extra discount with PW coupon code.",
    url: "https://www.coupondaily.in/blog/pw-parakram-gate-2028-cs-it-batch-b-coupon-code",
    siteName: "CouponDaily",
    type: "article",
    images: [
      {
        url: "https://www.coupondaily.in/og-image.png",
        width: 1200,
        height: 630,
        alt: "Parakram GATE 2028 CS IT Batch B Coupon Code",
      },
    ],
    locale: "en_IN",
  },
  alternates: {
    canonical: "https://www.coupondaily.in/blog/pw-parakram-gate-2028-cs-it-batch-b-coupon-code",
  },
};

function buildJsonLd(code) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": "https://www.coupondaily.in/blog/pw-parakram-gate-2028-cs-it-batch-b-coupon-code#article",
        headline: "Parakram GATE 2028 CS & IT Batch B: Fees, Faculty, Validity and Coupon Code",
        image: "https://www.coupondaily.in/og-image.png",
        url: "https://www.coupondaily.in/blog/pw-parakram-gate-2028-cs-it-batch-b-coupon-code",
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
          "@id": "https://www.coupondaily.in/blog/pw-parakram-gate-2028-cs-it-batch-b-coupon-code",
        },
        isPartOf: { "@id": "https://www.coupondaily.in/#website" },
        inLanguage: "en-IN",
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.coupondaily.in/blog/pw-parakram-gate-2028-cs-it-batch-b-coupon-code#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.coupondaily.in" },
          { "@type": "ListItem", position: 2, name: "Blog", item: "https://www.coupondaily.in/blog" },
          {
            "@type": "ListItem",
            position: 3,
            name: "Parakram GATE 2028 CS & IT Batch B",
            item: "https://www.coupondaily.in/blog/pw-parakram-gate-2028-cs-it-batch-b-coupon-code",
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.coupondaily.in/blog/pw-parakram-gate-2028-cs-it-batch-b-coupon-code#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "What is the PW coupon code for Parakram GATE 2028 CS & IT Batch B?",
            acceptedAnswer: {
              "@type": "Answer",
              text: `Use the verified PW Campus Ambassador coupon code ${code} at checkout on pw.live or the PW app to get Rs. 500 instant extra off on the Rs. 14,499 batch price.`,
            },
          },
          {
            "@type": "Question",
            name: "What is the validity of Parakram GATE 2028 Batch B?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The batch starts on November 26, 2026 and remains valid until March 31, 2028, covering the full GATE 2028 exam cycle and post-exam PSU/placement guidance.",
            },
          },
          {
            "@type": "Question",
            name: "Who should join Parakram GATE 2028 vs Shreshth GATE 2029?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Parakram GATE 2028 (Rs. 14,499) is built for 2nd/3rd year B.Tech CS & IT students or graduates targeting the February 2028 exam. If you are in 1st year targeting 2029, choose Shreshth GATE 2029 instead.",
            },
          },
        ],
      },
    ],
  };
}

export default async function ParakramGate2028CsItPage() {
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
            <div className="blog-article-tag">GATE 2028 CS &amp; IT</div>
            <h1 className="blog-article-h1">
              Parakram GATE 2028 + PSUs + Placement Preparation Batch B (CS &amp; IT): Fees, Faculty, and Coupon Code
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
            <span style={{ color: "var(--text-primary)", fontWeight: 600 }}>Parakram GATE 2028 CS &amp; IT Batch B</span>
          </nav>

          <article className="blog-article-body">
            <div className="blog-coupon-box">
              <div className="blog-coupon-box-code">{code}</div>
              <div className="blog-coupon-box-label">
                Apply this PW coupon code at checkout on Parakram GATE 2028 CS &amp; IT Batch B for Rs. 500 extra discount on top of the 40% offer
              </div>
              <div style={{ marginTop: 12 }}>
                <CopyCouponButton
                  couponCode={code}
                  id="blog-parakram-2028-cs-copy"
                  className="btn-primary"
                />
              </div>
            </div>

            <p>
              Physics Wallah (GATE Wallah) has launched <strong>Parakram GATE 2028 + PSUs + Placement Preparation Batch B</strong> for Computer Science and IT students. Classes begin on <strong>26th November 2026</strong> in Hinglish, and the batch is priced at <strong>Rs. 14,499</strong> (down from Rs. 23,999, a 40% reduction). Unlike Civil or Mechanical batches that pair GATE with UPSC ESE, CS &amp; IT does not have an ESE paper, so this batch combines the GATE 2028 syllabus with PSU technical prep and software placement coding readiness.
            </p>

            <h2>Parakram GATE 2028 Batch B: Key Details</h2>
            <div style={{ overflowX: "auto", marginBottom: 16 }}>
              <table
                style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}
                aria-label="Parakram GATE 2028 CS IT Batch B details"
              >
                <thead>
                  <tr style={{ background: "var(--pw-yellow-light)", borderBottom: "2px solid var(--pw-yellow)" }}>
                    <th style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: "var(--text-primary)" }}>Feature</th>
                    <th style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: "var(--text-primary)" }}>Batch Specification</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { label: "Batch Name", value: "Parakram GATE 2028 + PSUs + Placement Preparation Batch B" },
                    { label: "Branch", value: "Computer Science & Information Technology (CS / IT)" },
                    { label: "Start Date", value: "26th November 2026" },
                    { label: "Validity Ends", value: "31st March 2028" },
                    { label: "Medium", value: "Hinglish (Live + Recorded Backup)" },
                    { label: "Offer Price", value: "Rs. 14,499 (MRP Rs. 23,999, 40% OFF)" },
                    { label: "Coupon Code Discount", value: `Use ${code} for Rs. 500 extra off (Final ~Rs. 13,999)` },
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

            <h2>Faculty &amp; Subject Coverage</h2>
            <p>
              GATE Wallah assigns subject specialists across its 10+ member CS &amp; IT faculty pool, including senior educators such as <strong>Vishvadeep Gothi Sir</strong>, <strong>Abhishek Sharma Sir</strong>, <strong>Aditya Jain Sir</strong>, and <strong>Amulya Ratan Sir</strong>. The batch covers every section tested in GATE CS:
            </p>
            <ul>
              <li>
                <strong>Core Computer Science:</strong> C Programming, Data Structures, Algorithms, Operating Systems, Database Management Systems (DBMS), Computer Networks, Theory of Computation, Compiler Design, Digital Logic, and Computer Organization &amp; Architecture (COA).
              </li>
              <li>
                <strong>Mathematics &amp; Aptitude:</strong> Discrete Mathematics, Engineering Mathematics (Linear Algebra, Calculus, Probability), and General Aptitude.
              </li>
              <li>
                <strong>PSU &amp; Placement Preparation:</strong> Technical interview concepts, problem-solving sessions for campus software placements, and PSU cutoff/selection guidance.
              </li>
            </ul>

            <h2>Practice System: DPPs, PYQs, and Test Series</h2>
            <p>
              Classes run Monday to Saturday with full recorded access for revision or semester exam overlap. Included practice tools:
            </p>
            <ul>
              <li><strong>Daily Practice Problems (DPPs):</strong> Topic-wise question sets with text and video solutions after every lecture.</li>
              <li><strong>MCQ, MSQ &amp; NAT Alignment:</strong> Questions structured strictly around the current IIT/IISc GATE pattern, including Multiple Select Questions and Numerical Answer Type problems.</li>
              <li><strong>Previous Year Questions (PYQs):</strong> Chapter-wise GATE CS PYQs packaged in quiz format with video explanations.</li>
              <li><strong>Doubt Engine &amp; Tests:</strong> Dedicated Doubt Engine portal for academic queries, plus periodic sectional tests and full-length mock tests.</li>
            </ul>

            <h2>Who Should Enroll in Parakram GATE 2028?</h2>
            <p>
              With validity extending through <strong>31st March 2028</strong>, Parakram 2028 is built for <strong>2nd-year or 3rd-year B.Tech/BE/MCA students and graduates</strong> targeting the February 2028 GATE cycle. The 15-month runway gives enough time to finish the complete CS syllabus once, solve PYQs, and run full mock tests before exam day. If you are in your 1st year and targeting the 2029 attempt instead, check the{" "}
              <Link href="/blog/pw-shreshth-gate-2029-cs-it-batch-b-coupon-code" style={{ color: "var(--link)", fontWeight: 600 }}>
                Shreshth GATE 2029 CS &amp; IT Batch B
              </Link>{" "}
              guide.
            </p>

            <h2>How to Apply Coupon Code {code}</h2>
            <ol>
              <li>Open pw.live or the PW app and navigate to GATE Wallah (CS &amp; IT).</li>
              <li>Select <strong>Parakram GATE 2028 + PSUs + Placement Preparation Batch B</strong> and click Buy Now.</li>
              <li>Locate the Apply Coupon field on the checkout summary screen.</li>
              <li>Enter <strong>{code}</strong> and click Apply to deduct Rs. 500 from the Rs. 14,499 offer price.</li>
              <li>Verify the reduced total and complete payment.</li>
            </ol>

            <h2>Frequently Asked Questions</h2>
            <h3>What is the PW coupon code for Parakram GATE 2028 CS &amp; IT Batch B?</h3>
            <p>
              The active PW Campus Ambassador code is <strong>{code}</strong>. Since the batch is priced above Rs. 4,999, it applies a flat Rs. 500 extra reduction at checkout.
            </p>
            <h3>Does Parakram 2028 include recorded lectures if I miss live classes?</h3>
            <p>
              Yes. Every live lecture is available in recorded format inside the app until March 31, 2028, which helps when college semester exams clash with live timings.
            </p>

            <div style={{ marginTop: 24, padding: "16px 20px", background: "var(--bg-light)", borderRadius: 8, borderLeft: "4px solid var(--pw-yellow)" }}>
              <p style={{ margin: 0, fontSize: 14, color: "var(--text-secondary)" }}>
                Looking for GATE test series codes or other engineering branches? Visit the{" "}
                <Link href="/pw-gate-coupon-code" style={{ color: "var(--link)", fontWeight: 600 }}>
                  PW GATE Coupon Code
                </Link>{" "}
                hub.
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
