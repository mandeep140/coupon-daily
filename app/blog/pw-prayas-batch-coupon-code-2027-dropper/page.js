import Link from "next/link";
import CopyCouponButton from "../../components/CopyCouponButton";
import { getSiteData } from "../../../lib/siteData";

export const metadata = {
  title: "PW Prayas Coupon Code 2027 – Dropper Batch Discount (JEE & NEET) | Priyanshu",
  description:
    "Get verified PW Prayas coupon code for 2027 dropper batches by Priyanshu – Official PW Campus Ambassador, IIT Patna. Save ₹500 on Prayas JEE 1.0, 2.0, 3.0 & Prayas NEET on pw.live using verified ambassador codes & SAY100.",
  authors: [{ name: "Priyanshu Shekhar", url: "https://www.coupondaily.in/about" }],
  alternates: {
    canonical: "https://www.coupondaily.in/blog/pw-prayas-batch-coupon-code-2027-dropper",
  },
  openGraph: {
    title: "PW Prayas Coupon Code 2027 – JEE & NEET Dropper Batch Discount",
    description:
      "Save ₹500 instantly on Physics Wallah Prayas JEE and Prayas NEET 2027 dropper batches. Verified codes by Priyanshu, IIT Patna.",
    url: "https://www.coupondaily.in/blog/pw-prayas-batch-coupon-code-2027-dropper",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "PW Prayas Batch Coupon Code 2027 Guide",
      },
    ],
  },
};

function buildJsonLd(data) {
  const code = data.codes.universal;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": "https://www.coupondaily.in/blog/pw-prayas-batch-coupon-code-2027-dropper#article",
        headline: "PW Prayas Coupon Code 2027 – Dropper Batch Discount (JEE & NEET)",
        description:
          "Complete guide to Physics Wallah Prayas batch coupon codes for 2027 JEE and NEET repeaters. Eligibility, batch comparison, and verification instructions.",
        image: "https://www.coupondaily.in/og-image.png",
        url: "https://www.coupondaily.in/blog/pw-prayas-batch-coupon-code-2027-dropper",
        datePublished: "2026-09-24",
        dateModified: "2026-09-24T12:00:00.000Z",
        author: {
          "@type": "Person",
          "@id": "https://www.coupondaily.in/#person",
          name: "Priyanshu Shekhar",
          url: "https://www.coupondaily.in/about",
          jobTitle: "Official PW Campus Ambassador",
          affiliation: { "@type": "Organization", name: "Physics Wallah", url: "https://pw.live" },
        },
        publisher: {
          "@type": "Organization",
          name: "CouponDaily",
          url: "https://www.coupondaily.in",
          logo: { "@type": "ImageObject", url: "https://www.coupondaily.in/og-image.png" },
        },
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": "https://www.coupondaily.in/blog/pw-prayas-batch-coupon-code-2027-dropper",
        },
        isPartOf: { "@id": "https://www.coupondaily.in/#website" },
        inLanguage: "en-IN",
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.coupondaily.in/blog/pw-prayas-batch-coupon-code-2027-dropper#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.coupondaily.in" },
          { "@type": "ListItem", position: 2, name: "Blog", item: "https://www.coupondaily.in/blog" },
          {
            "@type": "ListItem",
            position: 3,
            name: "PW Prayas Coupon Code 2027",
            item: "https://www.coupondaily.in/blog/pw-prayas-batch-coupon-code-2027-dropper",
          },
        ],
      },
      {
        "@type": "Course",
        "@id": "https://www.coupondaily.in/blog/pw-prayas-batch-coupon-code-2027-dropper#course-offer",
        name: "PW Prayas Dropper Batch 2027 (JEE & NEET)",
        description: `Physics Wallah Prayas repeater batches for JEE Main/Advanced and NEET with verified coupon codes ${code} and SAY100 for ₹500 off.`,
        provider: {
          "@type": "Organization",
          name: "Physics Wallah",
          sameAs: "https://pw.live",
        },
        offers: {
          "@type": "Offer",
          price: 0,
          priceCurrency: "INR",
          category: "Dropper Batch Discount",
          name: `PW Prayas Discount Code ${code}`,
          description: `Instant ₹500 discount on Prayas JEE and NEET dropper batches on pw.live`,
          url: "https://www.coupondaily.in/blog/pw-prayas-batch-coupon-code-2027-dropper",
          offeredBy: {
            "@type": "Person",
            "@id": "https://www.coupondaily.in/#person",
            name: "Priyanshu Shekhar",
            url: "https://www.coupondaily.in/about",
          },
        },
      },
    ],
  };
}

export default async function PwPrayasBatchCouponCodePage() {
  const data = await getSiteData();
  const code = data.codes.universal;
  const jsonLd = buildJsonLd(data);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="blog-article-wrapper">
        <div className="container" style={{ maxWidth: 880, padding: "40px 20px" }}>
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" style={{ marginBottom: 20, fontSize: 13, color: "var(--text-muted)" }}>
            <Link href="/" style={{ color: "var(--text-muted)", textDecoration: "none" }}>Home</Link>
            {" › "}
            <Link href="/blog" style={{ color: "var(--text-muted)", textDecoration: "none" }}>Blog</Link>
            {" › "}
            <span style={{ color: "var(--text-primary)" }}>PW Prayas Coupon Code 2027</span>
          </nav>

          <header style={{ marginBottom: 32 }}>
            <div style={{ display: "inline-block", background: "var(--pw-yellow-light)", color: "#854d0e", fontWeight: 700, fontSize: 12, padding: "4px 10px", borderRadius: 20, marginBottom: 12 }}>
              DROPPER BATCH GUIDE · JEE &amp; NEET 2027
            </div>
            <h1 style={{ fontSize: "clamp(24px, 4vw, 36px)", fontWeight: 800, lineHeight: 1.25, color: "var(--text-primary)", marginBottom: 16 }}>
              PW Prayas Coupon Code 2027 – Dropper Batch Discount (JEE &amp; NEET)
            </h1>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 14, fontSize: 13, color: "var(--text-muted)", borderBottom: "1px solid var(--border-color)", paddingBottom: 16 }}>
              <span>By <strong>Priyanshu Shekhar</strong> (Official PW Campus Ambassador, IIT Patna)</span>
              <span>•</span>
              <span>Updated September 24, 2026</span>
              <span>•</span>
              <span>5 min read</span>
            </div>
          </header>

          {/* Code CTA Box */}
          <div style={{ background: "linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 100%)", border: "1px solid #93C5FD", borderRadius: 16, padding: "24px", marginBottom: 36 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
              <div>
                <span style={{ fontSize: 12, fontWeight: 700, textTransform: "uppercase", color: "#1E40AF", letterSpacing: 0.5 }}>Active Prayas Codes</span>
                <h3 style={{ margin: "4px 0 8px", fontSize: 20, color: "#1E3A8A" }}>Code: {code} or SAY100 (₹500 OFF)</h3>
                <p style={{ margin: 0, fontSize: 14, color: "#1E40AF" }}>
                  Valid on Prayas JEE 1.0, 2.0, 3.0 and Prayas / Yakeen NEET 2027 dropper courses on pw.live.
                </p>
              </div>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <CopyCouponButton code={code} label={`Copy ${code}`} />
                <CopyCouponButton code="SAY100" label="Copy SAY100" />
              </div>
            </div>
          </div>

          {/* Content */}
          <article className="prose" style={{ lineHeight: 1.8, fontSize: 16, color: "var(--text-secondary)" }}>
            <p>
              Taking a drop year is one of the highest-stakes decisions an engineering or medical aspirant can make. For Class 12 pass-outs targeting <strong>JEE Main &amp; Advanced 2027</strong> or <strong>NEET UG 2027</strong>, Physics Wallah&apos;s <strong>Prayas Batch</strong> has earned a reputation as the country&apos;s most comprehensive online dropper program.
            </p>
            <p>
              Because Prayas batches cover both Class 11 and Class 12 curricula in an accelerated, test-heavy format, the standard price is priced above ₹4,999. This means when you enter ambassador code <strong>{code}</strong> or <strong>SAY100</strong> at checkout, you qualify for the maximum <strong>₹500 instant discount</strong>.
            </p>

            <h2>Prayas JEE 2027: Batch Versions Explained</h2>
            <p>
              PW releases multiple iterations of the Prayas batch across the year to accommodate students when their drop decision is finalized:
            </p>
            <ul>
              <li><strong>Prayas JEE 1.0 (Early Droppers):</strong> Started in late spring. Covers full syllabus with maximum revision time. If enrolling now, backlogs can be covered via recorded lectures and DPPs.</li>
              <li><strong>Prayas JEE 2.0 (Mid-Season Droppers):</strong> Launched for students who decided after counseling rounds. High lecture pace, live daily problem-solving sessions, and dedicated doubt engine.</li>
              <li><strong>Prayas JEE 3.0 / Fast-Track:</strong> Rolling admissions for late-decision repeaters focusing on high-weightage topics and full syllabus test series.</li>
            </ul>

            <h2>Fee Structure &amp; Exact Savings on Prayas 2027</h2>
            <div style={{ overflowX: "auto", margin: "24px 0" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: 14 }}>
                <thead>
                  <tr style={{ background: "var(--bg-secondary)", borderBottom: "2px solid var(--border-color)" }}>
                    <th style={{ padding: "12px 16px" }}>Batch &amp; Variant</th>
                    <th style={{ padding: "12px 16px" }}>Listed Price</th>
                    <th style={{ padding: "12px 16px" }}>With Code {code}</th>
                    <th style={{ padding: "12px 16px" }}>Net Payable</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                    <td style={{ padding: "12px 16px" }}><strong>Prayas JEE 2027 (Base Plan)</strong></td>
                    <td style={{ padding: "12px 16px" }}>₹5,199</td>
                    <td style={{ padding: "12px 16px", color: "#16A34A", fontWeight: 700 }}>₹500 OFF</td>
                    <td style={{ padding: "12px 16px", fontWeight: 700 }}>₹4,699</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                    <td style={{ padding: "12px 16px" }}><strong>Prayas JEE 2027 Infinity (With Khazana)</strong></td>
                    <td style={{ padding: "12px 16px" }}>₹6,499</td>
                    <td style={{ padding: "12px 16px", color: "#16A34A", fontWeight: 700 }}>₹500 OFF</td>
                    <td style={{ padding: "12px 16px", fontWeight: 700 }}>₹5,999</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                    <td style={{ padding: "12px 16px" }}><strong>Prayas JEE 2027 Infinity Pro (With Mentorship)</strong></td>
                    <td style={{ padding: "12px 16px" }}>₹8,999</td>
                    <td style={{ padding: "12px 16px", color: "#16A34A", fontWeight: 700 }}>₹500 OFF</td>
                    <td style={{ padding: "12px 16px", fontWeight: 700 }}>₹8,499</td>
                  </tr>
                  <tr>
                    <td style={{ padding: "12px 16px" }}><strong>Yakeen NEET 2.0 / 3.0 2027 (Dropper)</strong></td>
                    <td style={{ padding: "12px 16px" }}>₹5,200</td>
                    <td style={{ padding: "12px 16px", color: "#16A34A", fontWeight: 700 }}>₹500 OFF</td>
                    <td style={{ padding: "12px 16px", fontWeight: 700 }}>₹4,700</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2>Step-by-Step: How to Apply Coupon Code on Prayas Batch</h2>
            <ol>
              <li>Go to <strong>pw.live</strong> or open the Physics Wallah app.</li>
              <li>Under the <strong>Batches</strong> tab, filter by <em>JEE Main &amp; Advanced</em> or <em>NEET</em> and select <strong>Dropper</strong>.</li>
              <li>Click on <strong>Prayas JEE 2027</strong> or <strong>Yakeen NEET 2027</strong> and choose your plan (Base, Infinity, or Infinity Pro).</li>
              <li>Click <strong>Buy Now</strong> to arrive at the payment summary page.</li>
              <li>In the coupon code box, enter <strong>{code}</strong> or <strong>SAY100</strong> and hit <strong>Apply</strong>.</li>
              <li>Confirm the ₹500 fee reduction before completing the transaction via UPI, NetBanking, or card.</li>
            </ol>

            <h2>Can Droppers Also Use the PW Store Coupon?</h2>
            <p>
              Yes! For droppers, physical practice modules are critical to avoid screen fatigue. If you order the <strong>Prayas Study Material / Module Kit</strong> from <code>store.pw.live</code>, apply promo code <strong>RBC200</strong> at checkout to get an additional ₹200 off your books.
            </p>

            <div style={{ marginTop: 40, borderTop: "1px solid var(--border-color)", paddingTop: 24 }}>
              <h3>Related Resources for Droppers:</h3>
              <ul style={{ paddingLeft: 20 }}>
                <li><Link href="/blog/pw-diwali-sale-2026-coupon-code-offers" style={{ color: "var(--pw-blue)" }}>PW Diwali Sale 2026 – Offers &amp; Batch Discounts</Link></li>
                <li><Link href="/blog/lakshya-vs-arjuna-vs-yakeen-batch-comparison-2027" style={{ color: "var(--pw-blue)" }}>Lakshya vs Arjuna vs Yakeen Batch Comparison</Link></li>
                <li><Link href="/pw-jee-coupon-code" style={{ color: "var(--pw-blue)" }}>PW JEE Coupon Code 2027</Link></li>
                <li><Link href="/pw-neet-coupon-code" style={{ color: "var(--pw-blue)" }}>PW NEET Coupon Code 2027</Link></li>
                <li><Link href="/how-to-use-pw-coupon-code" style={{ color: "var(--pw-blue)" }}>Visual Guide: How to Apply PW Coupon Codes</Link></li>
              </ul>
            </div>
          </article>
        </div>
      </div>
    </>
  );
}
