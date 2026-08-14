import Link from "next/link";
import { getSiteData } from "../../lib/siteData";
import { formatDate } from "../../lib/formatDate";
import FaqAccordion from "./FaqAccordion";
import CopyCouponButton from "./CopyCouponButton";
import FreshnessBar from "./FreshnessBar";
import CouponHistoryWidget from "./CouponHistoryWidget";
import EditorialInsightsBox from "./EditorialInsightsBox";
import ReviewCollectionCTA from "./ReviewCollectionCTA";
import SavingsCalculator from "./SavingsCalculator";
import BatchFinderWizard from "./BatchFinderWizard";

/**
 * Reusable exam-specific coupon page component.
 * Each page passes unique editorial content as props to avoid programmatic signals.
 *
 * @param {string}  props.examName         - e.g. "JEE", "NEET", "GATE"
 * @param {string}  props.h1               - Full H1 text
 * @param {string}  props.subtitle         - Short subtitle line
 * @param {string}  props.heroBadge        - e.g. "JEE Special"
 * @param {string}  props.pwUrl            - Direct pw.live URL
 * @param {Array}   props.batches          - Array of {name, category} objects
 * @param {Array}   props.faq              - Array of {q, a}
 * @param {string}  props.introText        - Opening paragraph for this exam
 * @param {string}  props.discountText     - Discount-specific note
 * @param {Array}   props.relatedLinks     - [{href, label, desc}]
 * @param {Array}   props.editorialInsights - [{icon, heading, body}]
 * @param {Array}   props.comparisonTable  - Rows for the page-specific comparison table
 * @param {string}  props.comparisonTitle  - Title for the comparison table
 * @param {Array}   props.comparisonHeaders - Column headers for comparison table
 * @param {string}  props.bestTimeNote     - Editorial note on best time to purchase
 * @param {string}  props.eligibilityNote  - Who should / should not use this coupon
 */
export default async function ExamCouponContent({
  examName,
  h1,
  subtitle,
  heroBadge,
  pwUrl,
  batches,
  faq,
  introText,
  discountText,
  relatedLinks = [],
  editorialInsights = [],
  comparisonTable = [],
  comparisonTitle = "",
  comparisonHeaders = [],
  bestTimeNote = "",
  eligibilityNote = "",
  codes = [],
}) {
  const data = await getSiteData();
  const { ambassador, editorialMeta, couponHistory } = data;
  const examHistory = couponHistory.slice(0, 6);

  // Fallback to first two coupons if no codes provided
  const displayCodes = codes.length > 0
    ? data.coupons.filter(c => codes.includes(c.code))
    : data.coupons.slice(0, 2);

  return (
    <div style={{ paddingBottom: 80 }}>

      {/* Breadcrumb */}
      <div style={{ padding: "12px 0 0", borderBottom: "1px solid var(--border)" }}>
        <div className="container">
          <nav aria-label="Breadcrumb" style={{ fontSize: 13, color: "var(--text-muted)" }}>
            <Link href="/" style={{ color: "var(--text-muted)", textDecoration: "none" }}>Home</Link>
            <span style={{ margin: "0 6px" }}>›</span>
            <Link href="/pw-coupon-code" style={{ color: "var(--text-muted)", textDecoration: "none" }}>PW Coupon Code</Link>
            <span style={{ margin: "0 6px" }}>›</span>
            <span style={{ color: "var(--text-secondary)" }}>PW {examName} Coupon Code</span>
          </nav>
        </div>
      </div>

      {/* Freshness Bar */}
      <section style={{ padding: "16px 0 0" }} aria-label="Content verification details">
        <div className="container">
          <FreshnessBar
            publishedDate={editorialMeta.publishedDate}
            lastUpdated={formatDate(data.couponCodes.primary.lastVerified)}
            lastVerified={formatDate(data.couponCodes.primary.lastVerified)}
            author={editorialMeta.author}
            authorTitle={editorialMeta.authorTitle}
            reviewer={editorialMeta.reviewer}
            nextVerification={editorialMeta.nextVerification}
            verificationFrequency={editorialMeta.verificationFrequency}
          />
        </div>
      </section>

      {/* Hero */}
      <section className="hero-section" aria-label={`PW ${examName} Coupon Code`}>
        <div className="container">
          <div className="hero-top">
            <div className="hero-badge-strip">
              <span className="hero-badge">✓ {heroBadge}</span>
              <span className="hero-badge">✓ Official Ambassador Code</span>
              <span className="hero-badge">✓ IIT Patna</span>
              <span className="hero-badge">✓ Regularly Verified</span>
            </div>
            <h1 className="hero-h1">{h1}</h1>
            <p className="hero-subtext">{subtitle}</p>
          </div>

          {displayCodes.map((coupon) => (
            <div key={coupon.id} className="pw-coupon-showcase" style={{ maxWidth: 480, margin: "0 auto 16px", borderColor: "var(--border)", background: "var(--bg-light)" }}>
              <div className="pw-coupon-showcase-label">{coupon.badge} Code</div>
              <div className="pw-coupon-showcase-code" style={{ fontSize: 26 }}>{coupon.code}</div>
              <div className="pw-coupon-showcase-discount">{discountText}</div>
              <CopyCouponButton
                couponCode={coupon.code}
                id={`${examName.toLowerCase()}-copy-${coupon.id}`}
                className="pw-coupon-copy-btn"
                label={`Copy Code`}
                successLabel="Copied! Apply on pw.live"
              />
            </div>
          ))}

          <div className="hero-cta-row">
            <a
              href={pwUrl}
              target="_blank"
              rel="noopener noreferrer"
              id={`${examName.toLowerCase()}-pw-btn`}
              className="btn-primary"
            >
              View {examName} Batches on pw.live
            </a>
            <a
              href={ambassador.social.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              id={`${examName.toLowerCase()}-wa-btn`}
              className="btn-whatsapp"
            >
              WhatsApp Priyanshu
            </a>
          </div>


        </div>
      </section>

      {/* Intro */}
      <section className="section section-border" aria-labelledby={`${examName.toLowerCase()}-intro`}>
        <div className="container">
          <h2 id={`${examName.toLowerCase()}-intro`} className="section-heading">
            PW {examName} Coupon Code — What You Need to Know Before Enrolling
          </h2>
          <div style={{ fontSize: 15, color: "var(--text-secondary)", lineHeight: 1.8 }}>
            {introText.split("\n\n").map((para, i) => (
              <p key={i} style={{ marginBottom: 14 }}>{para}</p>
            ))}
          </div>

          {/* Eligibility note if provided */}
          {eligibilityNote && (
            <div style={{
              background: "var(--bg-light)",
              border: "1px solid var(--border)",
              borderRadius: 10,
              padding: "14px 18px",
              marginTop: 16,
              fontSize: 14,
              color: "var(--text-secondary)",
              lineHeight: 1.7,
            }}>
              <strong style={{ color: "var(--text-primary)" }}>Eligibility note:</strong>{" "}
              {eligibilityNote}
            </div>
          )}
        </div>
      </section>

      {/* Editorial Insights — unique per page */}
      {editorialInsights.length > 0 && (
        <section className="section section-border" aria-labelledby={`${examName.toLowerCase()}-editorial`}>
          <div className="container">
            <h2 id={`${examName.toLowerCase()}-editorial`} className="section-heading">
              Editorial Insights — PW {examName} Coupons
            </h2>
            <EditorialInsightsBox
              title={`Real Observations From ${examName} Students`}
              insights={editorialInsights}
            />
          </div>
        </section>
      )}

      {/* Savings Calculator */}
      <section className="section section-border" aria-labelledby={`${examName.toLowerCase()}-calc`}>
        <div className="container">
          <h2 id={`${examName.toLowerCase()}-calc`} className="section-heading">
            Calculate Your Exact {examName} Savings
          </h2>
          <p style={{ fontSize: 14, color: "var(--text-secondary)", marginBottom: 16, marginTop: -8 }}>
            Enter the price of the {examName} batch you want to join and see exactly how much you save with the verified ambassador code.
          </p>
          <SavingsCalculator examName={examName} />
        </div>
      </section>

      {/* Batch Finder Wizard (Mini) */}
      <section className="section section-border" aria-labelledby={`${examName.toLowerCase()}-batch-finder`}>
        <div className="container">
          <h2 id={`${examName.toLowerCase()}-batch-finder`} className="section-heading">
            Which {examName} Batch Should You Buy?
          </h2>
          <p style={{ fontSize: 14, color: "var(--text-secondary)", marginBottom: 16, marginTop: -8 }}>
            Select your current class to see the recommended {examName} batch and the exact coupon discount applied.
          </p>
          <div style={{ maxWidth: "500px" }}>
            <BatchFinderWizard isMini={true} preselectedExam={examName} />
          </div>
        </div>
      </section>

      {/* Coupon Comparison Table — unique structure per page */}
      {comparisonTable.length > 0 && (
        <section className="section section-border" aria-labelledby={`${examName.toLowerCase()}-comparison`}>
          <div className="container">
            <h2 id={`${examName.toLowerCase()}-comparison`} className="section-heading">
              {comparisonTitle || `PW ${examName} Coupon Code Comparison`}
            </h2>
            <div style={{ overflowX: "auto" }}>
              <table className="coupon-comparison-table" aria-label={`${examName} coupon comparison table`}>
                <thead>
                  <tr>
                    {comparisonHeaders.map((h, i) => (
                      <th key={i}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {comparisonTable.map((row, i) => (
                    <tr key={i}>
                      {row.map((cell, j) => (
                        <td key={j}>
                          {typeof cell === "object" ? (
                            cell.type === "code" ? (
                              <span className="coupon-comparison-code">{cell.value}</span>
                            ) : cell.type === "active" ? (
                              <span className="coupon-comparison-status-active">✓ {cell.value}</span>
                            ) : cell.type === "expired" ? (
                              <span className="coupon-comparison-status-expired">{cell.value}</span>
                            ) : cell.value
                          ) : cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* Applicable Batches */}
      <section className="section section-border" aria-labelledby={`${examName.toLowerCase()}-batches`}>
        <div className="container">
          <h2 id={`${examName.toLowerCase()}-batches`} className="section-heading">
            PW {examName} Batches — Which Codes Apply
          </h2>
          <div className="pw-batches-grid">
            {batches.map((batch, i) => (
              <div key={i} className="pw-batch-row">
                <div className="pw-batch-info">
                  <div className="pw-batch-name">{batch.name}</div>
                  <div className="pw-batch-category">{batch.category}</div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
                  <span style={{ fontSize: 13, fontWeight: 700, color: "var(--success)" }}>✓ Code Works</span>
                </div>
              </div>
            ))}
          </div>
          <div className="pw-batches-note" style={{ marginTop: 16 }}>
            <strong>Note:</strong> The verified ambassador code works on all PW {examName} batches on pw.live, including any new batches launched after this page was updated. If you are unsure whether a specific batch qualifies, message Priyanshu on WhatsApp.
          </div>
        </div>
      </section>

      {/* Best Time Note */}
      {bestTimeNote && (
        <section className="section section-border" aria-labelledby={`${examName.toLowerCase()}-timing`}>
          <div className="container">
            <h2 id={`${examName.toLowerCase()}-timing`} className="section-heading">
              Best Time to Buy PW {examName} Courses
            </h2>
            <div style={{ fontSize: 15, color: "var(--text-secondary)", lineHeight: 1.8 }}>
              {bestTimeNote.split("\n\n").map((para, i) => (
                <p key={i} style={{ marginBottom: 14 }}>{para}</p>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Coupon History */}
      <section className="section section-border" aria-labelledby={`${examName.toLowerCase()}-history`}>
        <div className="container">
          <h2 id={`${examName.toLowerCase()}-history`} className="section-heading">
            PW Coupon Code History — Active &amp; Past Offers
          </h2>
          <p style={{ fontSize: 14, color: "var(--text-secondary)", marginBottom: 16, marginTop: -8 }}>
            Tracking the offer history shows patterns — when discounts peak and when stacking gives maximum savings.
          </p>
          <CouponHistoryWidget history={examHistory} showCopyForActive={true} />
        </div>
      </section>

      {/* How to use */}
      <section className="section section-border" aria-labelledby={`${examName.toLowerCase()}-howto`}>
        <div className="container">
          <h2 id={`${examName.toLowerCase()}-howto`} className="section-heading">
            How to Apply PW {examName} Coupon Code at Checkout
          </h2>
          <div className="pw-how-to-grid">
            {[
              { step: 1, title: "Copy a Verified Code", desc: `Use the Copy button above to copy the ambassador code. The code ${data.codes.universal} is currently active — use it.` },
              { step: 2, title: "Open pw.live or PW App", desc: "Visit pw.live on any browser or open the PW app on Android or iOS. Log in with your mobile number." },
              { step: 3, title: `Select Your ${examName} Batch`, desc: `Browse the ${examName} section and choose the batch that matches your preparation stage and target exam year.` },
              { step: 4, title: "Apply at Checkout", desc: `Click Buy Now → look for the 'Apply Coupon' or 'Have a Promo Code?' field → paste the code → click Apply.` },
              { step: 5, title: "Confirm Your Discount", desc: "The discount should show immediately in the order summary. Confirm the reduced amount before completing payment." },
            ].map((step) => (
              <div key={step.step} className="pw-how-to-card">
                <div className="pw-how-to-step">Step {step.step}</div>
                <div className="pw-how-to-title">{step.title}</div>
                <div className="pw-how-to-desc">{step.desc}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 20, textAlign: "center" }}>
            <Link href="/how-to-use-pw-coupon-code" style={{ fontSize: 14, color: "var(--text-secondary)", fontWeight: 600 }}>
              Read the full step-by-step guide with screenshots →
            </Link>
          </div>
        </div>
      </section>

      {/* Related exam pages */}
      {relatedLinks.length > 0 && (
        <section className="section section-border" aria-labelledby={`${examName.toLowerCase()}-related`}>
          <div className="container">
            <h2 id={`${examName.toLowerCase()}-related`} className="section-heading">Related PW Coupon Code Pages</h2>
            <div className="trust-grid">
              {relatedLinks.map((link, i) => (
                <Link key={i} href={link.href} style={{ textDecoration: "none" }}>
                  <div className="trust-feature-card" style={{ cursor: "pointer" }}>
                    <div className="trust-feature-check">→</div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 2, color: "var(--text-primary)" }}>{link.label}</div>
                      <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>{link.desc}</div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* PW Store Cross-Promotion */}
      <section className="section section-border" aria-labelledby={`${examName.toLowerCase()}-store-promo`}>
        <div className="container">
          <h2 id={`${examName.toLowerCase()}-store-promo`} className="section-heading">
            Need Printed {examName} Books & Study Materials?
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <p style={{ fontSize: 15, color: "var(--text-secondary)", lineHeight: 1.7, marginTop: -8 }}>
              Physics Wallah also runs an official store at <strong>store.pw.live</strong> where you can order printed DPP modules, chapter-wise books, welcome kits, stationery, and study accessories — all aligned with the {examName} syllabus taught in your online batch. If you prefer working through physical material alongside your digital classes, the PW Store is the only place to get official PW-printed content.
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "14px 18px", border: "1px solid var(--border)", borderRadius: 10, background: "var(--bg-white)", flexWrap: "wrap" }}>
              <div style={{ flexGrow: 1 }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 4 }}>PW Store Coupon Code</div>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontFamily: "monospace", fontWeight: 700, fontSize: 18, color: "var(--pw-blue)" }}>{data.codes.store}</span>
                  <span style={{ fontSize: 13, color: "var(--success)", fontWeight: 600 }}>₹200 OFF</span>
                </div>
                <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2 }}>Use at store.pw.live on books, kits & stationery</div>
              </div>
              <CopyCouponButton couponCode={data.codes.store} id={`${examName.toLowerCase()}-store-code`} className="hero-coupon-btn" />
            </div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link href="/pw-store-coupon-code" style={{ fontSize: 14, fontWeight: 600, color: "var(--pw-blue)", textDecoration: "none" }}>
                View PW Store Coupon Code Page →
              </Link>
              <Link href="/blog/pw-store-coupon-code-2026" style={{ fontSize: 14, fontWeight: 600, color: "var(--text-secondary)", textDecoration: "none" }}>
                Read the Complete Store Guide →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section-border" aria-labelledby={`${examName.toLowerCase()}-faq`}>
        <div className="container">
          <h2 id={`${examName.toLowerCase()}-faq`} className="section-heading">
            Frequently Asked Questions — PW {examName} Coupon Code
          </h2>
          <div>
            {faq.map((item, i) => (
              <FaqAccordion key={i} question={item.q} answer={item.a} />
            ))}
          </div>
          <div style={{ marginTop: 24 }}>
            <ReviewCollectionCTA />
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-dark" style={{ padding: "48px 0" }}>
        <div className="container" style={{ textAlign: "center" }}>
          <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>
            Ready to Enroll in Your PW {examName} Batch?
          </h2>
          <p style={{ fontSize: 15, marginBottom: 8, opacity: 0.85 }}>
            The verified discount code is active right now — use it at checkout on pw.live or the PW app.
          </p>
          <p style={{ fontSize: 14, marginBottom: 24, opacity: 0.7 }}>
            Free to use · No hidden conditions · Usage-limited, refreshed when the cap is reached
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <a href={pwUrl} target="_blank" rel="noopener noreferrer" className="btn-primary" id={`${examName.toLowerCase()}-final-pw`}>
              Enrol on pw.live
            </a>
            <a href={ambassador.social.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-whatsapp" id={`${examName.toLowerCase()}-final-wa`}>
              Need Help? WhatsApp Priyanshu
            </a>
          </div>
        </div>
      </section>

      <section className="section section-border">
        <div className="container" style={{ textAlign: "center" }}>
          <p style={{ fontSize: 14, color: "var(--text-secondary)" }}>
            Want the full PW coupon code guide?{" "}
            <Link href="/pw-coupon-code" style={{ color: "var(--text-primary)", fontWeight: 600 }}>
              Read the complete PW Coupon Code guide →
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
