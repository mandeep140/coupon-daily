import Link from "next/link";
import CopyCouponButton from "../../components/CopyCouponButton";
import { getSiteData } from "../../../lib/siteData";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const data = await getSiteData();
  const caCode = data.codes.ca;
  return {
    title: `PW CA Coupon Code ${caCode}: Save on Foundation, Intermediate & Final Batches`,
    description: `Complete guide to using PW CA coupon code ${caCode} on CA Wallah paid batches. Covers CA Foundation Sampurna, CA Intermediate Udesh and Infinity Pro combos, CA Final batches, and checkout troubleshooting.`,
    openGraph: {
      title: `PW CA Coupon Code ${caCode}: Save on CA Wallah Batches`,
      description: `Apply ${caCode} at checkout on pw.live for CA Foundation, CA Intermediate, and CA Final courses. Original batch guide and ICAI attempt planning.`,
      url: "https://www.coupondaily.in/blog/pw-ca-coupon-code-foundation-inter-final",
      siteName: "CouponDaily",
      type: "article",
      images: [
        {
          url: "https://www.coupondaily.in/og-image.png",
          width: 1200,
          height: 630,
          alt: "PW CA Coupon Code Guide",
        },
      ],
      locale: "en_IN",
    },
    alternates: {
      canonical: "https://www.coupondaily.in/blog/pw-ca-coupon-code-foundation-inter-final",
    },
  };
}

function buildJsonLd(caCode, universalCode) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": "https://www.coupondaily.in/blog/pw-ca-coupon-code-foundation-inter-final#article",
        headline: `PW CA Coupon Code ${caCode}: Save on Foundation, Intermediate & Final Batches`,
        image: "https://www.coupondaily.in/og-image.png",
        url: "https://www.coupondaily.in/blog/pw-ca-coupon-code-foundation-inter-final",
        datePublished: "2026-12-22",
        dateModified: "2026-12-22T00:00:00.000Z",
        author: { "@id": "https://www.coupondaily.in/#person" },
        publisher: { "@id": "https://www.coupondaily.in/#organization" },
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": "https://www.coupondaily.in/blog/pw-ca-coupon-code-foundation-inter-final",
        },
        isPartOf: { "@id": "https://www.coupondaily.in/#website" },
        inLanguage: "en-IN",
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.coupondaily.in/blog/pw-ca-coupon-code-foundation-inter-final#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.coupondaily.in" },
          { "@type": "ListItem", position: 2, name: "Blog", item: "https://www.coupondaily.in/blog" },
          {
            "@type": "ListItem",
            position: 3,
            name: "PW CA Coupon Code Guide",
            item: "https://www.coupondaily.in/blog/pw-ca-coupon-code-foundation-inter-final",
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.coupondaily.in/blog/pw-ca-coupon-code-foundation-inter-final#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "Which coupon code should I enter for PW CA batches?",
            acceptedAnswer: {
              "@type": "Answer",
              text: `Use ${caCode} in the coupon field at checkout when buying paid CA Wallah Foundation, Intermediate, or Final batches. If a specific offer SKU rejects it, test universal code ${universalCode} as an alternative.`,
            },
          },
          {
            "@type": "Question",
            name: `Can I apply ${caCode} on PW Store CA books?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: "No. Printed CA books and study modules purchased separately on store.pw.live require the dedicated PW Store coupon code rather than a batch code.",
            },
          },
          {
            "@type": "Question",
            name: "Does CA Foundation Chanakya need a coupon code?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "No. Chanakya is offered free for revision and practice. Coupon codes apply only to paid enrollments such as Sampurna, Udesh, and CA Final batches.",
            },
          },
        ],
      },
    ],
  };
}

export default async function PwCaCouponBlogPage() {
  const data = await getSiteData();
  const caCode = data.codes.ca;
  const universalCode = data.codes.universal;
  const storeCode = data.codes.store;
  const jsonLd = buildJsonLd(caCode, universalCode);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="blog-article-page">
        <header className="blog-article-header">
          <div className="container">
            <div className="blog-article-tag">CA Wallah Guide</div>
            <h1 className="blog-article-h1">
              PW CA Coupon Code {caCode}: Save on Foundation, Intermediate &amp; Final Batches
            </h1>
            <div className="blog-article-meta">
              <span>By Priyanshu Shekhar</span>
              <span>December 22, 2026</span>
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
            <span style={{ color: "var(--text-primary)", fontWeight: 600 }}>PW CA Coupon Code Guide</span>
          </nav>

          <article className="blog-article-body">
            <div className="blog-coupon-box">
              <div className="blog-coupon-box-code">{caCode}</div>
              <div className="blog-coupon-box-label">
                Enter {caCode} at checkout on pw.live or the PW app when enrolling in paid CA Foundation, Intermediate, or Final batches
              </div>
              <div style={{ marginTop: 12, display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
                <CopyCouponButton
                  couponCode={caCode}
                  id="blog-ca-primary-copy"
                  className="btn-primary"
                  label={`Copy ${caCode}`}
                />
                <CopyCouponButton
                  couponCode={universalCode}
                  id="blog-ca-universal-backup-copy"
                  className="btn-secondary"
                  label={`Backup: ${universalCode}`}
                />
              </div>
            </div>

            <p>
              If you are about to purchase a Physics Wallah CA batch, use code <strong>{caCode}</strong> on the payment summary screen before you complete checkout. This code is set aside specifically for CA Wallah paid enrollments across Foundation, Intermediate, and Final programs. Below is a practical overview of which batch series qualify, how each level is structured, and what to check if a code does not apply right away.
            </p>

            <h2>Which CA Wallah Batches Support Code {caCode}?</h2>
            <p>
              CA Wallah splits its paid catalog by exam stage. Free revision playlists (such as Chanakya on YouTube and inside the app) have no fee, so coupon codes only matter when you enroll in structured paid batches:
            </p>
            <div style={{ overflowX: "auto", marginBottom: 16 }}>
              <table
                style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}
                aria-label="CA Wallah batches eligible for coupon code"
              >
                <thead>
                  <tr style={{ background: "var(--pw-yellow-light)", borderBottom: "2px solid var(--pw-yellow)" }}>
                    <th style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: "var(--text-primary)" }}>Level</th>
                    <th style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: "var(--text-primary)" }}>Batch Series</th>
                    <th style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: "var(--text-primary)" }}>What It Covers</th>
                    <th style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: "var(--text-primary)" }}>Code</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      level: "CA Foundation",
                      series: "Sampurna, Sampurna 2.0, Infinity & Fastrack",
                      covers: "Accounting, Business Laws, Quantitative Aptitude, Business Economics",
                      code: caCode,
                    },
                    {
                      level: "CA Intermediate",
                      series: "Udesh Regular, Udesh Pro, Infinity Pro Combo & Exam Oriented",
                      covers: "Group 1, Group 2, or all 6 papers combined for upcoming terms",
                      code: caCode,
                    },
                    {
                      level: "CA Final",
                      series: "Regular, Mahapack & Exam Oriented Batches",
                      covers: "Core papers (FR, AFM, Audit, DT, IDT) plus SPOM support",
                      code: caCode,
                    },
                    {
                      level: "PW Store CA Books",
                      series: "Printed modules & question banks (store.pw.live)",
                      covers: "Physical study kits ordered separately from batches",
                      code: storeCode,
                    },
                  ].map((row, i) => (
                    <tr
                      key={i}
                      style={{
                        borderBottom: "1px solid var(--border)",
                        background: i % 2 === 0 ? "var(--bg-white)" : "var(--bg-light)",
                      }}
                    >
                      <td style={{ padding: "10px 14px", color: "var(--text-primary)", fontWeight: 600 }}>{row.level}</td>
                      <td style={{ padding: "10px 14px", color: "var(--text-secondary)" }}>{row.series}</td>
                      <td style={{ padding: "10px 14px", color: "var(--text-secondary)" }}>{row.covers}</td>
                      <td style={{ padding: "10px 14px", color: "var(--success)", fontWeight: 700, fontFamily: "monospace" }}>{row.code}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2>1. CA Foundation: Sampurna vs Fastrack vs Chanakya</h2>
            <p>
              First-time entrants preparing straight after Class 12 usually start with <strong>Sampurna</strong> (or Sampurna 2.0 if joining slightly later in the cycle). It covers all four Foundation papers from basics with scheduled tests and doubt resolution. Students who want longer access across multiple sittings look at <strong>Sampurna Infinity</strong>, while repeaters revising within a short window pick <strong>Sampurna Fastrack</strong>.
            </p>
            <p>
              If you only want free concept recaps and mock practice without paying for a live batch, PW also runs the <strong>Chanakya</strong> series free of cost. You do not need {caCode} for Chanakya because there is no checkout payment involved.
            </p>

            <h2>2. CA Intermediate: Picking Single Group vs Both Groups</h2>
            <p>
              In CA Intermediate, the main decision is whether to enroll for one group or both groups together. Single-group <strong>Udesh Regular</strong> batches suit college students or anyone balancing a tighter study window. If you intend to clear both groups in one go or spread over consecutive sittings using extended validity, compare the <strong>Udesh Pro</strong> or <strong>Infinity Pro Combo</strong> price against adding Group 1 and Group 2 individually, then apply <strong>{caCode}</strong> before paying.
            </p>

            <h2>3. CA Final: Planning Around Articleship</h2>
            <p>
              Most CA Final candidates juggle office hours and client audits alongside lectures, so recorded access matters more than attending every live slot. Check validity windows carefully on Regular, Mahapack, and Exam Oriented options, and keep hard-copy book inclusion in mind before applying <strong>{caCode}</strong> at checkout.
            </p>

            <h2>How to Redeem {caCode} on pw.live or the PW App</h2>
            <ol>
              <li>Log in to pw.live (Chrome recommended) or open the updated Physics Wallah mobile app.</li>
              <li>Switch your goal to CA (Foundation, Intermediate, or Final).</li>
              <li>Pick your batch tier (standard, Pro, or Infinity) and tap Buy Now.</li>
              <li>In the Apply Coupon box on the checkout summary, paste <strong>{caCode}</strong> without any leading or trailing spaces and click Apply.</li>
              <li>Confirm the total drops before completing UPI, card, or net banking payment.</li>
            </ol>

            <h2>Troubleshooting If {caCode} Does Not Apply</h2>
            <ul>
              <li><strong>Existing auto-applied promo:</strong> Only one coupon code can sit in a cart at once. Remove any pre-filled code first if you want to test {caCode}.</li>
              <li><strong>PW Store vs batch checkout:</strong> Physical books sold on <em>store.pw.live</em> use the Store code (<strong>{storeCode}</strong>), not {caCode}.</li>
              <li><strong>Wallet cashback overlap:</strong> Uncheck PW Wallet credits, apply <strong>{caCode}</strong>, then re-enable wallet credits if allowed on that SKU.</li>
              <li><strong>Fallback option:</strong> If a specific promotional SKU does not accept {caCode}, test our active universal ambassador code <strong>{universalCode}</strong>.</li>
            </ul>

            <h2>Frequently Asked Questions</h2>
            <h3>Which coupon code should I enter for PW CA batches?</h3>
            <p>
              Use <strong>{caCode}</strong> in the Apply Coupon box on paid CA Wallah Foundation, Intermediate, or Final batches. If a specific offer SKU restricts it, try universal code <strong>{universalCode}</strong>.
            </p>
            <h3>Can I apply {caCode} on PW Store CA books?</h3>
            <p>
              No. Separate printed book orders on store.pw.live use code <strong>{storeCode}</strong>.
            </p>
            <h3>When are ICAI CA Foundation and Inter exams held?</h3>
            <p>
              ICAI schedules Foundation and Intermediate sittings three times a year (January, May, and September). Aim to start structured batch classes roughly 5 to 6 months prior to your target term so you still have enough buffer for mock papers and revision.
            </p>

            <div style={{ marginTop: 24, padding: "16px 20px", background: "var(--bg-light)", borderRadius: 8, borderLeft: "4px solid var(--pw-yellow)" }}>
              <p style={{ margin: 0, fontSize: 14, color: "var(--text-secondary)" }}>
                For the quick copy page and live batch overview, visit{" "}
                <Link href="/pw-ca-coupon-code" style={{ color: "var(--link)", fontWeight: 600 }}>
                  PW CA Coupon Code
                </Link>
                . Also see{" "}
                <Link href="/pw-cs-executive-coupon-code" style={{ color: "var(--link)", fontWeight: 600 }}>
                  PW CS Executive
                </Link>{" "}
                and{" "}
                <Link href="/pw-acca-coupon-code" style={{ color: "var(--link)", fontWeight: 600 }}>
                  PW ACCA
                </Link>{" "}
                if you are comparing commerce pathways.
              </p>
            </div>

            <div style={{ marginTop: 32, display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link href="/pw-ca-coupon-code" className="btn-primary">
                PW CA Coupon Page
              </Link>
              <Link href="/coupons" className="btn-secondary">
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
                Last updated: December 22, 2026. Written by Priyanshu Shekhar, Official PW Campus Ambassador, IIT Patna.
              </p>
            </div>
          </article>
        </div>
      </div>
    </>
  );
}
