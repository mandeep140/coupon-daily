"use client";

import { useState } from "react";
import Link from "next/link";
import data from "../../public/data/coupons.json";

const { ambassador } = data;
const COUPON_CODE = "1662PRFB";

function FAQItem({ question, answer }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="faq-item">
      <button className="faq-question" onClick={() => setOpen(!open)}>
        <span>{question}</span>
        <span className={`faq-chevron ${open ? "open" : ""}`}>▾</span>
      </button>
      {open && <div className="faq-answer">{answer}</div>}
    </div>
  );
}

/**
 * Reusable exam-specific coupon page component.
 * @param {Object} props
 * @param {string} props.examName - e.g. "JEE", "NEET", "GATE"
 * @param {string} props.examSlug - e.g. "jee", "neet", "gate"
 * @param {string} props.h1 - Full H1 text
 * @param {string} props.subtitle - Short subtitle line
 * @param {string} props.heroBadge - e.g. "JEE Special"
 * @param {string} props.pwUrl - Direct pw.live URL
 * @param {Array}  props.batches - Array of {name, badge} objects
 * @param {Array}  props.faq - Array of {q, a}
 * @param {string} props.introText - Opening paragraph for this exam
 * @param {string} props.discountText - Discount-specific note
 * @param {Array}  props.relatedLinks - [{href, label, desc}]
 */
export default function ExamCouponContent({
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
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(COUPON_CODE).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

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

      {/* Hero */}
      <section className="hero-section" aria-label={`PW ${examName} Coupon Code`}>
        <div className="container">
          <div className="hero-top">
            <div className="hero-badge-strip">
              <span className="hero-badge">✓ {heroBadge}</span>
              <span className="hero-badge">✓ Official Ambassador Code</span>
              <span className="hero-badge">✓ IIT Patna</span>
              <span className="hero-badge">✓ 100% Verified</span>
            </div>
            <h1 className="hero-h1">{h1}</h1>
            <p className="hero-subtext">{subtitle}</p>
          </div>

          <div className="pw-coupon-showcase" style={{ maxWidth: 480, margin: "0 auto 24px" }}>
            <div className="pw-coupon-showcase-label">PW {examName} Coupon Code</div>
            <div className="pw-coupon-showcase-code">{COUPON_CODE}</div>
            <div className="pw-coupon-showcase-discount">{discountText}</div>
            <button
              onClick={handleCopy}
              id={`${examName.toLowerCase()}-copy-btn`}
              className={`pw-coupon-copy-btn ${copied ? "copy-success" : ""}`}
              aria-label={`Copy PW ${examName} coupon code ${COUPON_CODE}`}
            >
              {copied ? "Copied! Apply on pw.live" : `Copy ${examName} Coupon Code`}
            </button>
            <div className="pw-coupon-showcase-note">
              Works on all PW {examName} batches on pw.live
            </div>
          </div>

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

          <div className="hero-stats-row">
            <div className="stat-pill"><span className="stat-pill-value">#1</span><span className="stat-pill-label">PW Ambassador India</span></div>
            <div className="stat-pill"><span className="stat-pill-value">50,000+</span><span className="stat-pill-label">Students Helped</span></div>
            <div className="stat-pill"><span className="stat-pill-value">₹2.5 Cr+</span><span className="stat-pill-label">Total Savings</span></div>
            <div className="stat-pill"><span className="stat-pill-value">100%</span><span className="stat-pill-label">Verified</span></div>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="section section-border" aria-labelledby={`${examName.toLowerCase()}-intro`}>
        <div className="container">
          <h2 id={`${examName.toLowerCase()}-intro`} className="section-heading">
            PW {examName} Coupon Code — What You Need to Know
          </h2>
          <div style={{ fontSize: 15, color: "var(--text-secondary)", lineHeight: 1.8 }}>
            {introText.split("\n\n").map((para, i) => (
              <p key={i} style={{ marginBottom: 14 }}>{para}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Applicable Batches */}
      <section className="section section-border" aria-labelledby={`${examName.toLowerCase()}-batches`}>
        <div className="container">
          <h2 id={`${examName.toLowerCase()}-batches`} className="section-heading">
            PW {examName} Batches Where {COUPON_CODE} Works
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
            <strong>Note:</strong> The code {COUPON_CODE} works on all PW {examName} batches on pw.live, including any new batches added later. Message Priyanshu on WhatsApp to confirm for your specific batch.
          </div>
        </div>
      </section>

      {/* How to use */}
      <section className="section section-border" aria-labelledby={`${examName.toLowerCase()}-howto`}>
        <div className="container">
          <h2 id={`${examName.toLowerCase()}-howto`} className="section-heading">
            How to Apply PW {examName} Coupon Code
          </h2>
          <div className="pw-how-to-grid">
            {[
              { step: 1, title: "Copy the Code", desc: `Click the Copy button above to copy ${COUPON_CODE} to your clipboard.` },
              { step: 2, title: "Go to pw.live", desc: "Open pw.live or launch the PW app on your phone." },
              { step: 3, title: `Select ${examName} Batch`, desc: `Browse the ${examName} section and choose the batch you want to enrol in.` },
              { step: 4, title: "Apply at Checkout", desc: `Paste ${COUPON_CODE} in the coupon code field and click Apply.` },
              { step: 5, title: "Get Your Discount", desc: "Your discount is applied instantly. Confirm and complete payment." },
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
              Read the full step-by-step guide →
            </Link>
          </div>
        </div>
      </section>

      {/* Related exam pages */}
      {relatedLinks.length > 0 && (
        <section className="section section-border" aria-labelledby={`${examName.toLowerCase()}-related`}>
          <div className="container">
            <h2 id={`${examName.toLowerCase()}-related`} className="section-heading">Other PW Coupon Code Pages</h2>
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

      {/* FAQ */}
      <section className="section section-border" aria-labelledby={`${examName.toLowerCase()}-faq`}>
        <div className="container">
          <h2 id={`${examName.toLowerCase()}-faq`} className="section-heading">
            Frequently Asked Questions — PW {examName} Coupon Code
          </h2>
          <div>
            {faq.map((item, i) => (
              <FAQItem key={i} question={item.q} answer={item.a} />
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-dark" style={{ padding: "48px 0" }}>
        <div className="container" style={{ textAlign: "center" }}>
          <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>
            Use Code {COUPON_CODE} on Your PW {examName} Batch
          </h2>
          <p style={{ fontSize: 15, marginBottom: 24, opacity: 0.85 }}>
            Valid on all PW {examName} batches through December 2026. Free to use, no conditions.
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
