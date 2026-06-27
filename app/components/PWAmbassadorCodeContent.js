"use client";

import { useState } from "react";
import Link from "next/link";
import data from "../../public/data/coupons.json";

const { ambassador } = data;
const COUPON_CODE = "5233SHIK";

const FAQ_DATA = [
  {
    q: "What is a PW ambassador code?",
    a: "A PW ambassador code is a unique coupon code given by Physics Wallah to its official campus ambassadors. When you use this code at checkout on pw.live, you get an instant discount on any PW course. Unlike random promo codes, an ambassador code comes from a real, verified person who has been appointed by PW itself.",
  },
  {
    q: "What is Priyanshu's PW ambassador code?",
    a: "Priyanshu's official PW ambassador code is 5233SHIK. It is the code issued directly by Physics Wallah to him as India's #1 ranked campus ambassador. This code gives you ₹150 to ₹500 off on any PW batch on pw.live.",
  },
  {
    q: "How is an ambassador code different from a regular promo code?",
    a: "A regular promo code is a generic marketing code that can be shared by anyone and often expires within days. A PW ambassador code is tied to an official campus ambassador — a specific student appointed by Physics Wallah. Priyanshu's code 5233SHIK is backed by his #1 ranking in PW's ambassador program, which means it stays active, applies to all batches, and you can contact him directly if anything goes wrong.",
  },
  {
    q: "Does the PW ambassador code work on all batches?",
    a: "Yes. The code 5233SHIK works on every batch listed on pw.live — JEE, NEET, GATE, UPSC, SSC, Banking, MBA, CA, UGC NET, IIT JAM, CLAT, Railway, Foundation, and Skill courses. It is a universal code with no batch restriction.",
  },
  {
    q: "Is Priyanshu a real PW campus ambassador?",
    a: "Yes. Priyanshu Shekhar is officially appointed by Physics Wallah as a campus ambassador and is ranked #1 among all campus ambassadors in India. He is currently a student at IIT Patna. His credentials are verifiable through his PW profile and social media.",
  },
  {
    q: "How much discount does the PW ambassador code give?",
    a: "The discount is tiered based on your order value — ₹150 off on orders below ₹1999, ₹200 off on orders above ₹1999, ₹300 off on orders above ₹2999, and ₹500 off on orders above ₹4999.",
  },
  {
    q: "What if the ambassador code is not working?",
    a: "If 5233SHIK is not applying at checkout, contact Priyanshu directly on WhatsApp. He responds personally and will confirm the latest working code or help you troubleshoot the issue.",
  },
];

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

export default function PWAmbassadorCodeContent() {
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
            <span style={{ color: "var(--text-secondary)" }}>PW Ambassador Code</span>
          </nav>
        </div>
      </div>

      {/* Hero */}
      <section className="hero-section" aria-label="PW Ambassador Code">
        <div className="container">
          <div className="hero-top">
            <div className="hero-badge-strip">
              <span className="hero-badge">✓ Official PW Ambassador Code</span>
              <span className="hero-badge">✓ Rank #1 in India</span>
              <span className="hero-badge">✓ IIT Patna</span>
              <span className="hero-badge">✓ Works on All Batches</span>
            </div>
            <h1 className="hero-h1">
              PW Ambassador Code 2026 — Official Code by India&apos;s #1 Campus Ambassador
            </h1>
            <p className="hero-subtext">
              Get the official PW campus ambassador code <strong>5233SHIK</strong> by Priyanshu Shekhar — India&apos;s #1 ranked PW campus ambassador from IIT Patna. Save ₹150 to ₹500 on any Physics Wallah course.
            </p>
          </div>

          <div className="pw-coupon-showcase" style={{ maxWidth: 480, margin: "0 auto 24px" }}>
            <div className="pw-coupon-showcase-label">Your PW Ambassador Code</div>
            <div className="pw-coupon-showcase-code">{COUPON_CODE}</div>
            <div className="pw-coupon-showcase-discount">₹150–₹500 OFF on All PW Courses</div>
            <button
              onClick={handleCopy}
              id="amb-copy-btn"
              className={`pw-coupon-copy-btn ${copied ? "copy-success" : ""}`}
              aria-label="Copy PW ambassador code 5233SHIK"
            >
              {copied ? "Copied! Apply on pw.live" : "Copy Ambassador Code"}
            </button>
            <div className="pw-coupon-showcase-note">
              Works on JEE, NEET, GATE, UPSC, SSC, Banking, CA, MBA & more
            </div>
          </div>

          <div className="hero-cta-row">
            <a
              href="https://pw.live"
              target="_blank"
              rel="noopener noreferrer"
              id="amb-pw-live"
              className="btn-primary"
            >
              Use Code on pw.live
            </a>
            <a
              href={ambassador.social.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              id="amb-whatsapp"
              className="btn-whatsapp"
            >
              WhatsApp Priyanshu
            </a>
          </div>

          <div className="hero-stats-row">
            <div className="stat-pill">
              <span className="stat-pill-value">#1</span>
              <span className="stat-pill-label">PW Ambassador India</span>
            </div>
            <div className="stat-pill">
              <span className="stat-pill-value">50,000+</span>
              <span className="stat-pill-label">Students Helped</span>
            </div>
            <div className="stat-pill">
              <span className="stat-pill-value">₹2.5 Cr+</span>
              <span className="stat-pill-label">Total Savings</span>
            </div>
            <div className="stat-pill">
              <span className="stat-pill-value">100%</span>
              <span className="stat-pill-label">Verified</span>
            </div>
          </div>
        </div>
      </section>

      {/* What is a PW Ambassador Code */}
      <section className="section section-border" aria-labelledby="what-is-amb-code">
        <div className="container">
          <h2 id="what-is-amb-code" className="section-heading">What is a PW Campus Ambassador Code?</h2>
          <div style={{ fontSize: 15, color: "var(--text-secondary)", lineHeight: 1.8 }}>
            <p style={{ marginBottom: 14 }}>
              Physics Wallah runs an official campus ambassador program where selected students from colleges and universities across India are given a unique discount code to share with other students. This code is called a PW campus ambassador code.
            </p>
            <p style={{ marginBottom: 14 }}>
              When you apply a PW ambassador code at checkout on pw.live, the price of your chosen course drops immediately. The code is 100% free to use — you only pay the discounted price, nothing extra.
            </p>
            <p>
              What makes an ambassador code more reliable than a random coupon found online is the person behind it. Priyanshu is not just sharing a code — he is an officially appointed, rank-verified PW ambassador who you can message directly on WhatsApp if anything goes wrong.
            </p>
          </div>
        </div>
      </section>

      {/* Why Priyanshu */}
      <section className="section section-border" aria-labelledby="why-priyanshu">
        <div className="container">
          <h2 id="why-priyanshu" className="section-heading">Why Priyanshu&apos;s Ambassador Code?</h2>
          <div className="trust-grid">
            {[
              { title: "Rank #1 in India", desc: "Physics Wallah has officially ranked Priyanshu as the #1 campus ambassador in India — not self-claimed." },
              { title: "Universal Code", desc: "5233SHIK applies to every batch on pw.live. No batch restriction, no category limitation." },
              { title: "IIT Patna Student", desc: "Priyanshu studies at IIT Patna. He knows exactly what PW courses are worth and guides from experience." },
              { title: "Personal WhatsApp Support", desc: "Message Priyanshu directly if the code doesn't work or you need help choosing a batch." },
              { title: "No Expiry Surprises", desc: "Unlike random promo codes that expire overnight, this ambassador code stays active year-round." },
              { title: "50,000+ Students Helped", desc: "Real students across India have saved on PW courses using this code — verified and documented." },
            ].map((item, i) => (
              <div key={i} className="trust-feature-card">
                <div className="trust-feature-check">✓</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 3 }}>{item.title}</div>
                  <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Discount Structure */}
      <section className="section section-border" aria-labelledby="discount-tiers">
        <div className="container">
          <h2 id="discount-tiers" className="section-heading">PW Ambassador Code Discount Structure</h2>
          <p style={{ fontSize: 14, color: "var(--text-secondary)", marginBottom: 20 }}>
            The discount from code 5233SHIK scales with your order value. Here&apos;s exactly what you save:
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }} role="table" aria-label="PW ambassador code discount tiers">
            {[
              { order: "Any order", discount: "₹150 OFF", desc: "Minimum discount — all orders qualify" },
              { order: "Above ₹1,999", discount: "₹200 OFF", desc: "Most foundation & skill batches" },
              { order: "Above ₹2,999", discount: "₹300 OFF", desc: "Mid-range JEE, NEET batches" },
              { order: "Above ₹4,999", discount: "₹500 OFF", desc: "Lakshya JEE, GATE Wallah, PW OnlyIAS" },
            ].map((tier, i, arr) => (
              <div
                key={i}
                role="row"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "16px 0",
                  borderBottom: i < arr.length - 1 ? "1px solid var(--border)" : "none",
                  gap: 12,
                  flexWrap: "wrap",
                }}
              >
                <div role="cell">
                  <div style={{ fontSize: 14, fontWeight: 600 }}>{tier.order}</div>
                  <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2 }}>{tier.desc}</div>
                </div>
                <div role="cell" style={{ fontSize: 20, fontWeight: 700, color: "var(--success)", flexShrink: 0 }}>
                  {tier.discount}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Internal linking cluster */}
      <section className="section section-border" aria-labelledby="related-codes">
        <div className="container">
          <h2 id="related-codes" className="section-heading">Explore by Exam</h2>
          <p style={{ fontSize: 14, color: "var(--text-secondary)", marginBottom: 20 }}>
            Looking for a coupon specific to your exam? Priyanshu&apos;s code works on all, but these pages have exam-specific details:
          </p>
          <div className="trust-grid">
            {[
              { href: "/pw-jee-coupon-code", label: "JEE Coupon Code", desc: "Lakshya JEE & Arjuna JEE discounts" },
              { href: "/pw-neet-coupon-code", label: "NEET Coupon Code", desc: "Lakshya NEET & Arjuna NEET discounts" },
              { href: "/pw-gate-coupon-code", label: "GATE Coupon Code", desc: "GATE Wallah batch discounts" },
              { href: "/pw-upsc-coupon-code", label: "UPSC Coupon Code", desc: "PW OnlyIAS UPSC discounts" },
              { href: "/pw-ssc-coupon-code", label: "SSC Coupon Code", desc: "SSC Wallah batch discounts" },
              { href: "/pw-skills-coupon-code", label: "Skills Coupon Code", desc: "PW Skills coding & finance discounts" },
            ].map((item, i) => (
              <Link
                key={i}
                href={item.href}
                style={{ textDecoration: "none" }}
              >
                <div className="trust-feature-card" style={{ cursor: "pointer" }}>
                  <div className="trust-feature-check">→</div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 2, color: "var(--text-primary)" }}>{item.label}</div>
                    <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>{item.desc}</div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section-border" aria-labelledby="faq-amb">
        <div className="container">
          <h2 id="faq-amb" className="section-heading">Frequently Asked Questions — PW Ambassador Code</h2>
          <div>
            {FAQ_DATA.map((item, i) => (
              <FAQItem key={i} question={item.q} answer={item.a} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-dark" style={{ padding: "48px 0" }}>
        <div className="container" style={{ textAlign: "center" }}>
          <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>
            Use the Ambassador Code Now
          </h2>
          <p style={{ fontSize: 15, marginBottom: 24, opacity: 0.85 }}>
            Code <strong>5233SHIK</strong> — valid on all PW batches through December 2026.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <a
              href="https://pw.live"
              target="_blank"
              rel="noopener noreferrer"
              id="amb-final-pw"
              className="btn-primary"
            >
              Enrol on pw.live
            </a>
            <a
              href={ambassador.social.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              id="amb-final-wa"
              className="btn-whatsapp"
            >
              Need Help? WhatsApp Priyanshu
            </a>
          </div>
        </div>
      </section>

      {/* Main PW coupon code link */}
      <section className="section section-border">
        <div className="container" style={{ textAlign: "center" }}>
          <p style={{ fontSize: 14, color: "var(--text-secondary)" }}>
            Looking for the full PW coupon code guide?{" "}
            <Link href="/pw-coupon-code" style={{ color: "var(--text-primary)", fontWeight: 600 }}>
              Read the complete PW Coupon Code guide →
            </Link>
          </p>
        </div>
      </section>

    </div>
  );
}
