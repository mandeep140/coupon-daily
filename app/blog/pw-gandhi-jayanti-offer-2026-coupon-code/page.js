import Link from "next/link";
import CopyCouponButton from "../../components/CopyCouponButton";
import { getSiteData } from "../../../lib/siteData";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "PW Gandhi Jayanti Offer 2026 – 2nd October Batch Discounts, Coupon Codes & Stacking Guide",
  description:
    "Complete guide to Physics Wallah Gandhi Jayanti Offer 2026 (October 1–5). Save up to ₹5000 on JEE 2027, NEET 2027, GATE, UPSC & SSC batches with verified ambassador coupon codes and SAY100.",
  authors: [{ name: "Priyanshu Shekhar", url: "https://www.coupondaily.in/about" }],
  alternates: {
    canonical: "https://www.coupondaily.in/blog/pw-gandhi-jayanti-offer-2026-coupon-code",
  },
  openGraph: {
    title: "PW Gandhi Jayanti Offer 2026 – Special Discounts & Coupon Code Guide",
    description:
      "Save up to ₹5000 on Physics Wallah courses during the Gandhi Jayanti 2026 window. Verified coupon codes & stacking instructions by Priyanshu (Official PW Campus Ambassador, IIT Patna).",
    url: "https://www.coupondaily.in/blog/pw-gandhi-jayanti-offer-2026-coupon-code",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "PW Gandhi Jayanti Offer 2026 Coupon Code & Batch Discounts",
      },
    ],
  },
};

function buildJsonLd(data) {
  const code = data.codes.universal;
  const jeeCode = data.codes.jee || "SAY100";
  const storeCode = data.codes.store || "RBC200";

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": "https://www.coupondaily.in/blog/pw-gandhi-jayanti-offer-2026-coupon-code#article",
        headline: "PW Gandhi Jayanti Offer 2026 – 2nd October Batch Discounts, Coupon Codes & Stacking Guide",
        description:
          "Full breakdown of the Physics Wallah Gandhi Jayanti 2026 offer: batch price reductions, active coupon codes, and step-by-step stacking instructions for maximum savings.",
        image: "https://www.coupondaily.in/og-image.png",
        url: "https://www.coupondaily.in/blog/pw-gandhi-jayanti-offer-2026-coupon-code",
        datePublished: "2026-10-01",
        dateModified: "2026-10-01T12:00:00.000Z",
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
          "@id": "https://www.coupondaily.in/blog/pw-gandhi-jayanti-offer-2026-coupon-code",
        },
        isPartOf: { "@id": "https://www.coupondaily.in/#website" },
        inLanguage: "en-IN",
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.coupondaily.in/blog/pw-gandhi-jayanti-offer-2026-coupon-code#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.coupondaily.in" },
          { "@type": "ListItem", position: 2, name: "Blog", item: "https://www.coupondaily.in/blog" },
          {
            "@type": "ListItem",
            position: 3,
            name: "PW Gandhi Jayanti Offer 2026",
            item: "https://www.coupondaily.in/blog/pw-gandhi-jayanti-offer-2026-coupon-code",
          },
        ],
      },
      {
        "@type": "Course",
        "@id": "https://www.coupondaily.in/blog/pw-gandhi-jayanti-offer-2026-coupon-code#course-offer",
        name: "PW Gandhi Jayanti Special Batch Offers 2026–2027",
        description: `Gandhi Jayanti holiday discounts and coupon code stacking on Physics Wallah JEE, NEET, GATE, UPSC, and Foundation batches using codes ${code} and ${jeeCode}.`,
        provider: {
          "@type": "Organization",
          name: "Physics Wallah",
          sameAs: "https://pw.live",
        },
        offers: {
          "@type": "Offer",
          price: 0,
          priceCurrency: "INR",
          category: "Festive Educational Discount",
          name: `PW Gandhi Jayanti Coupon Discount with ${code}`,
          description: `Save ₹150 to ₹5000 on pw.live during Gandhi Jayanti 2026 using ambassador code ${code} and ${jeeCode}.`,
          url: "https://www.coupondaily.in/blog/pw-gandhi-jayanti-offer-2026-coupon-code",
          offeredBy: {
            "@type": "Person",
            "@id": "https://www.coupondaily.in/#person",
            name: "Priyanshu Shekhar",
            url: "https://www.coupondaily.in/about",
          },
        },
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.coupondaily.in/blog/pw-gandhi-jayanti-offer-2026-coupon-code#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "What is the PW Gandhi Jayanti Offer 2026?",
            acceptedAnswer: {
              "@type": "Answer",
              text: `The PW Gandhi Jayanti Offer 2026 runs from October 1 to October 5, 2026, offering special price drops across JEE 2027, NEET 2027, GATE, UPSC, SSC, and Foundation batches on pw.live. Students can stack official campus ambassador code ${code} or ${jeeCode} at checkout for an extra ₹150 to ₹500 discount.`,
            },
          },
          {
            "@type": "Question",
            name: "Which coupon code works during Gandhi Jayanti on Physics Wallah?",
            acceptedAnswer: {
              "@type": "Answer",
              text: `The primary verified code is ${code} (works universally across all PW batches). For JEE, NEET, and Class 6–10 Foundation courses, you can also use ${jeeCode}. For printed books and modules at store.pw.live, use code ${storeCode} for ₹200 off.`,
            },
          },
          {
            "@type": "Question",
            name: "Can I stack the Gandhi Jayanti discount with an ambassador coupon code?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Physics Wallah allows coupon code stacking. The festival price drop applies automatically to the course base fee, and entering an authorized ambassador code at the final checkout screen deducts an additional ₹150 to ₹500.",
            },
          },
          {
            "@type": "Question",
            name: "Does the Gandhi Jayanti offer cover Prayas and Yakeen dropper batches?",
            acceptedAnswer: {
              "@type": "Answer",
              text: `Yes. Prayas JEE 2027 (dropper) and Yakeen NEET 2027 batches are eligible. Because dropper batches are priced above ₹4,999, applying code ${code} or ${jeeCode} gives the maximum flat ₹500 discount.`,
            },
          },
        ],
      },
    ],
  };
}

export default async function PwGandhiJayantiOfferPage() {
  const data = await getSiteData();
  const code = data.codes.universal;
  const jeeCode = data.codes.jee || "SAY100";
  const storeCode = data.codes.store || "RBC200";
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
            <span style={{ color: "var(--text-primary)" }}>PW Gandhi Jayanti Offer 2026</span>
          </nav>

          <header style={{ marginBottom: 32 }}>
            <div
              style={{
                display: "inline-block",
                background: "#ecfdf5",
                color: "#065f46",
                border: "1px solid #a7f3d0",
                fontWeight: 700,
                fontSize: 12,
                padding: "4px 12px",
                borderRadius: 20,
                marginBottom: 12,
                letterSpacing: 0.5,
              }}
            >
              FESTIVE OFFER · 2ND OCTOBER 2026
            </div>
            <h1
              style={{
                fontSize: "clamp(24px, 4vw, 36px)",
                fontWeight: 800,
                lineHeight: 1.25,
                color: "var(--text-primary)",
                marginBottom: 16,
              }}
            >
              PW Gandhi Jayanti Offer 2026 – 2nd October Batch Discounts, Coupon Codes &amp; Stacking Guide
            </h1>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: 14,
                fontSize: 13,
                color: "var(--text-muted)",
                borderBottom: "1px solid var(--border-color)",
                paddingBottom: 16,
              }}
            >
              <span>By <strong>Priyanshu Shekhar</strong> (Official PW Campus Ambassador, IIT Patna)</span>
              <span>•</span>
              <span>Published October 1, 2026</span>
              <span>•</span>
              <span>5 min read</span>
            </div>
          </header>

          {/* Quick Verified Codes Box */}
          <div
            style={{
              background: "linear-gradient(135deg, #F0FDF4 0%, #DCFCE7 100%)",
              border: "1px solid #86EFAC",
              borderRadius: 16,
              padding: "24px",
              marginBottom: 36,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 16,
              }}
            >
              <div>
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    textTransform: "uppercase",
                    color: "#166534",
                    letterSpacing: 0.5,
                  }}
                >
                  ⚡ Active Gandhi Jayanti Coupon Codes (October 2026)
                </span>
                <h3 style={{ margin: "6px 0 8px", fontSize: 20, color: "#14532D" }}>
                  Universal: {code} | JEE/NEET: {jeeCode} | Books: {storeCode}
                </h3>
                <p style={{ margin: 0, fontSize: 14, color: "#15803D" }}>
                  Copy these codes and apply at checkout on pw.live or store.pw.live for instant savings on Gandhi Jayanti pricing.
                </p>
              </div>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <CopyCouponButton
                  code={code}
                  label={`Copy ${code}`}
                  id="blog-gandhi-jayanti-universal"
                  section="blog-gandhi-jayanti-universal"
                />
                <CopyCouponButton
                  code={jeeCode}
                  label={`Copy ${jeeCode}`}
                  id="blog-gandhi-jayanti-jee"
                  section="blog-gandhi-jayanti-jee"
                />
                <CopyCouponButton
                  code={storeCode}
                  label={`Copy ${storeCode}`}
                  id="blog-gandhi-jayanti-store"
                  section="blog-gandhi-jayanti-store"
                />
              </div>
            </div>
          </div>

          {/* Article Body */}
          <article className="prose" style={{ lineHeight: 1.8, fontSize: 16, color: "var(--text-secondary)" }}>
            <p>
              On the auspicious occasion of <strong>Gandhi Jayanti (October 2, 2026)</strong>, Physics Wallah has rolled out special festive concession pricing across its entire ecosystem of competitive exam batches and educational programs. Mahatma Gandhi believed in making quality education accessible and affordable to every Indian household — a mission that closely mirrors Alakh Pandey sir&apos;s founding vision for Physics Wallah.
            </p>
            <p>
              Whether you are preparing for <strong>JEE 2027</strong>, <strong>NEET 2027</strong>, <strong>GATE Wallah 2027</strong>, <strong>PW OnlyIAS UPSC</strong>, <strong>SSC Wallah</strong>, or <strong>Foundation (Classes 6–10)</strong>, this guide breaks down the exact dates, price cuts, and the verified coupon code stacking method to maximize your savings.
            </p>

            <h2>PW Gandhi Jayanti Offer Window (Dates &amp; Schedule)</h2>
            <p>
              The Gandhi Jayanti promotional window runs as a 5-day special flash period:
            </p>
            <ul>
              <li><strong>Offer Start Date:</strong> October 1, 2026 (Early access begins on PW mobile app)</li>
              <li><strong>Gandhi Jayanti Peak Day:</strong> October 2, 2026 (Live masterclasses &amp; highest batch price concessions)</li>
              <li><strong>Extended Weekend Window:</strong> October 3–5, 2026 (Final chance to register before standard fee cards reset)</li>
            </ul>

            <h2>Batch-wise Gandhi Jayanti Discount Matrix</h2>
            <p>
              During this special period, base prices are discounted across popular 2027 batches. By stacking the verified ambassador coupon code <strong>{code}</strong> (or <strong>{jeeCode}</strong> for engineering/medical courses), you unlock an additional deduction at the final checkout screen:
            </p>

            <div style={{ overflowX: "auto", margin: "24px 0" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: 14 }}>
                <thead>
                  <tr style={{ background: "var(--bg-secondary)", borderBottom: "2px solid var(--border-color)" }}>
                    <th style={{ padding: "12px 16px" }}>Batch &amp; Target Exam</th>
                    <th style={{ padding: "12px 16px" }}>Standard Fee</th>
                    <th style={{ padding: "12px 16px" }}>Gandhi Jayanti Special</th>
                    <th style={{ padding: "12px 16px" }}>Final Price with Code</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                    <td style={{ padding: "12px 16px" }}><strong>Arjuna JEE / NEET 2027</strong> (Class 11)</td>
                    <td style={{ padding: "12px 16px" }}>₹5,499</td>
                    <td style={{ padding: "12px 16px" }}>₹4,799</td>
                    <td style={{ padding: "12px 16px", color: "#15803d", fontWeight: 700 }}>₹4,299 (Save ₹1,200)</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                    <td style={{ padding: "12px 16px" }}><strong>Lakshya JEE / NEET 2027</strong> (Class 12)</td>
                    <td style={{ padding: "12px 16px" }}>₹5,199</td>
                    <td style={{ padding: "12px 16px" }}>₹4,599</td>
                    <td style={{ padding: "12px 16px", color: "#15803d", fontWeight: 700 }}>₹4,099 (Save ₹1,100)</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                    <td style={{ padding: "12px 16px" }}><strong>Prayas JEE / Yakeen NEET 2027</strong> (Dropper)</td>
                    <td style={{ padding: "12px 16px" }}>₹5,200</td>
                    <td style={{ padding: "12px 16px" }}>₹4,600</td>
                    <td style={{ padding: "12px 16px", color: "#15803d", fontWeight: 700 }}>₹4,100 (Save ₹1,100)</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                    <td style={{ padding: "12px 16px" }}><strong>GATE Wallah 2027 Parakram</strong></td>
                    <td style={{ padding: "12px 16px" }}>₹6,999</td>
                    <td style={{ padding: "12px 16px" }}>₹5,999</td>
                    <td style={{ padding: "12px 16px", color: "#15803d", fontWeight: 700 }}>₹5,499 (Save ₹1,500)</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                    <td style={{ padding: "12px 16px" }}><strong>PW OnlyIAS UPSC Sankalp 2027</strong></td>
                    <td style={{ padding: "12px 16px" }}>₹10,999</td>
                    <td style={{ padding: "12px 16px" }}>₹9,499</td>
                    <td style={{ padding: "12px 16px", color: "#15803d", fontWeight: 700 }}>₹8,999 (Save ₹2,000)</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                    <td style={{ padding: "12px 16px" }}><strong>Foundation Batches (Class 6–10)</strong></td>
                    <td style={{ padding: "12px 16px" }}>₹2,499</td>
                    <td style={{ padding: "12px 16px" }}>₹1,999</td>
                    <td style={{ padding: "12px 16px", color: "#15803d", fontWeight: 700 }}>₹1,799 (Save ₹700)</td>
                  </tr>
                  <tr>
                    <td style={{ padding: "12px 16px" }}><strong>PW Store Books &amp; Practice Kits</strong></td>
                    <td style={{ padding: "12px 16px" }}>MRP</td>
                    <td style={{ padding: "12px 16px" }}>15% – 20% OFF</td>
                    <td style={{ padding: "12px 16px", color: "#15803d", fontWeight: 700 }}>Extra ₹200 OFF (Code: {storeCode})</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2>How to Stack the Gandhi Jayanti Offer &amp; Ambassador Coupon Code</h2>
            <p>
              To claim both the festival markdown and the authorized ambassador discount, follow these exact steps:
            </p>
            <ol>
              <li>
                <strong>Step 1:</strong> Log in to the official Physics Wallah website (<a href="https://pw.live" target="_blank" rel="noopener noreferrer">pw.live</a>) or open the PW App.
              </li>
              <li>
                <strong>Step 2:</strong> Navigate to <em>Study / Batches</em> and select your desired 2027 program (e.g., Arjuna JEE, Lakshya NEET, Prayas, or GATE Wallah).
              </li>
              <li>
                <strong>Step 3:</strong> Choose your preferred tier (Base, Infinity, or Infinity Pro) and click <strong>Buy Now</strong>.
              </li>
              <li>
                <strong>Step 4:</strong> On the checkout / payment screen, look for the box titled <strong>&ldquo;Coupon Code&rdquo;</strong> or <strong>&ldquo;Apply Coupon&rdquo;</strong>.
              </li>
              <li>
                <strong>Step 5:</strong> Paste the verified universal ambassador code <strong>{code}</strong> (or category code <strong>{jeeCode}</strong> for JEE/NEET/Foundation) and click <strong>Apply</strong>.
              </li>
              <li>
                <strong>Step 6:</strong> Confirm that the extra ₹150 to ₹500 discount has been applied to your final payable total before completing the transaction.
              </li>
            </ol>

            {/* Priyanshu Editorial Advice Box */}
            <div
              style={{
                background: "var(--bg-secondary)",
                borderLeft: "4px solid var(--primary, #2563eb)",
                padding: "20px 24px",
                borderRadius: "0 12px 12px 0",
                margin: "28px 0",
              }}
            >
              <h4 style={{ margin: "0 0 8px", fontSize: 16, color: "var(--text-primary)" }}>
                Priyanshu Shekhar&apos;s Advice (Campus Ambassador, IIT Patna):
              </h4>
              <p style={{ margin: 0, fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.7 }}>
                &ldquo;October marks the beginning of the crucial fourth quarter for academic preparation. For JEE and NEET 2027 aspirants, syllabus pacing quickens dramatically after Gandhi Jayanti as teachers begin high-weightage topics in Mechanics, Electrodynamics, and Organic Chemistry. Enrolling during the Gandhi Jayanti weekend gives you two key benefits: you secure early festive pricing before Diwali rushes, and you get a structured start without having to study through emergency backlogs later.&rdquo;
              </p>
            </div>

            <h2>PW Store Gandhi Jayanti Book Discounts (store.pw.live)</h2>
            <p>
              If you already have your batch subscription and need physical study resources, the PW Store is offering bundle discounts on:
            </p>
            <ul>
              <li><strong>PW Sprint Problem Solving Modules</strong> (Full sets for JEE Main &amp; Advanced).</li>
              <li><strong>NCERT Punch &amp; NCERT Fingertips Editions</strong> (Complete Biology, Chemistry &amp; Physics for NEET 2027).</li>
              <li><strong>Previous 38 Years Solved Chapter-wise Papers</strong>.</li>
              <li><strong>Printed DPP Workbooks &amp; Revision Handbooks</strong>.</li>
            </ul>
            <p>
              Use verified store coupon code <strong>{storeCode}</strong> at <a href="https://store.pw.live" target="_blank" rel="noopener noreferrer">store.pw.live</a> checkout to get a flat ₹200 reduction on book combos above ₹999.
            </p>

            <h2>Frequently Asked Questions (FAQ)</h2>
            <div style={{ marginTop: 16 }}>
              <div style={{ marginBottom: 18 }}>
                <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 6 }}>
                  1. When does the PW Gandhi Jayanti Offer end?
                </h3>
                <p style={{ margin: 0, fontSize: 15 }}>
                  The special Gandhi Jayanti window is valid from October 1 until October 5, 2026 (midnight). Standard course prices resume thereafter until pre-Diwali campaigns begin.
                </p>
              </div>

              <div style={{ marginBottom: 18 }}>
                <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 6 }}>
                  2. Is there any coupon code specifically for Gandhi Jayanti?
                </h3>
                <p style={{ margin: 0, fontSize: 15 }}>
                  Yes! You can use the verified universal ambassador code <strong>{code}</strong> across all PW batches. For JEE, NEET, and Class 6–10 Foundation courses, you can also use <strong>{jeeCode}</strong>.
                </p>
              </div>

              <div style={{ marginBottom: 18 }}>
                <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 6 }}>
                  3. Does this offer work on the PW Mobile App?
                </h3>
                <p style={{ margin: 0, fontSize: 15 }}>
                  Yes. The Gandhi Jayanti discounts and ambassador coupon codes work equally on both the official Physics Wallah mobile app (Android / iOS) and the desktop web portal at pw.live.
                </p>
              </div>

              <div style={{ marginBottom: 18 }}>
                <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 6 }}>
                  4. Can I combine wallet points with the coupon code?
                </h3>
                <p style={{ margin: 0, fontSize: 15 }}>
                  Yes, but always follow the correct order: select your batch → apply coupon code <strong>{code}</strong> first → then apply PW Wallet cash. If you apply wallet balance first, the coupon field may occasionally become disabled.
                </p>
              </div>
            </div>

            {/* Related Internal Links */}
            <div style={{ marginTop: 40, borderTop: "1px solid var(--border-color)", paddingTop: 24 }}>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 12 }}>Explore Related Savings Guides:</h3>
              <ul style={{ paddingLeft: 20 }}>
                <li>
                  <Link href="/blog/pw-diwali-sale-2026-coupon-code-offers" style={{ color: "var(--pw-blue, #2563eb)", fontWeight: 600 }}>
                    PW Diwali Sale 2026 – Upcoming Dates &amp; Mega Offer Guide
                  </Link>
                </li>
                <li>
                  <Link href="/blog/pw-prayas-batch-coupon-code-2027-dropper" style={{ color: "var(--pw-blue, #2563eb)", fontWeight: 600 }}>
                    PW Prayas Batch Coupon Code 2027 (Dropper Discounts)
                  </Link>
                </li>
                <li>
                  <Link href="/blog/pw-coupon-code-1000-off-maximum-discount-guide" style={{ color: "var(--pw-blue, #2563eb)", fontWeight: 600 }}>
                    PW Coupon Code 1000 OFF – Maximum Savings Strategy
                  </Link>
                </li>
                <li>
                  <Link href="/pw-jee-coupon-code" style={{ color: "var(--pw-blue, #2563eb)", fontWeight: 600 }}>
                    PW JEE Coupon Code 2027 (Arjuna, Lakshya &amp; Prayas)
                  </Link>
                </li>
                <li>
                  <Link href="/pw-neet-coupon-code" style={{ color: "var(--pw-blue, #2563eb)", fontWeight: 600 }}>
                    PW NEET Coupon Code 2027 (Arjuna, Lakshya &amp; Yakeen)
                  </Link>
                </li>
                <li>
                  <Link href="/pw-store-coupon-code" style={{ color: "var(--pw-blue, #2563eb)", fontWeight: 600 }}>
                    PW Store Coupon Code (Save ₹200 on Books &amp; Kits)
                  </Link>
                </li>
                <li>
                  <Link href="/coupons" style={{ color: "var(--pw-blue, #2563eb)", fontWeight: 600 }}>
                    Browse All Active PW Coupon Codes
                  </Link>
                </li>
              </ul>
            </div>
          </article>
        </div>
      </div>
    </>
  );
}
