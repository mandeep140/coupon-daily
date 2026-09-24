import Link from "next/link";
import CopyCouponButton from "../../components/CopyCouponButton";
import { getSiteData } from "../../../lib/siteData";

export const metadata = {
  title: "PW Diwali Sale 2026 – Dates, Offers, Coupon Code Stacking & Batch Discounts",
  description:
    "Complete guide to the Physics Wallah Diwali Sale 2026. Expected dates, up to ₹5000 off on JEE 2027, NEET 2027, GATE, UPSC & SSC batches, plus how to stack ambassador coupon codes & SAY100 for maximum savings.",
  authors: [{ name: "Priyanshu Shekhar", url: "https://www.coupondaily.in/about" }],
  alternates: {
    canonical: "https://www.coupondaily.in/blog/pw-diwali-sale-2026-coupon-code-offers",
  },
  openGraph: {
    title: "PW Diwali Sale 2026 – Offers, Dates & Coupon Code Stacking Guide",
    description:
      "Save up to ₹5000 on Physics Wallah batches during the Diwali Sale 2026. Verified stacking strategy with official ambassador codes & SAY100 by Priyanshu, IIT Patna.",
    url: "https://www.coupondaily.in/blog/pw-diwali-sale-2026-coupon-code-offers",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "PW Diwali Sale 2026 Offers & Coupon Code Stacking Guide",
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
        "@id": "https://www.coupondaily.in/blog/pw-diwali-sale-2026-coupon-code-offers#article",
        headline: "PW Diwali Sale 2026 – Dates, Offers, Coupon Code Stacking & Batch Discounts",
        description:
          "Complete breakdown of the Physics Wallah Diwali Sale 2026: expected launch dates, batch price drops, and step-by-step ambassador coupon code stacking instructions.",
        image: "https://www.coupondaily.in/og-image.png",
        url: "https://www.coupondaily.in/blog/pw-diwali-sale-2026-coupon-code-offers",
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
          "@id": "https://www.coupondaily.in/blog/pw-diwali-sale-2026-coupon-code-offers",
        },
        isPartOf: { "@id": "https://www.coupondaily.in/#website" },
        inLanguage: "en-IN",
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.coupondaily.in/blog/pw-diwali-sale-2026-coupon-code-offers#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.coupondaily.in" },
          { "@type": "ListItem", position: 2, name: "Blog", item: "https://www.coupondaily.in/blog" },
          {
            "@type": "ListItem",
            position: 3,
            name: "PW Diwali Sale 2026 Guide",
            item: "https://www.coupondaily.in/blog/pw-diwali-sale-2026-coupon-code-offers",
          },
        ],
      },
      {
        "@type": "Course",
        "@id": "https://www.coupondaily.in/blog/pw-diwali-sale-2026-coupon-code-offers#course-offer",
        name: "PW Diwali Sale Online Batches 2026–2027",
        description: `Festive discounts and coupon stacking on Physics Wallah JEE, NEET, GATE, UPSC, and SSC online batches using code ${code} and SAY100.`,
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
          name: `PW Diwali Sale Coupon Stacking with ${code}`,
          description: "Save up to ₹5000 by stacking ambassador coupon code on Diwali sale pricing at pw.live",
          url: "https://www.coupondaily.in/blog/pw-diwali-sale-2026-coupon-code-offers",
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

export default async function PwDiwaliSale2026Page() {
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
            <span style={{ color: "var(--text-primary)" }}>PW Diwali Sale 2026</span>
          </nav>

          <header style={{ marginBottom: 32 }}>
            <div style={{ display: "inline-block", background: "var(--pw-yellow-light)", color: "#854d0e", fontWeight: 700, fontSize: 12, padding: "4px 10px", borderRadius: 20, marginBottom: 12 }}>
              FESTIVE SALE ALERT · 2026–2027
            </div>
            <h1 style={{ fontSize: "clamp(24px, 4vw, 36px)", fontWeight: 800, lineHeight: 1.25, color: "var(--text-primary)", marginBottom: 16 }}>
              PW Diwali Sale 2026 – Dates, Offers, Coupon Code Stacking &amp; Batch Discounts
            </h1>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 14, fontSize: 13, color: "var(--text-muted)", borderBottom: "1px solid var(--border-color)", paddingBottom: 16 }}>
              <span>By <strong>Priyanshu Shekhar</strong> (Official PW Campus Ambassador, IIT Patna)</span>
              <span>•</span>
              <span>Updated September 24, 2026</span>
              <span>•</span>
              <span>6 min read</span>
            </div>
          </header>

          {/* Quick Coupon Callout Box */}
          <div style={{ background: "linear-gradient(135deg, #FFFBEB 0%, #FEF3C7 100%)", border: "1px solid #FCD34D", borderRadius: 16, padding: "24px", marginBottom: 36 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
              <div>
                <span style={{ fontSize: 12, fontWeight: 700, textTransform: "uppercase", color: "#92400E", letterSpacing: 0.5 }}>Verified Active Codes Today</span>
                <h3 style={{ margin: "4px 0 8px", fontSize: 20, color: "#78350F" }}>Universal Code: {code} | JEE/NEET Code: SAY100</h3>
                <p style={{ margin: 0, fontSize: 14, color: "#92400E" }}>
                  Combine these ambassador codes with PW Diwali Sale prices for the highest double-discount of the year.
                </p>
              </div>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <CopyCouponButton code={code} label={`Copy ${code}`} />
                <CopyCouponButton code="SAY100" label="Copy SAY100" />
              </div>
            </div>
          </div>

          {/* Article Body */}
          <article className="prose" style={{ lineHeight: 1.8, fontSize: 16, color: "var(--text-secondary)" }}>
            <p>
              The <strong>Physics Wallah Diwali Sale 2026</strong> is traditionally one of the biggest and most anticipated discount events on the PW calendar. Following the conclusion of the Independence Day window, students across India looking to enroll in 2027 batches — including <strong>Arjuna JEE/NEET 2027</strong>, <strong>Lakshya JEE/NEET 2027</strong>, <strong>Prayas Dropper Batches</strong>, <strong>GATE Wallah</strong>, and <strong>PW OnlyIAS UPSC</strong> — can achieve the highest cumulative savings of the entire academic cycle.
            </p>

            <h2>When Does the PW Diwali Sale 2026 Start?</h2>
            <p>
              Physics Wallah typically aligns its major festive sales with the Diwali festival calendar. In 2026, Diwali falls in late autumn (October–November). Based on past trends and official ambassador briefings, here is the expected timeline:
            </p>
            <ul>
              <li><strong>Early Bird Pre-Sale &amp; Teasers:</strong> Late October 2026</li>
              <li><strong>Main Diwali Mega Sale Days:</strong> 4 to 6 days spanning Dhanteras, Diwali, and Bhai Dooj</li>
              <li><strong>Post-Diwali Extension Window:</strong> 48 hours for students who missed registration during festive days</li>
            </ul>

            <h2>Expected Discounts Across Batches</h2>
            <p>
              During the Diwali Sale, Physics Wallah drops batch prices directly on the app, while allowing students to stack authorized campus ambassador codes at the final checkout screen. Here is what aspirants can anticipate:
            </p>

            <div style={{ overflowX: "auto", margin: "24px 0" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: 14 }}>
                <thead>
                  <tr style={{ background: "var(--bg-secondary)", borderBottom: "2px solid var(--border-color)" }}>
                    <th style={{ padding: "12px 16px" }}>Batch Category</th>
                    <th style={{ padding: "12px 16px" }}>Regular Price</th>
                    <th style={{ padding: "12px 16px" }}>Diwali Sale Price</th>
                    <th style={{ padding: "12px 16px" }}>With Ambassador Code</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                    <td style={{ padding: "12px 16px" }}><strong>Arjuna JEE / NEET 2027</strong></td>
                    <td style={{ padding: "12px 16px" }}>₹5,499</td>
                    <td style={{ padding: "12px 16px" }}>₹4,599 – ₹4,799</td>
                    <td style={{ padding: "12px 16px", color: "var(--pw-blue)", fontWeight: 700 }}>₹500 Extra OFF ({code} / SAY100)</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                    <td style={{ padding: "12px 16px" }}><strong>Lakshya JEE / NEET 2027</strong></td>
                    <td style={{ padding: "12px 16px" }}>₹5,199</td>
                    <td style={{ padding: "12px 16px" }}>₹4,399 – ₹4,599</td>
                    <td style={{ padding: "12px 16px", color: "var(--pw-blue)", fontWeight: 700 }}>₹500 Extra OFF</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                    <td style={{ padding: "12px 16px" }}><strong>Prayas JEE / NEET 2027 (Droppers)</strong></td>
                    <td style={{ padding: "12px 16px" }}>₹5,200</td>
                    <td style={{ padding: "12px 16px" }}>₹4,400</td>
                    <td style={{ padding: "12px 16px", color: "var(--pw-blue)", fontWeight: 700 }}>₹500 Extra OFF</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                    <td style={{ padding: "12px 16px" }}><strong>GATE Wallah 2027 (Parakram)</strong></td>
                    <td style={{ padding: "12px 16px" }}>₹6,999</td>
                    <td style={{ padding: "12px 16px" }}>₹5,999</td>
                    <td style={{ padding: "12px 16px", color: "var(--pw-blue)", fontWeight: 700 }}>₹500 Extra OFF ({code})</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                    <td style={{ padding: "12px 16px" }}><strong>PW OnlyIAS UPSC 2027 (Sankalp)</strong></td>
                    <td style={{ padding: "12px 16px" }}>₹10,999</td>
                    <td style={{ padding: "12px 16px" }}>₹8,999</td>
                    <td style={{ padding: "12px 16px", color: "var(--pw-blue)", fontWeight: 700 }}>₹500 Extra OFF ({code})</td>
                  </tr>
                  <tr>
                    <td style={{ padding: "12px 16px" }}><strong>PW Store Books &amp; Study Modules</strong></td>
                    <td style={{ padding: "12px 16px" }}>MRP</td>
                    <td style={{ padding: "12px 16px" }}>15% – 25% OFF</td>
                    <td style={{ padding: "12px 16px", color: "var(--pw-blue)", fontWeight: 700 }}>₹200 Flat OFF (RBC200)</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2>How Coupon Code Stacking Works During PW Diwali Sale</h2>
            <p>
              Many students ask: <em>&ldquo;Can I apply an ambassador coupon code if the course is already discounted in the Diwali Sale?&rdquo;</em>
            </p>
            <p>
              <strong>Yes!</strong> Physics Wallah separates base pricing from checkout promotions:
            </p>
            <ol>
              <li><strong>Step 1:</strong> The Diwali Sale price automatically reduces the base batch fee across pw.live and the PW app.</li>
              <li><strong>Step 2:</strong> When you click <em>Buy Now</em> and proceed to the payment review screen, there is a dedicated <em>&ldquo;Enter Coupon Code&rdquo;</em> field.</li>
              <li><strong>Step 3:</strong> Enter verified ambassador code <strong>{code}</strong> or <strong>SAY100</strong> (for JEE/NEET/Foundation).</li>
              <li><strong>Step 4:</strong> Click <strong>Apply</strong>. The system deducts an additional ₹150 to ₹500 on top of the already reduced sale price.</li>
            </ol>

            <h2>Should You Wait for Diwali Sale or Enroll Today?</h2>
            <p>
              This is the most critical question every serious aspirant must answer:
            </p>
            <div style={{ background: "var(--bg-secondary)", borderLeft: "4px solid var(--pw-blue)", padding: "16px 20px", borderRadius: "0 12px 12px 0", margin: "20px 0" }}>
              <p style={{ margin: 0, fontWeight: 600, color: "var(--text-primary)" }}>
                Priyanshu&apos;s Editorial Advice (Official PW Ambassador, IIT Patna):
              </p>
              <p style={{ margin: "8px 0 0", fontSize: 14 }}>
                &ldquo;If you are preparing for JEE or NEET 2027, every single week of missed live lectures creates a backlog that takes double the time to resolve later. The price difference between enrolling today with ambassador code {code} versus waiting 4–6 weeks for Diwali is roughly ₹300 to ₹500. Losing an entire month of live problem-solving and doubt sessions for ₹300 is never a good trade-off. However, if you are buying study materials from PW Store or enrolling in a secondary test series, waiting for the festive window makes complete sense.&rdquo;
              </p>
            </div>

            <h2>Summary of Active Codes to Keep Ready</h2>
            <ul>
              <li><strong>Universal PW Coupon Code:</strong> <code>{code}</code> (Applies to all batches across all streams)</li>
              <li><strong>JEE / NEET / Foundation Special Code:</strong> <code>SAY100</code> (Try this as an alternate for ₹100–₹500 off)</li>
              <li><strong>PW Store Books &amp; Material Code:</strong> <code>RBC200</code> (Gives ₹200 off at store.pw.live)</li>
            </ul>

            <div style={{ marginTop: 40, borderTop: "1px solid var(--border-color)", paddingTop: 24 }}>
              <h3>Explore Related Guides:</h3>
              <ul style={{ paddingLeft: 20 }}>
                <li><Link href="/blog/pw-prayas-batch-coupon-code-2027-dropper" style={{ color: "var(--pw-blue)" }}>PW Prayas 2027 Dropper Batch Coupon Code &amp; Guide</Link></li>
                <li><Link href="/blog/pw-coupon-code-1000-off-maximum-discount-guide" style={{ color: "var(--pw-blue)" }}>PW Coupon Code 1000 OFF – How to Get the Maximum Discount</Link></li>
                <li><Link href="/pw-jee-coupon-code" style={{ color: "var(--pw-blue)" }}>PW JEE Coupon Code 2027 (Lakshya &amp; Arjuna JEE)</Link></li>
                <li><Link href="/pw-neet-coupon-code" style={{ color: "var(--pw-blue)" }}>PW NEET Coupon Code 2027 (Lakshya, Arjuna &amp; Yakeen)</Link></li>
                <li><Link href="/pw-coupon-code" style={{ color: "var(--pw-blue)" }}>Main PW Coupon Code Portal</Link></li>
              </ul>
            </div>
          </article>
        </div>
      </div>
    </>
  );
}
