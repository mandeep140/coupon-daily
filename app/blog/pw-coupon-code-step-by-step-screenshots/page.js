import Link from "next/link";
import CopyCouponButton from "../../../app/components/CopyCouponButton";
import { getSiteData } from "../../../lib/siteData";

export const metadata = {
  title: "How to Apply PW Coupon Code – Step-by-Step With Screenshots (2026)",
  description:
    "Visual step-by-step tutorial showing exactly where to enter the PW coupon code on pw.live desktop and the PW mobile app. Includes screenshot visual guides for checkout.",
  openGraph: {
    title: "How to Apply PW Coupon Code – Step-by-Step With Screenshots (2026)",
    description:
      "Complete visual guide to applying Physics Wallah coupon codes on web and mobile app checkout screens.",
    url: "https://www.coupondaily.in/blog/pw-coupon-code-step-by-step-screenshots",
    siteName: "CouponDaily",
    type: "article",
    images: [
      {
        url: "https://www.coupondaily.in/og-image.png",
        width: 1200,
        height: 630,
        alt: "How to Apply PW Coupon Code Screenshots Tutorial",
      },
    ],
    locale: "en_IN",
  },
  alternates: {
    canonical: "https://www.coupondaily.in/blog/pw-coupon-code-step-by-step-screenshots",
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting",
      "@id": "https://www.coupondaily.in/blog/pw-coupon-code-step-by-step-screenshots#article",
      headline: "How to Apply PW Coupon Code – Step-by-Step With Screenshots",
      image: "https://www.coupondaily.in/og-image.png",
      description:
        "Visual walkthrough for applying the current Physics Wallah coupon code on pw.live web and PW mobile app.",
      url: "https://www.coupondaily.in/blog/pw-coupon-code-step-by-step-screenshots",
      datePublished: "2026-08-12",
      dateModified: "2026-09-24T12:00:00.000Z",
      author: {
        "@type": "Person",
        name: "Priyanshu Shekhar",
        url: "https://www.coupondaily.in/about",
        jobTitle: "Official PW Campus Ambassador | IIT Patna",
        award: "Official PW Campus Ambassador",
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
        "@id": "https://www.coupondaily.in/blog/pw-coupon-code-step-by-step-screenshots",
      },
      isPartOf: { "@id": "https://www.coupondaily.in/#website" },
      inLanguage: "en-IN",
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.coupondaily.in/blog/pw-coupon-code-step-by-step-screenshots#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.coupondaily.in" },
        { "@type": "ListItem", position: 2, name: "Blog", item: "https://www.coupondaily.in/blog" },
        { "@type": "ListItem", position: 3, name: "Apply PW Coupon Code Screenshots", item: "https://www.coupondaily.in/blog/pw-coupon-code-step-by-step-screenshots" },
      ],
    },
  ],
};

export default async function PWCouponCodeStepByStepScreenshotsPage() {
  const data = await getSiteData();
  const { codes, ambassador } = data;
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <div className="blog-article-page">
        <header className="blog-article-header">
          <div className="container">
            <div className="blog-article-tag">Visual Guide</div>
            <h1 className="blog-article-h1">
              How to Apply PW Coupon Code – Step-by-Step With Screenshots
            </h1>
            <div className="blog-article-meta">
              <span>By Priyanshu Shekhar</span>
              <span>August 12, 2026</span>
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
            <span style={{ color: "var(--text-primary)", fontWeight: 500 }}>Apply PW Coupon Code Screenshots</span>
          </nav>

          <article className="blog-article-body">
            <p>
              When buying a Physics Wallah course for the first time, many students miss the coupon box or are unsure where to paste their discount code during checkout. This visual walkthrough demonstrates the exact screen flow on both desktop (pw.live) and mobile app interfaces.
            </p>

            <p>
              Before starting, copy the active campus ambassador code below so you have it ready on your clipboard:
            </p>

            <div style={{ margin: "20px 0", padding: 18, border: "1px solid var(--border)", borderRadius: 10, background: "var(--bg-light)" }}>
              <div style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 4 }}>Universal PW Ambassador Code</div>
              <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
                <span style={{ fontSize: 24, fontWeight: 700, fontFamily: "monospace", color: "var(--pw-blue)" }}>{codes.universal}</span>
                <CopyCouponButton couponCode={codes.universal} id="screenshots-guide-copy" className="hero-coupon-btn" />
              </div>
            </div>

            <h2>Method 1: Applying Code on Desktop (pw.live)</h2>

            <h3>Step 1: Select Your Batch & Click Buy Now</h3>
            <p>
              Navigate to <strong>pw.live</strong> in your browser, search for your target course (e.g. Lakshya JEE, Arjuna NEET, or GATE Wallah), and click on the batch card. On the batch details page, click the <strong>Buy Now</strong> or <strong>Enroll Now</strong> button.
            </p>

            {/* SCREENSHOT PLACEHOLDER 1 */}
            <div style={{ margin: "24px 0", padding: 16, border: "1px dashed var(--border)", borderRadius: 8, background: "var(--bg-white)", textAlign: "center" }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: "var(--text-primary)", marginBottom: 4 }}>
                [Screenshot Slot 1: Desktop Batch Details Page]
              </div>
              <div style={{ fontSize: 13, color: "var(--text-muted)" }}>
                Expected Image: pw.live batch page showing the course title, pricing card, and the yellow/black &lsquo;Buy Now&rsquo; button.
              </div>
            </div>

            <h3>Step 2: Locate the &lsquo;Apply Coupon&rsquo; Box at Checkout</h3>
            <p>
              On the order checkout screen, locate the right-hand column or summary block. You will see a field labeled <strong>Apply Coupon Code</strong> or <strong>Have a Promo Code?</strong> positioned above the final price breakdown.
            </p>

            {/* SCREENSHOT PLACEHOLDER 2 */}
            <div style={{ margin: "24px 0", padding: 16, border: "1px dashed var(--border)", borderRadius: 8, background: "var(--bg-white)", textAlign: "center" }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: "var(--text-primary)", marginBottom: 4 }}>
                [Screenshot Slot 2: Desktop Checkout Screen - Coupon Box Empty]
              </div>
              <div style={{ fontSize: 13, color: "var(--text-muted)" }}>
                Expected Image: Order checkout page with the empty text field for &lsquo;Apply Coupon&rsquo; highlighted.
              </div>
            </div>

            <h3>Step 3: Paste Code {codes.universal} and Click Apply</h3>
            <p>
              Paste <strong>{codes.universal}</strong> into the box (ensure no trailing spaces) and click the <strong>Apply</strong> button. The system will recalculate your order, and the discount will be deducted from your total.
            </p>

            {/* SCREENSHOT PLACEHOLDER 3 */}
            <div style={{ margin: "24px 0", padding: 16, border: "1px dashed var(--border)", borderRadius: 8, background: "var(--bg-white)", textAlign: "center" }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: "var(--text-primary)", marginBottom: 4 }}>
                [Screenshot Slot 3: Desktop Checkout Screen - Discount Applied]
              </div>
              <div style={{ fontSize: 13, color: "var(--text-muted)" }}>
                Expected Image: Checkout screen showing green success text &lsquo;Coupon Applied&rsquo; and reduced final price.
              </div>
            </div>

            <h2>Method 2: Applying Code on PW Mobile App (Android / iOS)</h2>

            <h3>Step 1: Open Batch Page in App</h3>
            <p>
              Open the Physics Wallah mobile app, log in with your registered phone number, and open your selected batch under the Study section. Tap <strong>Enroll Now</strong>.
            </p>

            {/* SCREENSHOT PLACEHOLDER 4 */}
            <div style={{ margin: "24px 0", padding: 16, border: "1px dashed var(--border)", borderRadius: 8, background: "var(--bg-white)", textAlign: "center" }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: "var(--text-primary)", marginBottom: 4 }}>
                [Screenshot Slot 4: Mobile App Batch Screen]
              </div>
              <div style={{ fontSize: 13, color: "var(--text-muted)" }}>
                Expected Image: Mobile app batch description view with the bottom &lsquo;Enroll Now&rsquo; button.
              </div>
            </div>

            <h3>Step 2: Scroll Down to &lsquo;Write Coupon Code&rsquo; on Payment Screen</h3>
            <p>
              On the app payment screen, scroll down past the batch plan selection (Base / Infinity). Look for the section titled <strong>Apply Coupon / Offer</strong>. Tap the text box, type <strong>{codes.universal}</strong>, and tap <strong>Apply</strong>.
            </p>

            {/* SCREENSHOT PLACEHOLDER 5 */}
            <div style={{ margin: "24px 0", padding: 16, border: "1px dashed var(--border)", borderRadius: 8, background: "var(--bg-white)", textAlign: "center" }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: "var(--text-primary)", marginBottom: 4 }}>
                [Screenshot Slot 5: Mobile App Payment Screen - Discount Confirmation]
              </div>
              <div style={{ fontSize: 13, color: "var(--text-muted)" }}>
                Expected Image: Mobile app payment screen showing coupon code applied and updated payable amount.
              </div>
            </div>

            <h2>Important Checkout Tips</h2>
            <ul>
              <li>Select your final plan (Base vs Infinity vs Infinity Pro) before entering the coupon code. Changing the plan after entering the code may clear the coupon field.</li>
              <li>For physical books and store products, use store code <strong>{codes.store}</strong> at <Link href="/pw-store-coupon-code" style={{ color: "var(--pw-blue)", fontWeight: 600 }}>store.pw.live</Link> checkout.</li>
            </ul>

            <p style={{ marginTop: 24 }}>
              For complete details on coupon policies, visit the main <Link href="/pw-coupon-code" style={{ color: "var(--pw-blue)", fontWeight: 600 }}>PW Coupon Code guide</Link> or check our step-by-step walkthrough page on <Link href="/how-to-use-pw-coupon-code" style={{ color: "var(--pw-blue)", fontWeight: 600 }}>How to Use PW Coupon Code</Link>.
            </p>
          </article>
        </div>
      </div>
    </>
  );
}
