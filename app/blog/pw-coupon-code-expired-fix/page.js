import Link from "next/link";
import CopyCouponButton from "../../../app/components/CopyCouponButton";
import { getSiteData } from "../../../lib/siteData";

export const metadata = {
  title: "PW Coupon Code Not Working After Expiry – What To Do | CouponDaily",
  description:
    "Entered a Physics Wallah coupon code and got an 'Expired' or 'Invalid' error? Learn why promo codes expire, how to verify active codes, and how to claim discounts using verified ambassador codes.",
  openGraph: {
    title: "PW Coupon Code Not Working After Expiry – What To Do | CouponDaily",
    description:
      "Step-by-step guide when a PW coupon code expires. Find out why codes stop working and how to get an active ambassador discount code.",
    url: "https://www.coupondaily.in/blog/pw-coupon-code-expired-fix",
    siteName: "CouponDaily",
    type: "article",
    images: [
      {
        url: "https://www.coupondaily.in/og-image.png",
        width: 1200,
        height: 630,
        alt: "PW Coupon Code Not Working After Expiry Guide",
      },
    ],
    locale: "en_IN",
  },
  alternates: {
    canonical: "https://www.coupondaily.in/blog/pw-coupon-code-expired-fix",
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting",
      "@id": "https://www.coupondaily.in/blog/pw-coupon-code-expired-fix#article",
      headline: "PW Coupon Code Not Working After Expiry – What To Do",
      image: "https://www.coupondaily.in/og-image.png",
      description:
        "Guide on dealing with expired PW coupon codes, identifying invalid offer errors on pw.live, and using active ambassador codes.",
      url: "https://www.coupondaily.in/blog/pw-coupon-code-expired-fix",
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
        "@id": "https://www.coupondaily.in/blog/pw-coupon-code-expired-fix",
      },
      isPartOf: { "@id": "https://www.coupondaily.in/#website" },
      inLanguage: "en-IN",
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.coupondaily.in/blog/pw-coupon-code-expired-fix#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.coupondaily.in" },
        { "@type": "ListItem", position: 2, name: "Blog", item: "https://www.coupondaily.in/blog" },
        { "@type": "ListItem", position: 3, name: "PW Coupon Code Expired Fix", item: "https://www.coupondaily.in/blog/pw-coupon-code-expired-fix" },
      ],
    },
  ],
};

export default async function PWCouponCodeExpiredFixPage() {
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
            <div className="blog-article-tag">Troubleshooting</div>
            <h1 className="blog-article-h1">
              PW Coupon Code Not Working After Expiry – What To Do
            </h1>
            <div className="blog-article-meta">
              <span>By Priyanshu Shekhar</span>
              <span>August 12, 2026</span>
              <span>5 min read</span>
            </div>
          </div>
        </header>

        <div className="container">
          <nav aria-label="Breadcrumb" style={{ marginBottom: 16, fontSize: 13, color: "var(--text-secondary)" }}>
            <Link href="/" style={{ color: "var(--text-secondary)", textDecoration: "none" }}>Home</Link>
            <span style={{ margin: "0 6px" }}>›</span>
            <Link href="/blog" style={{ color: "var(--text-secondary)", textDecoration: "none" }}>Blog</Link>
            <span style={{ margin: "0 6px" }}>›</span>
            <span style={{ color: "var(--text-primary)", fontWeight: 500 }}>PW Coupon Code Expired Fix</span>
          </nav>

          <article className="blog-article-body">
            <p>
              It can be frustrating to reach the final checkout screen on pw.live or the Physics Wallah app, paste a coupon code you found online, and see an error message reading &ldquo;Coupon Code Expired&rdquo; or &ldquo;Invalid Promo Code&rdquo;. This issue happens daily to thousands of students across India who rely on coupon aggregator websites or outdated YouTube video descriptions.
            </p>

            <p>
              Understanding why coupon codes expire and how Physics Wallah manages promotional offers will help you avoid wasting time on non-working codes during batch enrollment.
            </p>

            <h2>Why Do Physics Wallah Coupon Codes Expire?</h2>
            <p>
              Physics Wallah releases several types of promotional codes throughout the academic year. Most codes fall into one of two categories:
            </p>
            <ul>
              <li>
                <strong>Event-Specific Campaign Codes:</strong> These are short-term promotional codes tied to seasonal sales like Vishwas Diwas, Diwali Sale, or Independence Day Sale. Physics Wallah sets a hard expiration timestamp on these codes. Once the sale window closes, the server automatically rejects the code.
              </li>
              <li>
                <strong>Batch-Launch Early Bird Codes:</strong> When a new batch (such as Lakshya 2.0 or Yakeen 3.0) is announced, PW occasionally offers introductory discounts for the first few days. Once the batch start date passes or seats fill up, the introductory code is deactivated.
              </li>
            </ul>

            <h2>How to Check if Your Code Has Expired</h2>
            <p>
              When you paste a code on the pw.live checkout screen and click Apply, the system checks the code against PW&apos;s active coupon database. If the code is expired, you will typically see one of three responses:
            </p>
            <ol>
              <li>An explicit red error text stating &ldquo;Coupon has expired&rdquo;.</li>
              <li>A general message saying &ldquo;Invalid coupon code&rdquo;.</li>
              <li>The page refreshes without changing the payable total.</li>
            </ol>
            <p>
              If any of these occur, continuing to click Apply will not work. The code is disabled on the backend.
            </p>

            <h2>What To Do When Your Code Fails</h2>
            <p>
              If the code you attempted to use is expired, follow these practical steps to secure an active discount before completing your payment:
            </p>

            <h3>1. Switch to an Evergreen Ambassador Code</h3>
            <p>
              Unlike short-term campaign codes, official PW Campus Ambassador codes are maintained under Physics Wallah&apos;s institutional ambassador program. These codes remain valid across academic sessions for standard batch enrollments.
            </p>
            <p>
              You can use the verified universal ambassador code below, which applies to JEE, NEET, GATE, UPSC, SSC, and Foundation batches:
            </p>

            <div style={{ margin: "24px 0", padding: 20, border: "1px solid var(--border)", borderRadius: 10, background: "var(--bg-light)" }}>
              <div style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 4 }}>Verified Universal PW Ambassador Code</div>
              <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
                <span style={{ fontSize: 24, fontWeight: 700, fontFamily: "monospace", color: "var(--pw-blue)" }}>{codes.universal}</span>
                <CopyCouponButton couponCode={codes.universal} id="expired-fix-copy-btn" className="hero-coupon-btn" />
              </div>
              <div style={{ fontSize: 13, color: "var(--text-secondary)", marginTop: 8 }}>
                Maintained by Priyanshu Shekhar (an Official PW Campus Ambassador, IIT Patna).
              </div>
            </div>

            <h3>2. Verify Batch Eligibility</h3>
            <p>
              Some codes only work on specific course categories. For instance, physical book orders at store.pw.live require store-specific codes like <strong>{codes.store}</strong> rather than online course codes. Ensure you are applying a course code on pw.live and a store code on store.pw.live.
            </p>

            <h3>3. Clear Cache or Try Chrome Incognito</h3>
            <p>
              Occasionally, your mobile browser may store an expired session token in local cache, causing an active code to show an error. Opening pw.live in a Chrome Incognito tab or placing the order inside the official PW mobile app resolves local browser caching issues.
            </p>

            <h2>Direct Support for Unresolved Issues</h2>
            <p>
              If you have tried entering the ambassador code <strong>{codes.universal}</strong> and still encounter issues, you can reach out directly for guidance. As an official PW Campus Ambassador from IIT Patna, Priyanshu helps students troubleshoot checkout errors personally.
            </p>
            <p>
              Send a message via <a href={ambassador.social.whatsapp} target="_blank" rel="noopener noreferrer" style={{ color: "var(--pw-blue)", fontWeight: 600 }}>WhatsApp</a> with a screenshot of the checkout screen, and you will receive assistance with active batch discounts.
            </p>
            <p style={{ marginTop: 24 }}>
              For a full breakdown of how verification works before publication, read our <Link href="/how-we-verify" style={{ color: "var(--pw-blue)", fontWeight: 600 }}>How We Verify PW Coupon Codes</Link> page, or browse all active offers on the <Link href="/pw-coupon-code" style={{ color: "var(--pw-blue)", fontWeight: 600 }}>PW Coupon Code main page</Link>.
            </p>
          </article>
        </div>
      </div>
    </>
  );
}
