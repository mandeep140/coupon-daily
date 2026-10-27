import Link from "next/link";
import CopyCouponButton from "../../components/CopyCouponButton";
import { getSiteData } from "../../../lib/siteData";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "PW Gyan Utsav × Diwali Mela 2026: NEET Batch Prices (₹11 to ₹999+) & Coupon Guide",
  description:
    "Official Physics Wallah Gyan Utsav × Diwali Mela 2026 NEET price reveal (28–31 October 2026). Complete batch price list: Lakshya NEET at ₹999, Arjuna at ₹1,999, Yakeen at ₹2,499, ₹11 revision kits & ₹101 star faculty modules plus ambassador coupon stacking.",
  authors: [{ name: "Priyanshu Shekhar", url: "https://www.coupondaily.in/about" }],
  alternates: {
    canonical: "https://www.coupondaily.in/blog/pw-gyan-utsav-diwali-mela-2026-neet-offers",
  },
  openGraph: {
    title: "PW Gyan Utsav × Diwali Mela 2026 – Official NEET Batch Prices & Discount Guide",
    description:
      "Physics Wallah Diwali Mela NEET Offers revealed for 28–31 October 2026. Lakshya NEET ₹999, Arjuna ₹1,999, Yakeen ₹2,499, ₹11 kits & ₹101 modules. Stack ambassador coupon codes for maximum savings.",
    url: "https://www.coupondaily.in/blog/pw-gyan-utsav-diwali-mela-2026-neet-offers",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "PW Gyan Utsav Diwali Mela 2026 NEET Offers & Batch Price Reveal",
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
        "@id": "https://www.coupondaily.in/blog/pw-gyan-utsav-diwali-mela-2026-neet-offers#article",
        headline: "PW Gyan Utsav × Diwali Mela 2026: NEET Batch Prices (₹11 to ₹999+) & Coupon Guide",
        description:
          "Official Physics Wallah Gyan Utsav × Diwali Mela 2026 NEET price reveal (28–31 October 2026). Complete breakdown of Lakshya NEET at ₹999, Arjuna at ₹1,999, Yakeen at ₹2,499, ₹11 revision kits & ₹101 star faculty modules plus ambassador coupon stacking.",
        image: "https://www.coupondaily.in/og-image.png",
        url: "https://www.coupondaily.in/blog/pw-gyan-utsav-diwali-mela-2026-neet-offers",
        datePublished: "2026-10-27",
        dateModified: "2026-10-27T20:30:00.000Z",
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
          "@id": "https://www.coupondaily.in/blog/pw-gyan-utsav-diwali-mela-2026-neet-offers",
        },
        isPartOf: { "@id": "https://www.coupondaily.in/#website" },
        inLanguage: "en-IN",
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.coupondaily.in/blog/pw-gyan-utsav-diwali-mela-2026-neet-offers#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.coupondaily.in" },
          { "@type": "ListItem", position: 2, name: "Blog", item: "https://www.coupondaily.in/blog" },
          {
            "@type": "ListItem",
            position: 3,
            name: "PW Gyan Utsav Diwali Mela 2026 NEET Offers",
            item: "https://www.coupondaily.in/blog/pw-gyan-utsav-diwali-mela-2026-neet-offers",
          },
        ],
      },
      {
        "@type": "HowTo",
        "@id": "https://www.coupondaily.in/blog/pw-gyan-utsav-diwali-mela-2026-neet-offers#howto",
        name: "How to Enroll in PW Diwali Mela NEET Batches and Stack Coupon Codes",
        description: "Step-by-step instructions to enroll in Physics Wallah Gyan Utsav Diwali Mela NEET batches and apply ambassador coupon codes for maximum discounts.",
        totalTime: "PT2M",
        step: [
          {
            "@type": "HowToStep",
            position: 1,
            name: "Copy the Verified Ambassador Code",
            text: `Copy the active ambassador coupon code ${code} or ${jeeCode} from this page.`,
          },
          {
            "@type": "HowToStep",
            position: 2,
            name: "Visit pw.live or Launch the PW App",
            text: "Navigate to the Batches section and filter by NEET or browse the Diwali Mela 2026 banner.",
          },
          {
            "@type": "HowToStep",
            position: 3,
            name: "Select Your Preferred Batch Tier",
            text: "Choose from ₹11 revision kits, ₹101 subject masterclasses, Lakshya NEET at ₹999, Arjuna NEET at ₹1,999, or Yakeen at ₹2,499.",
          },
          {
            "@type": "HowToStep",
            position: 4,
            name: "Paste Coupon Code at Checkout",
            text: `Enter ${code} in the coupon field and click Apply to claim your instant extra discount before completing the payment.`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.coupondaily.in/blog/pw-gyan-utsav-diwali-mela-2026-neet-offers#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "What are the exact dates for PW Gyan Utsav × Diwali Mela 2026 NEET Offers?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The official Physics Wallah Gyan Utsav × Diwali Mela 2026 NEET Offers are valid from 28th October to 31st October 2026. All price drops (including ₹11, ₹101, ₹999, ₹1,999, and ₹2,499 tiers) are live exclusively during this 4-day window.",
            },
          },
          {
            "@type": "Question",
            name: "Which NEET batches are available for ₹999 during Diwali Mela 2026?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "During the Diwali Mela, 7 major batches are priced at flat ₹999: Lakshya NEET 2027 (1.0, 2.0, and 3.0), Abhiyaan 700+ (NEET 2027), NEET 360 (For Class 12th & Droppers), Lakshya NEET Hindi 2027, and Lakshya NEET Hindi 2.0 2027.",
            },
          },
          {
            "@type": "Question",
            name: "What is included in the ₹11 and ₹101 PW NEET offers?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The ₹11 tier includes NEET Digital Revision & PYQs Kit, NCERT Pitara & Infinite Practice, Class 11th Chemistry with Tracker 360, Class 12th Chemistry with Tracker 360, and NEET 2027 Counselling. The ₹101 tier features complete subject masterclasses by legendary faculties: MR Sir (Physics), Saleem Sir (Physics), Rajwant Sir (Class 11 Physics), Vipin Sir (Botany), and Samapti Mam (Zoology), all including Tracker 360.",
            },
          },
          {
            "@type": "Question",
            name: "Can I use an ambassador coupon code on top of Diwali Mela prices?",
            acceptedAnswer: {
              "@type": "Answer",
              text: `Yes. Official Physics Wallah Campus Ambassador codes such as ${code} and ${jeeCode} can be entered in the 'Apply Coupon' box at checkout. Stacking allows students to claim additional savings on top of the already reduced festive price.`,
            },
          },
          {
            "@type": "Question",
            name: "What is the difference between Yakeen 2.0 2027 (₹2,999) and Yakeen 2.0 2027 Infinity Pro (₹7,999)?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yakeen 2.0 2027 at ₹2,999 gives access to live classes, daily practice problems with video solutions, DPP tests, and digital study material. The Yakeen 2.0 2027 Infinity Pro at ₹7,999 includes all live lectures plus physical study modules delivered home, 24/7 one-on-one Saarthi mentorship, and offline test series access.",
            },
          },
          {
            "@type": "Question",
            name: "How can I buy PW Store books and modules during Diwali Mela?",
            acceptedAnswer: {
              "@type": "Answer",
              text: `Printed books, DPP modules, and study kits can be ordered from store.pw.live. Use official store coupon code ${storeCode} to get an additional ₹200 off on your eligible study kit orders during the festive sale window.`,
            },
          },
        ],
      },
    ],
  };
}

export default async function PwGyanUtsavDiwaliMela2026Page() {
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
        <div className="container" style={{ maxWidth: 900, padding: "40px 20px" }}>
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" style={{ marginBottom: 20, fontSize: 13, color: "var(--text-muted)" }}>
            <Link href="/" style={{ color: "var(--text-muted)", textDecoration: "none" }}>Home</Link>
            {" › "}
            <Link href="/blog" style={{ color: "var(--text-muted)", textDecoration: "none" }}>Blog</Link>
            {" › "}
            <span style={{ color: "var(--text-primary)", fontWeight: 600 }}>PW Gyan Utsav × Diwali Mela 2026 NEET Offers</span>
          </nav>

          <header style={{ marginBottom: 32 }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "#FEF3C7",
                color: "#92400E",
                border: "1px solid #FCD34D",
                fontWeight: 800,
                fontSize: 12,
                padding: "6px 14px",
                borderRadius: 20,
                marginBottom: 14,
                letterSpacing: 0.5,
                textTransform: "uppercase",
              }}
            >
              <span>🔥 OFFICIAL PRICE REVEAL</span>
              <span>·</span>
              <span>VALID 28–31 OCTOBER 2026</span>
            </div>
            <h1
              style={{
                fontSize: "clamp(24px, 4vw, 38px)",
                fontWeight: 800,
                lineHeight: 1.25,
                color: "var(--text-primary)",
                marginBottom: 16,
              }}
            >
              PW Gyan Utsav × Diwali Mela 2026: Official NEET Batch Prices Out (₹11 to ₹999+) &amp; Stacking Guide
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
              <span>Published October 27, 2026</span>
              <span>•</span>
              <span>6 min read</span>
            </div>
          </header>

          {/* Urgent Sale Announcement Callout */}
          <div
            style={{
              background: "linear-gradient(135deg, #FFFBEB 0%, #FEF3C7 100%)",
              border: "1px solid #F59E0B",
              borderRadius: 14,
              padding: "20px 24px",
              marginBottom: 32,
              boxShadow: "0 2px 10px rgba(245, 158, 11, 0.08)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
              <span style={{ fontSize: 22 }}>🪔</span>
              <strong style={{ fontSize: 17, color: "#92400E" }}>
                Physics Wallah Gyan Utsav × Diwali Mela 2026: Official NEET Price Reveal
              </strong>
            </div>
            <p style={{ margin: "0 0 12px", fontSize: 14, lineHeight: 1.6, color: "#78350F" }}>
              Physics Wallah has officially unveiled the price drops for <strong>Gyan Utsav × Diwali Mela 2026</strong>. From <strong>28th October to 31st October 2026</strong>, medical aspirants across India can enroll in full-year batches, star-faculty masterclasses, and revision packages starting at just <strong>₹11</strong> and <strong>₹101</strong>, with flagship Class 12th batches like <strong>Lakshya NEET dropping to flat ₹999</strong>!
            </p>
            <div style={{ fontSize: 13, color: "#B45309", fontWeight: 600 }}>
              Window Notice: Prices revert to standard rates after 31st October 2026 midnight. Stack verified campus ambassador codes below for additional fee reductions.
            </div>
          </div>

          {/* Verified Codes Showcase Box */}
          <div
            style={{
              background: "var(--card-bg)",
              border: "2px solid var(--pw-blue)",
              borderRadius: 14,
              padding: "24px",
              marginBottom: 36,
            }}
          >
            <h2 style={{ fontSize: 18, fontWeight: 700, margin: "0 0 16px", color: "var(--text-primary)" }}>
              Verified PW Coupon Codes for Diwali Mela 2026
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
              {/* Universal Code */}
              <div
                style={{
                  padding: 16,
                  borderRadius: 10,
                  background: "var(--bg-light)",
                  border: "1px solid var(--border-color)",
                }}
              >
                <div style={{ fontSize: 12, fontWeight: 700, color: "var(--pw-blue)", textTransform: "uppercase", marginBottom: 6 }}>
                  Universal Ambassador Code
                </div>
                <div style={{ fontSize: 24, fontWeight: 800, color: "var(--text-primary)", letterSpacing: 1, marginBottom: 6 }}>
                  {code}
                </div>
                <p style={{ fontSize: 12, color: "var(--text-muted)", margin: "0 0 12px" }}>
                  Valid across all PW batches on pw.live and PW App. Gives instant fee reduction.
                </p>
                <CopyCouponButton
                  couponCode={code}
                  id="diwali-mela-universal-btn"
                  className="btn-primary"
                  label="Copy Code"
                  successLabel="Copied! Apply on pw.live"
                />
              </div>

              {/* NEET / JEE Category Code */}
              <div
                style={{
                  padding: 16,
                  borderRadius: 10,
                  background: "var(--bg-light)",
                  border: "1px solid var(--border-color)",
                }}
              >
                <div style={{ fontSize: 12, fontWeight: 700, color: "#16a34a", textTransform: "uppercase", marginBottom: 6 }}>
                  NEET &amp; Foundation Code
                </div>
                <div style={{ fontSize: 24, fontWeight: 800, color: "var(--text-primary)", letterSpacing: 1, marginBottom: 6 }}>
                  {jeeCode}
                </div>
                <p style={{ fontSize: 12, color: "var(--text-muted)", margin: "0 0 12px" }}>
                  Special coupon for NEET UG, JEE, and Class 6–10 Foundation courses.
                </p>
                <CopyCouponButton
                  couponCode={jeeCode}
                  id="diwali-mela-category-btn"
                  className="btn-primary"
                  label="Copy Code"
                  successLabel="Copied! Apply on pw.live"
                />
              </div>

              {/* PW Store Code */}
              <div
                style={{
                  padding: 16,
                  borderRadius: 10,
                  background: "var(--bg-light)",
                  border: "1px solid var(--border-color)",
                }}
              >
                <div style={{ fontSize: 12, fontWeight: 700, color: "#d97706", textTransform: "uppercase", marginBottom: 6 }}>
                  PW Store Books &amp; Study Kits
                </div>
                <div style={{ fontSize: 24, fontWeight: 800, color: "var(--text-primary)", letterSpacing: 1, marginBottom: 6 }}>
                  {storeCode}
                </div>
                <p style={{ fontSize: 12, color: "var(--text-muted)", margin: "0 0 12px" }}>
                  Flat ₹200 OFF on books, DPP question modules &amp; test kits at store.pw.live.
                </p>
                <CopyCouponButton
                  couponCode={storeCode}
                  id="diwali-mela-store-btn"
                  className="btn-primary"
                  label="Copy Code"
                  successLabel="Copied! Apply on store.pw.live"
                />
              </div>
            </div>
          </div>

          {/* Main Article Content */}
          <article className="prose" style={{ lineHeight: 1.7, fontSize: 15, color: "var(--text-secondary)" }}>
            <h2 style={{ fontSize: 22, fontWeight: 700, color: "var(--text-primary)", marginTop: 36, marginBottom: 14 }}>
              Complete Official Price Reveal: All 35 NEET Batches on Sale
            </h2>
            <p>
              The <strong>Gyan Utsav × Diwali Mela 2026</strong> marks one of the most aggressive fee reduction events in Physics Wallah&apos;s history. Designed to eliminate financial roadblocks for medical aspirants preparing for NEET 2027 and NEET 2028, the pricing structure spans 10 distinct tiers—from ₹11 revision boosters to comprehensive 2-year integrated batches.
            </p>
            <p>
              Here is the exhaustive, official price breakdown verified directly from PW&apos;s Diwali Mela release:
            </p>

            {/* Master Price Comparison Table */}
            <div style={{ overflowX: "auto", margin: "24px 0", borderRadius: 10, border: "1px solid var(--border-color)" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: 14 }}>
                <thead>
                  <tr style={{ background: "var(--bg-light)", borderBottom: "2px solid var(--border-color)" }}>
                    <th style={{ padding: "12px 16px", color: "var(--text-primary)", fontWeight: 700 }}>Price Tier</th>
                    <th style={{ padding: "12px 16px", color: "var(--text-primary)", fontWeight: 700 }}>Batch Name</th>
                    <th style={{ padding: "12px 16px", color: "var(--text-primary)", fontWeight: 700 }}>Category / Target</th>
                    <th style={{ padding: "12px 16px", color: "var(--text-primary)", fontWeight: 700 }}>Diwali Mela Price</th>
                    <th style={{ padding: "12px 16px", color: "var(--text-primary)", fontWeight: 700 }}>Regular Fee</th>
                  </tr>
                </thead>
                <tbody>
                  {/* Tier ₹11 */}
                  <tr style={{ borderBottom: "1px solid var(--border-color)", background: "rgba(254, 243, 199, 0.2)" }}>
                    <td style={{ padding: "12px 16px", fontWeight: 700, color: "#B45309" }}>₹11 (5 Batches)</td>
                    <td style={{ padding: "12px 16px" }}>NEET Digital Revision &amp; PYQs KIT</td>
                    <td style={{ padding: "12px 16px" }}>Revision / Formula / PYQ Kit</td>
                    <td style={{ padding: "12px 16px", fontWeight: 700, color: "#16a34a" }}>₹11</td>
                    <td style={{ padding: "12px 16px", color: "var(--text-muted)", textDecoration: "line-through" }}>₹999</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                    <td style={{ padding: "12px 16px", fontWeight: 700, color: "#B45309" }}>₹11</td>
                    <td style={{ padding: "12px 16px" }}>NCERT Pitara &amp; Infinite Practice</td>
                    <td style={{ padding: "12px 16px" }}>NCERT Drill &amp; Question Bank</td>
                    <td style={{ padding: "12px 16px", fontWeight: 700, color: "#16a34a" }}>₹11</td>
                    <td style={{ padding: "12px 16px", color: "var(--text-muted)", textDecoration: "line-through" }}>₹1,499</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                    <td style={{ padding: "12px 16px", fontWeight: 700, color: "#B45309" }}>₹11</td>
                    <td style={{ padding: "12px 16px" }}>Class 11th NEET Chemistry (With Tracker 360)</td>
                    <td style={{ padding: "12px 16px" }}>Class 11 Subject Revision</td>
                    <td style={{ padding: "12px 16px", fontWeight: 700, color: "#16a34a" }}>₹11</td>
                    <td style={{ padding: "12px 16px", color: "var(--text-muted)", textDecoration: "line-through" }}>₹1,999</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                    <td style={{ padding: "12px 16px", fontWeight: 700, color: "#B45309" }}>₹11</td>
                    <td style={{ padding: "12px 16px" }}>Class 12th NEET Chemistry (With Tracker 360)</td>
                    <td style={{ padding: "12px 16px" }}>Class 12 Subject Revision</td>
                    <td style={{ padding: "12px 16px", fontWeight: 700, color: "#16a34a" }}>₹11</td>
                    <td style={{ padding: "12px 16px", color: "var(--text-muted)", textDecoration: "line-through" }}>₹1,999</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                    <td style={{ padding: "12px 16px", fontWeight: 700, color: "#B45309" }}>₹11</td>
                    <td style={{ padding: "12px 16px" }}>NEET 2027 Counselling Guidance</td>
                    <td style={{ padding: "12px 16px" }}>College Admission &amp; Quota Strategy</td>
                    <td style={{ padding: "12px 16px", fontWeight: 700, color: "#16a34a" }}>₹11</td>
                    <td style={{ padding: "12px 16px", color: "var(--text-muted)", textDecoration: "line-through" }}>₹999</td>
                  </tr>

                  {/* Tier ₹101 */}
                  <tr style={{ borderBottom: "1px solid var(--border-color)", background: "rgba(254, 243, 199, 0.2)" }}>
                    <td style={{ padding: "12px 16px", fontWeight: 700, color: "#B45309" }}>₹101 (5 Batches)</td>
                    <td style={{ padding: "12px 16px" }}>Complete Physics by MR Sir (With 360 Tracker)</td>
                    <td style={{ padding: "12px 16px" }}>Star Faculty Masterclass</td>
                    <td style={{ padding: "12px 16px", fontWeight: 700, color: "#16a34a" }}>₹101</td>
                    <td style={{ padding: "12px 16px", color: "var(--text-muted)", textDecoration: "line-through" }}>₹2,499</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                    <td style={{ padding: "12px 16px", fontWeight: 700, color: "#B45309" }}>₹101</td>
                    <td style={{ padding: "12px 16px" }}>Complete Physics by Saleem Sir (With Tracker 360)</td>
                    <td style={{ padding: "12px 16px" }}>Star Faculty Masterclass</td>
                    <td style={{ padding: "12px 16px", fontWeight: 700, color: "#16a34a" }}>₹101</td>
                    <td style={{ padding: "12px 16px", color: "var(--text-muted)", textDecoration: "line-through" }}>₹2,499</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                    <td style={{ padding: "12px 16px", fontWeight: 700, color: "#B45309" }}>₹101</td>
                    <td style={{ padding: "12px 16px" }}>Class 11th NEET Physics by Rajwant Sir (With Tracker 360)</td>
                    <td style={{ padding: "12px 16px" }}>Class 11 Mechanics &amp; Waves</td>
                    <td style={{ padding: "12px 16px", fontWeight: 700, color: "#16a34a" }}>₹101</td>
                    <td style={{ padding: "12px 16px", color: "var(--text-muted)", textDecoration: "line-through" }}>₹2,499</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                    <td style={{ padding: "12px 16px", fontWeight: 700, color: "#B45309" }}>₹101</td>
                    <td style={{ padding: "12px 16px" }}>Complete Botany by Vipin Sir (With Tracker 360)</td>
                    <td style={{ padding: "12px 16px" }}>Complete Botany Mastery</td>
                    <td style={{ padding: "12px 16px", fontWeight: 700, color: "#16a34a" }}>₹101</td>
                    <td style={{ padding: "12px 16px", color: "var(--text-muted)", textDecoration: "line-through" }}>₹2,499</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                    <td style={{ padding: "12px 16px", fontWeight: 700, color: "#B45309" }}>₹101</td>
                    <td style={{ padding: "12px 16px" }}>Complete NEET Zoology by Samapti Mam (With Tracker 360)</td>
                    <td style={{ padding: "12px 16px" }}>Complete Zoology Mastery</td>
                    <td style={{ padding: "12px 16px", fontWeight: 700, color: "#16a34a" }}>₹101</td>
                    <td style={{ padding: "12px 16px", color: "var(--text-muted)", textDecoration: "line-through" }}>₹2,499</td>
                  </tr>

                  {/* Tier ₹799 */}
                  <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                    <td style={{ padding: "12px 16px", fontWeight: 700, color: "#B45309" }}>₹799 (2 Batches)</td>
                    <td style={{ padding: "12px 16px" }}>NEET 360 (For Class 11th)</td>
                    <td style={{ padding: "12px 16px" }}>Class 11 Rapid Coverage</td>
                    <td style={{ padding: "12px 16px", fontWeight: 700, color: "#16a34a" }}>₹799</td>
                    <td style={{ padding: "12px 16px", color: "var(--text-muted)", textDecoration: "line-through" }}>₹3,500</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                    <td style={{ padding: "12px 16px", fontWeight: 700, color: "#B45309" }}>₹799</td>
                    <td style={{ padding: "12px 16px" }}>NEET Hindi 360 (For Class 12th &amp; Droppers)</td>
                    <td style={{ padding: "12px 16px" }}>Hindi Rapid Revision</td>
                    <td style={{ padding: "12px 16px", fontWeight: 700, color: "#16a34a" }}>₹799</td>
                    <td style={{ padding: "12px 16px", color: "var(--text-muted)", textDecoration: "line-through" }}>₹3,500</td>
                  </tr>

                  {/* Tier ₹999 */}
                  <tr style={{ borderBottom: "1px solid var(--border-color)", background: "rgba(254, 243, 199, 0.2)" }}>
                    <td style={{ padding: "12px 16px", fontWeight: 700, color: "#B45309" }}>₹999 (7 Batches)</td>
                    <td style={{ padding: "12px 16px" }}>Lakshya NEET 2027 (1.0, 2.0 &amp; 3.0)</td>
                    <td style={{ padding: "12px 16px" }}>Class 12 Flagship Year-Long</td>
                    <td style={{ padding: "12px 16px", fontWeight: 700, color: "#16a34a" }}>₹999</td>
                    <td style={{ padding: "12px 16px", color: "var(--text-muted)", textDecoration: "line-through" }}>₹4,500</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                    <td style={{ padding: "12px 16px", fontWeight: 700, color: "#B45309" }}>₹999</td>
                    <td style={{ padding: "12px 16px" }}>Abhiyaan 700+ (NEET 2027)</td>
                    <td style={{ padding: "12px 16px" }}>Advanced 700+ Score Rank Booster</td>
                    <td style={{ padding: "12px 16px", fontWeight: 700, color: "#16a34a" }}>₹999</td>
                    <td style={{ padding: "12px 16px", color: "var(--text-muted)", textDecoration: "line-through" }}>₹4,200</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                    <td style={{ padding: "12px 16px", fontWeight: 700, color: "#B45309" }}>₹999</td>
                    <td style={{ padding: "12px 16px" }}>NEET 360 (For Class 12th &amp; Droppers)</td>
                    <td style={{ padding: "12px 16px" }}>Comprehensive Crash &amp; Drill</td>
                    <td style={{ padding: "12px 16px", fontWeight: 700, color: "#16a34a" }}>₹999</td>
                    <td style={{ padding: "12px 16px", color: "var(--text-muted)", textDecoration: "line-through" }}>₹3,800</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                    <td style={{ padding: "12px 16px", fontWeight: 700, color: "#B45309" }}>₹999</td>
                    <td style={{ padding: "12px 16px" }}>Lakshya NEET Hindi 2027 (1.0 &amp; 2.0)</td>
                    <td style={{ padding: "12px 16px" }}>Hindi Medium Class 12th Full Year</td>
                    <td style={{ padding: "12px 16px", fontWeight: 700, color: "#16a34a" }}>₹999</td>
                    <td style={{ padding: "12px 16px", color: "var(--text-muted)", textDecoration: "line-through" }}>₹3,500</td>
                  </tr>

                  {/* Tier ₹1,499 */}
                  <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                    <td style={{ padding: "12px 16px", fontWeight: 700, color: "#B45309" }}>₹1,499 (5 Batches)</td>
                    <td style={{ padding: "12px 16px" }}>Arjuna NEET Hindi 2027 (1.0 &amp; 2.0)</td>
                    <td style={{ padding: "12px 16px" }}>Class 11 Hindi Full Year</td>
                    <td style={{ padding: "12px 16px", fontWeight: 700, color: "#16a34a" }}>₹1,499</td>
                    <td style={{ padding: "12px 16px", color: "var(--text-muted)", textDecoration: "line-through" }}>₹3,500</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                    <td style={{ padding: "12px 16px", fontWeight: 700, color: "#B45309" }}>₹1,499</td>
                    <td style={{ padding: "12px 16px" }}>Yakeen NEET Hindi 2027 (1.0, 2.0 &amp; 3.0)</td>
                    <td style={{ padding: "12px 16px" }}>Dropper Hindi Medium Full Year</td>
                    <td style={{ padding: "12px 16px", fontWeight: 700, color: "#16a34a" }}>₹1,499</td>
                    <td style={{ padding: "12px 16px", color: "var(--text-muted)", textDecoration: "line-through" }}>₹4,500</td>
                  </tr>

                  {/* Tier ₹1,999 */}
                  <tr style={{ borderBottom: "1px solid var(--border-color)", background: "rgba(254, 243, 199, 0.2)" }}>
                    <td style={{ padding: "12px 16px", fontWeight: 700, color: "#B45309" }}>₹1,999 (4 Batches)</td>
                    <td style={{ padding: "12px 16px" }}>Arjuna NEET 2027 (1.0, 2.0, 3.0 &amp; 4.0)</td>
                    <td style={{ padding: "12px 16px" }}>Class 11 Flagship Full Year</td>
                    <td style={{ padding: "12px 16px", fontWeight: 700, color: "#16a34a" }}>₹1,999</td>
                    <td style={{ padding: "12px 16px", color: "var(--text-muted)", textDecoration: "line-through" }}>₹4,800</td>
                  </tr>

                  {/* Tier ₹2,499 */}
                  <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                    <td style={{ padding: "12px 16px", fontWeight: 700, color: "#B45309" }}>₹2,499 (3 Batches)</td>
                    <td style={{ padding: "12px 16px" }}>Yakeen 2027, Yakeen 3.0 &amp; 4.0 2027</td>
                    <td style={{ padding: "12px 16px" }}>Dropper Flagship Full Year</td>
                    <td style={{ padding: "12px 16px", fontWeight: 700, color: "#16a34a" }}>₹2,499</td>
                    <td style={{ padding: "12px 16px", color: "var(--text-muted)", textDecoration: "line-through" }}>₹5,200</td>
                  </tr>

                  {/* Tier ₹2,999 */}
                  <tr style={{ borderBottom: "1px solid var(--border-color)", background: "rgba(254, 243, 199, 0.2)" }}>
                    <td style={{ padding: "12px 16px", fontWeight: 700, color: "#B45309" }}>₹2,999 (1 Batch)</td>
                    <td style={{ padding: "12px 16px" }}>Yakeen 2.0 2027 (Most Popular)</td>
                    <td style={{ padding: "12px 16px" }}>Premier Dropper Batch of India</td>
                    <td style={{ padding: "12px 16px", fontWeight: 700, color: "#16a34a" }}>₹2,999</td>
                    <td style={{ padding: "12px 16px", color: "var(--text-muted)", textDecoration: "line-through" }}>₹5,500</td>
                  </tr>

                  {/* Tier ₹5,200 */}
                  <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                    <td style={{ padding: "12px 16px", fontWeight: 700, color: "#B45309" }}>₹5,200 (2 Batches)</td>
                    <td style={{ padding: "12px 16px" }}>Arjuna NEET 2027 + Lakshya NEET 2028 Combo</td>
                    <td style={{ padding: "12px 16px" }}>2-Year Integrated (11th + 12th)</td>
                    <td style={{ padding: "12px 16px", fontWeight: 700, color: "#16a34a" }}>₹5,200</td>
                    <td style={{ padding: "12px 16px", color: "var(--text-muted)", textDecoration: "line-through" }}>₹9,800</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                    <td style={{ padding: "12px 16px", fontWeight: 700, color: "#B45309" }}>₹5,200</td>
                    <td style={{ padding: "12px 16px" }}>NEET 360 (11th) + Lakshya NEET 2028 Combo</td>
                    <td style={{ padding: "12px 16px" }}>2-Year Comprehensive Combo</td>
                    <td style={{ padding: "12px 16px", fontWeight: 700, color: "#16a34a" }}>₹5,200</td>
                    <td style={{ padding: "12px 16px", color: "var(--text-muted)", textDecoration: "line-through" }}>₹9,800</td>
                  </tr>

                  {/* Tier ₹7,999 */}
                  <tr style={{ background: "rgba(254, 243, 199, 0.4)" }}>
                    <td style={{ padding: "12px 16px", fontWeight: 800, color: "#B45309" }}>₹7,999 (1 Batch)</td>
                    <td style={{ padding: "12px 16px", fontWeight: 700 }}>Yakeen NEET 2.0 2027 Infinity Pro</td>
                    <td style={{ padding: "12px 16px" }}>Live + Printed Books + 1-on-1 Saarthi Mentorship</td>
                    <td style={{ padding: "12px 16px", fontWeight: 800, color: "#16a34a" }}>₹7,999</td>
                    <td style={{ padding: "12px 16px", color: "var(--text-muted)", textDecoration: "line-through" }}>₹14,999</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2 style={{ fontSize: 22, fontWeight: 700, color: "var(--text-primary)", marginTop: 36, marginBottom: 14 }}>
              Deep Dive into Key Offer Categories
            </h2>

            <h3 style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginTop: 24, marginBottom: 10 }}>
              1. The ₹11 Revision Packs &amp; NCERT Drill Boosters
            </h3>
            <p>
              Physics Wallah&apos;s ₹11 packages are arguably the most cost-effective study material in the ed-tech ecosystem. Rather than offering basic trial lectures, these packages deliver functional, exam-ready tools:
            </p>
            <ul>
              <li><strong>NEET Digital Revision &amp; PYQs KIT (₹11):</strong> Topic-wise past 10 years&apos; NEET question bank with step-by-step video solutions and high-yield formula cheat sheets.</li>
              <li><strong>NCERT Pitara &amp; Infinite Practice (₹11):</strong> NCERT line-by-line question generator providing unlimited question attempts to master biology and inorganic chemistry assertions and reasons.</li>
              <li><strong>Class 11th &amp; 12th Chemistry with Tracker 360 (₹11 each):</strong> Focused subject revision paired with PW&apos;s proprietary Tracker 360 to monitor completion percentage, weak topic analytics, and revision intervals.</li>
              <li><strong>NEET 2027 Counselling Guidance (₹11):</strong> State vs AIQ quota cut-off trends, college tier rankings, and personalized category-wise counseling guidance sessions.</li>
            </ul>

            <h3 style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginTop: 24, marginBottom: 10 }}>
              2. The ₹101 Star-Faculty Masterclasses (Eliminating Backlogs)
            </h3>
            <p>
              For many NEET aspirants, a single subject or chapter block pulls down their entire mock test aggregate. During Diwali Mela 2026, PW offers complete subject masterclasses led by India&apos;s top medical educators for just ₹101:
            </p>
            <ul>
              <li><strong>Physics with MR Sir (₹101):</strong> Renowned for turning physics fear into top scores, MR Sir covers complete NEET physics mechanics, electrostatics, optics, and modern physics with 360 Tracker integration.</li>
              <li><strong>Physics with Saleem Sir (₹101):</strong> Known for conceptual derivation clarity, speed-building techniques, and numerical accuracy.</li>
              <li><strong>Class 11th Physics with Rajwant Sir (₹101):</strong> The go-to course for Class 11 students wanting rock-solid conceptual foundations in rotational motion, gravitation, and thermodynamics.</li>
              <li><strong>Complete Botany with Vipin Sir (₹101):</strong> Comprehensive coverage of plant anatomy, genetics, ecology, and cell biology with memory mnemonics.</li>
              <li><strong>Complete Zoology with Samapti Mam (₹101):</strong> In-depth human physiology, reproduction, and biotechnology with NCERT diagram drills.</li>
            </ul>

            <h3 style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginTop: 24, marginBottom: 10 }}>
              3. Lakshya NEET 2027 at Flat ₹999 (Massive Class 12th Price Drop)
            </h3>
            <p>
              Usually priced above ₹4,500, <strong>Lakshya NEET 2027 (including versions 1.0, 2.0, and 3.0)</strong> is discounted to flat <strong>₹999</strong>. This is an unprecedented offer for current Class 12 students who need:
            </p>
            <ul>
              <li>Comprehensive Class 12th board + NEET UG integrated preparation.</li>
              <li>Full Class 11th syllabus revision sessions before the final exam stretch.</li>
              <li>Daily DPPs with detailed video solutions, live doubt counters, and bi-weekly test series.</li>
              <li>Also included in the ₹999 tier is <strong>Abhiyaan 700+</strong>, a high-intensity batch curated for serious aspirants aiming for government medical colleges in the 680–720 marks tier.</li>
            </ul>

            <h3 style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginTop: 24, marginBottom: 10 }}>
              4. Arjuna NEET 2027 at ₹1,999 &amp; Two-Year Integrated Combos at ₹5,200
            </h3>
            <p>
              Class 11 students have two extraordinary pathways during Diwali Mela:
            </p>
            <ul>
              <li><strong>Arjuna NEET 2027 (1.0 to 4.0) at ₹1,999:</strong> Covers the complete Class 11 syllabus until school and competitive exams conclude.</li>
              <li><strong>Arjuna 2027 + Lakshya 2028 Combo at ₹5,200:</strong> Saves you from repurchasing a Class 12 batch next year. You lock in both Class 11 (2027) and Class 12 (2028) till your final NEET examination, saving over ₹4,600 compared to standalone purchases.</li>
            </ul>

            <h3 style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginTop: 24, marginBottom: 10 }}>
              5. Droppers&apos; Favorite: Yakeen 2.0 (₹2,999) vs Yakeen Infinity Pro (₹7,999)
            </h3>
            <p>
              Repeater students often deliberate between the standard digital batch and the all-inclusive Infinity Pro edition. Here is how they compare:
            </p>
            <div style={{ overflowX: "auto", margin: "16px 0" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
                <thead>
                  <tr style={{ background: "var(--bg-light)", borderBottom: "2px solid var(--border-color)" }}>
                    <th style={{ padding: "10px 14px", textAlign: "left" }}>Feature</th>
                    <th style={{ padding: "10px 14px", textAlign: "center" }}>Yakeen 2.0 (₹2,999)</th>
                    <th style={{ padding: "10px 14px", textAlign: "center" }}>Yakeen 2.0 Infinity Pro (₹7,999)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                    <td style={{ padding: "10px 14px" }}>Live &amp; Recorded Lectures</td>
                    <td style={{ padding: "10px 14px", textAlign: "center", color: "#16a34a" }}>✓ Included</td>
                    <td style={{ padding: "10px 14px", textAlign: "center", color: "#16a34a" }}>✓ Included</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                    <td style={{ padding: "10px 14px" }}>DPPs with Video Solutions</td>
                    <td style={{ padding: "10px 14px", textAlign: "center", color: "#16a34a" }}>✓ Included</td>
                    <td style={{ padding: "10px 14px", textAlign: "center", color: "#16a34a" }}>✓ Included</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                    <td style={{ padding: "10px 14px" }}>Printed Physical Study Modules (Doorstep)</td>
                    <td style={{ padding: "10px 14px", textAlign: "center", color: "#dc2626" }}>✗ Digital PDFs Only</td>
                    <td style={{ padding: "10px 14px", textAlign: "center", color: "#16a34a" }}>✓ Full Book Set Included</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                    <td style={{ padding: "10px 14px" }}>1-on-1 Saarthi Personal Mentorship</td>
                    <td style={{ padding: "10px 14px", textAlign: "center", color: "#dc2626" }}>✗ Not Included</td>
                    <td style={{ padding: "10px 14px", textAlign: "center", color: "#16a34a" }}>✓ Dedicated Mentor</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                    <td style={{ padding: "10px 14px" }}>Offline Test Series Center Access</td>
                    <td style={{ padding: "10px 14px", textAlign: "center", color: "#dc2626" }}>✗ Online Only</td>
                    <td style={{ padding: "10px 14px", textAlign: "center", color: "#16a34a" }}>✓ Offline Center Tests</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2 style={{ fontSize: 22, fontWeight: 700, color: "var(--text-primary)", marginTop: 36, marginBottom: 14 }}>
              How to Stack Ambassador Coupon Codes During Gyan Utsav Diwali Mela
            </h2>
            <p>
              A major advantage of Physics Wallah sales is that <strong>official campus ambassador coupon codes stack directly on top of festival sale prices</strong>. Here is the verified procedure to ensure you don&apos;t leave extra savings on the table:
            </p>
            <ol>
              <li>
                <strong>Copy the Ambassador Code:</strong> Copy verified code <code>{code}</code> or <code>{jeeCode}</code> using the quick copy buttons above.
              </li>
              <li>
                <strong>Go to pw.live or Open PW App:</strong> Sign in with your registered mobile number and navigate to <strong>Batches &gt; Diwali Mela 2026</strong>.
              </li>
              <li>
                <strong>Select Your Batch:</strong> Click on <strong>&quot;Enrol Now&quot;</strong> on your chosen batch (e.g., Lakshya NEET 2027 at ₹999 or Yakeen 2.0 at ₹2,999).
              </li>
              <li>
                <strong>Locate the Apply Coupon Box:</strong> On the final payment review screen, locate the field labeled <strong>&quot;Coupon Code / Promo Code&quot;</strong>.
              </li>
              <li>
                <strong>Paste and Click Apply:</strong> Paste <code>{code}</code> and hit Apply. The order summary will immediately deduct an additional discount from your payable total.
              </li>
              <li>
                <strong>Ordering Books as Well?</strong> If you want printed study kits or modules from <strong>store.pw.live</strong>, apply ambassador code <code>{storeCode}</code> at checkout to get an extra flat ₹200 discount.
              </li>
            </ol>

            <h2 style={{ fontSize: 22, fontWeight: 700, color: "var(--text-primary)", marginTop: 36, marginBottom: 14 }}>
              Frequently Asked Questions: PW Diwali Mela 2026 NEET Offers
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 16, marginTop: 16 }}>
              <div style={{ padding: 16, borderRadius: 10, border: "1px solid var(--border-color)", background: "var(--card-bg)" }}>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: "var(--text-primary)", margin: "0 0 8px" }}>
                  1. Can Class 11 students access Arjuna 2027 lectures after the Diwali Mela ends?
                </h3>
                <p style={{ margin: 0, fontSize: 14 }}>
                  Yes. Once enrolled during the 28–31 October 2026 sale window, your batch access remains active with unlimited lecture replays, test series, and notes until the NEET examination cycle concludes.
                </p>
              </div>

              <div style={{ padding: 16, borderRadius: 10, border: "1px solid var(--border-color)", background: "var(--card-bg)" }}>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: "var(--text-primary)", margin: "0 0 8px" }}>
                  2. Do ₹101 modules by MR Sir and Saleem Sir cover the entire syllabus?
                </h3>
                <p style={{ margin: 0, fontSize: 14 }}>
                  Yes. The ₹101 subject masterclasses are comprehensive syllabus modules equipped with Tracker 360, topic-wise practice problem sets, and complete recorded lectures designed for deep backlog clearance.
                </p>
              </div>

              <div style={{ padding: 16, borderRadius: 10, border: "1px solid var(--border-color)", background: "var(--card-bg)" }}>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: "var(--text-primary)", margin: "0 0 8px" }}>
                  3. Are Hindi Medium NEET batches taught completely in Hindi?
                </h3>
                <p style={{ margin: 0, fontSize: 14 }}>
                  Yes. Arjuna NEET Hindi (₹1,499), Lakshya NEET Hindi (₹999), and Yakeen NEET Hindi (₹1,499) provide complete Hindi medium lectures, Shuddh Hindi DPPs, Hindi notes, and bilingual doubt solving.
                </p>
              </div>

              <div style={{ padding: 16, borderRadius: 10, border: "1px solid var(--border-color)", background: "var(--card-bg)" }}>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: "var(--text-primary)", margin: "0 0 8px" }}>
                  4. What should I do if a coupon code shows &apos;Invalid&apos; at checkout?
                </h3>
                <p style={{ margin: 0, fontSize: 14 }}>
                  Ensure there are no leading or trailing spaces when copying the code. Ambassador codes apply to orders meeting the minimum checkout threshold. If universal code <code>{code}</code> doesn&apos;t apply, test category code <code>{jeeCode}</code> or reach out directly to Priyanshu on WhatsApp.
                </p>
              </div>
            </div>

            {/* Author Advice & WhatsApp Support Box */}
            <div
              style={{
                marginTop: 40,
                padding: "24px",
                borderRadius: 14,
                border: "1px solid var(--border-color)",
                background: "var(--bg-light)",
                display: "flex",
                flexDirection: "column",
                gap: 14,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: "50%",
                    background: "var(--pw-blue)",
                    color: "#fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 800,
                    fontSize: 20,
                  }}
                >
                  P
                </div>
                <div>
                  <h3 style={{ fontSize: 16, fontWeight: 700, margin: 0, color: "var(--text-primary)" }}>
                    Personal Recommendation from Priyanshu Shekhar
                  </h3>
                  <p style={{ margin: 0, fontSize: 13, color: "var(--text-muted)" }}>
                    Official PW Campus Ambassador · Student at IIT Patna
                  </p>
                </div>
              </div>
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6 }}>
                &quot;If you are in Class 12, getting <strong>Lakshya NEET at ₹999</strong> is an absolute no-brainer—the Abhiyaan 700+ problem set alone is worth multiple times that amount. For droppers, if your budget permits, <strong>Yakeen Infinity Pro at ₹7,999</strong> saves you both time and stress by bundling doorstep books and 1-on-1 Saarthi doubt resolution. Don&apos;t forget to apply code <strong>{code}</strong> before completing your transaction!&quot;
              </p>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 6 }}>
                <Link
                  href="/pw-neet-coupon-code"
                  className="btn-primary"
                  style={{ padding: "10px 20px", textDecoration: "none", fontSize: 14 }}
                >
                  View All PW NEET Coupons →
                </Link>
                <Link
                  href="/blog/pw-diwali-sale-2026-coupon-code-offers"
                  style={{
                    padding: "10px 20px",
                    borderRadius: 8,
                    border: "1px solid var(--border-color)",
                    background: "var(--card-bg)",
                    color: "var(--text-primary)",
                    textDecoration: "none",
                    fontSize: 14,
                    fontWeight: 600,
                  }}
                >
                  Diwali Sale Stacking Guide →
                </Link>
              </div>
            </div>
          </article>
        </div>
      </div>
    </>
  );
}
