"use client";

import { useState } from "react";
import Link from "next/link";
import data from "../../public/data/coupons.json";
import ReviewCard from "./ReviewCard";
import BatchCard from "./BatchCard";
import Image from "next/image";

const { coupons, batches, reviews, ambassador } = data;

const FAQ_DATA = [
  {
    q: "How do I use a PW coupon code?",
    a: "Copy the coupon code from this page, visit pw.live or open the PW app, select your desired batch, and paste the code at checkout. The discount will be applied instantly.",
  },
  {
    q: "Are these PW coupon codes verified?",
    a: "Yes, all coupons listed here are 100% verified and come directly from Physics Wallah through the official Campus Ambassador program. They are tested and updated regularly.",
  },
  {
    q: "How much discount can I get with a PW coupon code?",
    a: "You can save ₹150 to ₹5000 on PW batches using Priyanshu's exclusive coupon codes for JEE, NEET, GATE, UPSC, Foundation, and Skill courses.",
  },
  {
    q: "Do PW coupon codes expire?",
    a: "Yes, each coupon has an expiry date mentioned on the card. We update expired coupons regularly and add new ones as they become available.",
  },
  {
    q: "Do I pay anything extra to get these codes?",
    a: "No, you never pay anything extra. These coupons only give you a discount on the original price. There are no hidden charges or fees.",
  },
  {
    q: "Can I get PW coupon codes for JEE and NEET both?",
    a: "Yes! Priyanshu provides separate coupon codes for JEE (Lakshya, Arjuna JEE), NEET (Arjuna NEET), Foundation, GATE, UPSC and Skill batches. Use category filter on the Coupons page.",
  },
  {
    q: "Can I contact Priyanshu directly?",
    a: "Absolutely! You can reach out on WhatsApp anytime. Priyanshu personally helps with course selection, coupon queries, and study guidance.",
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

function HeroCouponCard({ coupon }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(coupon.code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="hero-coupon-card">
      <div className="hero-coupon-left">
        <div className="hero-coupon-code">{coupon.code}</div>
        <div className="hero-coupon-discount">{coupon.discount}</div>
        <div className="hero-coupon-desc">{coupon.description}</div>
      </div>
      <button
        onClick={handleCopy}
        className={`hero-coupon-btn ${copied ? "copy-success" : ""}`}
        aria-label={`Copy coupon code ${coupon.code}`}
      >
        {copied ? "✓ Copied!" : "Copy Code"}
      </button>
    </div>
  );
}

export default function HomeContent() {
  return (
    <div style={{ paddingBottom: 80 }}>

      <section className="hero-section" aria-label="Hero section">
        <div className="container">

          <div className="hero-top">
            <div className="hero-badge-strip">
              <span className="hero-badge">✓ Official PW Campus Ambassador</span>
              <span className="hero-badge">✓ IIT Patna</span>
              <span className="hero-badge">✓ Updated Daily</span>
              <span className="hero-badge">✓ 100% Verified</span>
            </div>

            <h1 className="hero-h1">
              PW Coupon Code 2026 – Save Up to ₹5000 on PW Courses
            </h1>
            <p className="hero-subtext">
              Exclusive Physics Wallah coupon codes by Priyanshu — India&apos;s #1 PW Campus Ambassador &amp; Student of IIT Patna. Get verified discount codes for JEE, NEET, GATE, UPSC, SSC, Foundation &amp; Skill batches.
            </p>
          </div>

          <div className="hero-coupons-grid" aria-label="Latest PW coupon codes">
            {coupons.slice(0, 4).map((coupon) => (
              <HeroCouponCard key={coupon.id} coupon={coupon} />
            ))}
          </div>

          <div style={{ padding: "16px 0 24px", textAlign: "center" }}>
            <p style={{ fontSize: 18, fontWeight: 600, color: "var(--text-primary)", marginBottom: 20 }}>
              If you have any doubt, contact me on whatsapp for assistance
            </p>
          </div>

          <div className="hero-cta-row">
            <Link href="/coupons" id="hero-view-all" className="btn-primary">
              View All Coupon Codes
            </Link>
            <a
              href={ambassador.social.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              id="hero-whatsapp"
              className="btn-whatsapp"
            >
              WhatsApp for Code
            </a>
          </div>

          <div className="hero-stats-row">
            <div className="stat-pill">
              <span className="stat-pill-value">50,000+</span>
              <span className="stat-pill-label">Students Helped</span>
            </div>
            <div className="stat-pill">
              <span className="stat-pill-value">₹2.5 Cr+</span>
              <span className="stat-pill-label">Total Savings</span>
            </div>
            <div className="stat-pill">
              <span className="stat-pill-value">#1</span>
              <span className="stat-pill-label">PW Ambassador in India</span>
            </div>
            <div className="stat-pill">
              <span className="stat-pill-value">100%</span>
              <span className="stat-pill-label">Verified Codes</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-border" aria-label="Trust indicators">
        <div className="container">
          <div className="trust-strip">
            {[
              "Official PW Campus Ambassador",
              "Student of IIT Patna",
              "Codes Updated Daily",
              "Student First Guidance",
            ].map((text, i) => (
              <div key={i} className="trust-strip-item">
                <span className="trust-check">✓</span>
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-border" aria-labelledby="ambassador-heading">
        <div className="container">
          <h2 id="ambassador-heading" className="section-heading">About Priyanshu – Your PW Campus Ambassador</h2>
          <div className="ambassador-card">
            <div className="ambassador-img-wrap">
              <Image
                src="/priyanshu.jpg"
                alt="Priyanshu Shekhar – India's #1 PW Campus Ambassador, IIT Patna"
                width={120}
                height={120}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
            <div className="ambassador-body">
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                <h3 style={{ fontSize: 17, fontWeight: 700 }}>{ambassador.name}</h3>
                <span className="verified-badge">✓ Verified</span>
              </div>
              <p style={{ fontSize: 13, color: "var(--text-secondary)", marginBottom: 4 }}>{ambassador.title}</p>
              <p style={{ fontSize: 13, color: "var(--success)", fontWeight: 600, marginBottom: 8 }}>🎓 Student of IIT Patna</p>
              <p style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.6 }}>
                {ambassador.bio}
              </p>
              <div style={{ marginTop: 16, display: "flex", gap: 10, flexWrap: "wrap" }}>
                <Link href="/about" className="btn-secondary" style={{ fontSize: 13 }}>
                  Read Full Story →
                </Link>
                <a
                  href={ambassador.social.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp"
                  style={{ fontSize: 13 }}
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-border" aria-labelledby="top-courses-heading">
        <div className="container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <h2 id="top-courses-heading" className="section-heading" style={{ marginBottom: 0 }}>
              Top PW Courses with Discount
            </h2>
            <Link
              href="/courses"
              style={{ fontSize: 14, fontWeight: 600, color: "var(--text-secondary)", textDecoration: "none" }}
            >
              View All →
            </Link>
          </div>
          <div className="courses-scroll">
            {batches.slice(0, 4).map((batch) => (
              <BatchCard key={batch.id} batch={batch} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-border" aria-labelledby="reviews-heading">
        <div className="container">
          <h2 id="reviews-heading" className="section-heading">What Students Say</h2>
          <p style={{ fontSize: 14, color: "var(--text-secondary)", marginBottom: 20, marginTop: -8 }}>
            Real reviews from students who saved using Priyanshu&apos;s PW coupon codes
          </p>
          <div className="review-grid">
            {reviews.slice(0, 4).map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-border" aria-labelledby="why-trust-heading">
        <div className="container">
          <h2 id="why-trust-heading" className="section-heading">Why Students Trust Priyanshu</h2>
          <div className="trust-grid">
            {[
              { title: "Official PW Campus Ambassador", desc: "Directly appointed by Physics Wallah. 100% authorised." },
              { title: "#1 in India", desc: "Ranked #1 among all PW campus ambassadors in India." },
              { title: "IIT Patna Student", desc: "Currently studying at IIT Patna — guides from personal experience." },
              { title: "50,000+ Students", desc: "Helped over 50,000 students get discounts on PW courses." },
              { title: "Real Verified Codes", desc: "All codes are tested before being published. No fakes." },
              { title: "Daily Updates", desc: "Codes and course info refreshed regularly." },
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

      <section className="section-dark" style={{ padding: "48px 0" }} aria-labelledby="community-heading">
        <div className="container" style={{ textAlign: "center" }}>
          <h2 id="community-heading" style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>
            Get PW Coupon Codes Instantly
          </h2>
          <p style={{ fontSize: 15, marginBottom: 28 }}>
            Join 50,000+ students. Get the latest PW coupon codes, exam updates, and free study resources directly on WhatsApp.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <a
              href={ambassador.social.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              id="join-whatsapp"
              className="btn-whatsapp"
              style={{ flex: "0 1 180px" }}
            >
              Join WhatsApp
            </a>
            <a
              href={ambassador.social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              id="join-youtube"
              className="btn-youtube"
              style={{ flex: "0 1 180px" }}
            >
              ▶ YouTube Channel
            </a>
            <a
              href={ambassador.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              id="join-instagram"
              className="btn-instagram"
              style={{ flex: "0 1 180px" }}
            >
              Instagram
            </a>
          </div>
        </div>
      </section>

      <section className="section section-border" aria-labelledby="faq-heading">
        <div className="container">
          <h2 id="faq-heading" className="section-heading">Frequently Asked Questions about PW Coupon Codes</h2>
          <div>
            {FAQ_DATA.map((item, i) => (
              <FAQItem key={i} question={item.q} answer={item.a} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-border" aria-labelledby="about-pw-heading">
        <div className="container">
          <h2 id="about-pw-heading" className="section-heading">About Physics Wallah (PW) Coupon Codes</h2>
          <div style={{ fontSize: 15, color: "var(--text-secondary)", lineHeight: 1.8 }}>
            <p style={{ marginBottom: 12 }}>
              Physics Wallah (PW) is India&apos;s largest online education platform, offering courses for JEE, NEET, GATE, UPSC, Foundation, SSC, Banking, MBA, CA, UGC NET and Skill development.
            </p>
            <p style={{ marginBottom: 12 }}>
              With a PW coupon code from Priyanshu, you can save an additional ₹150 to ₹5000 on popular batches like Lakshya JEE, Arjuna NEET, GATE Wallah, PW OnlyIAS, SSC Wallah, and many more.
            </p>
            <p>
              As India&apos;s #1 PW Campus Ambassador and a proud student of IIT Patna, Priyanshu provides verified, working coupon codes updated daily. All codes are directly obtained from Physics Wallah&apos;s official campus ambassador program.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
