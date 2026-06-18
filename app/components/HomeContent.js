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
    q: "How do I use a coupon?",
    a: "Copy the coupon code from this page, visit pw.live or open the PW app, select your desired batch, and paste the code at checkout. The discount will be applied instantly.",
  },
  {
    q: "Are coupons verified?",
    a: "Yes, all coupons listed here are 100% verified and come directly from Physics Wallah through the official Ambassador program. They are tested and updated daily.",
  },
  {
    q: "Do coupons expire?",
    a: "Yes, each coupon has an expiry date mentioned on the card. We update expired coupons regularly and add new ones as they become available.",
  },
  {
    q: "Do I pay extra?",
    a: "No, you never pay anything extra. These coupons only give you a discount on the original price. There are no hidden charges or fees.",
  },
  {
    q: "Can I contact you?",
    a: "Absolutely! You can reach out to me on Telegram or WhatsApp anytime. I'm happy to help with course selection, coupon queries, or any study-related guidance.",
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

function FeaturedCouponCard({ coupon }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(coupon.code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="card" style={{ padding: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div style={{ flex: 1 }}>
          <div className="coupon-code-display" style={{ marginBottom: 8 }}>{coupon.code}</div>
          <div style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginBottom: 2 }}>
            {coupon.discount}
          </div>
          <p style={{ fontSize: 13, color: "var(--text-secondary)", marginBottom: 4 }}>{coupon.description}</p>
          <p style={{ fontSize: 12, color: "var(--text-muted)" }}>Expires {coupon.expiresAt}</p>
        </div>
        <button
          onClick={handleCopy}
          className={`btn-primary ${copied ? "copy-success" : ""}`}
          style={{ fontSize: 13, padding: "10px 18px", flexShrink: 0, marginLeft: 16, alignSelf: "center" }}
          aria-label={`Copy coupon code ${coupon.code}`}
        >
          {copied ? "✓ Copied" : "Copy"}
        </button>
      </div>
    </div>
  );
}

export default function HomeContent() {
  return (
    <div style={{ paddingBottom: 80 }}>

      <section style={{ padding: "32px 0 40px" }} aria-label="Hero section">
        <div className="container">
          <div className="hero-desktop">

            <div className="hero-image-col" style={{ marginBottom: 24 }}>
              <div
                style={{
                  width: "100%",
                  maxWidth: 280,
                  aspectRatio: "3 / 4",
                  borderRadius: 16,
                  overflow: "hidden",
                  margin: "0 auto",
                }}
              >
                <Image
                  src="/priyanshu.png"
                  alt="Priyanshu – PW Brand Ambassador Bihar"
                  width={280}
                  height={373}
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  loading="eager"
                />
              </div>
            </div>


            <div className="hero-content-col">
              <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 12, lineHeight: 1.2 }}>
                Save More On PW Courses
              </h1>
              <p style={{ fontSize: 16, color: "var(--text-secondary)", lineHeight: 1.6, marginBottom: 24 }}>
                Get verified discount coupons, honest course guidance, and student resources from a trusted PW Ambassador.
              </p>


              <div style={{ display: "flex", gap: 12, marginBottom: 32 }}>
                <Link
                  href="/coupons"
                  id="hero-view-coupons"
                  className="btn-primary"
                  style={{ flex: 1, textAlign: "center" }}
                >
                  View Coupons
                </Link>
                <Link
                  href="/courses"
                  id="hero-explore-courses"
                  className="btn-secondary"
                  style={{ flex: 1, textAlign: "center" }}
                >
                  Explore Courses
                </Link>
              </div>


              <div style={{ display: "flex", gap: 12 }}>
                <div className="stat-card">
                  <span className="stat-value">50,000+</span>
                  <span className="stat-label">Students Helped</span>
                </div>
                <div className="stat-card">
                  <span className="stat-value">₹2.5 Cr+</span>
                  <span className="stat-label">Savings Generated</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      <section className="section section-border" aria-label="Trust indicators">
        <div className="container">
          <div className="trust-strip">
            {[
              "Verified PW Ambassador",
              "Updated Coupons Daily",
              "Student First Guidance",
              "Official PW Course Links",
            ].map((text, i) => (
              <div key={i} className="trust-strip-item">
                <span className="trust-check">✓</span>
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>


      <section className="section section-border" aria-labelledby="featured-coupons-heading">
        <div className="container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <h2 id="featured-coupons-heading" className="section-heading" style={{ marginBottom: 0 }}>
              Latest Working Coupons
            </h2>
            <Link
              href="/coupons"
              style={{ fontSize: 14, fontWeight: 600, color: "var(--text-secondary)", textDecoration: "none" }}
            >
              View All →
            </Link>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {coupons.slice(0, 3).map((coupon) => (
              <FeaturedCouponCard key={coupon.id} coupon={coupon} />
            ))}
          </div>
        </div>
      </section>


      <section className="section section-border" aria-labelledby="trust-heading">
        <div className="container">
          <h2 id="trust-heading" className="section-heading">Why Students Trust Me</h2>
          <div className="card" style={{ padding: 0, overflow: "hidden" }}>
            {[
              "Official PW Ambassador",
              "50,000+ Students Helped",
              "Transparent Reviews",
              "Real Screenshots",
              "Honest Guidance",
            ].map((text, i, arr) => (
              <div
                key={i}
                style={{
                  padding: "16px 20px",
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  borderBottom: i < arr.length - 1 ? "1px solid var(--border)" : "none",
                  fontSize: 15,
                }}
              >
                <span style={{ color: "var(--success)", fontWeight: 700 }}>✓</span>
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>


      <section className="section section-border" aria-labelledby="ambassador-heading">
        <div className="container">
          <h2 id="ambassador-heading" className="section-heading">About Ambassador</h2>
          <div className="card" style={{ padding: 20 }}>
            <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
              <div
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: "50%",
                  overflow: "hidden",
                  flexShrink: 0,
                }}
              >
                <Image
                  src="/priyanshu.png"
                  alt="Priyanshu – PW Brand Ambassador"
                  width={72}
                  height={72}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
              <div>
                <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 2 }}>{ambassador.name}</h3>
                <p style={{ fontSize: 13, color: "var(--text-secondary)", marginBottom: 8 }}>{ambassador.title}</p>
                <p style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.6 }}>
                  {ambassador.bio}
                </p>
              </div>
            </div>
            <div style={{ marginTop: 16 }}>
              <Link href="/about" className="btn-secondary" style={{ fontSize: 14, display: "inline-flex" }}>
                Read Full Story →
              </Link>
            </div>
          </div>
        </div>
      </section>


      <section className="section section-border" aria-labelledby="top-courses-heading">
        <div className="container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <h2 id="top-courses-heading" className="section-heading" style={{ marginBottom: 0 }}>
              Top PW Courses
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
          <h2 id="reviews-heading" className="section-heading">Student Reviews</h2>
          <div className="review-grid">
            {reviews.slice(0, 4).map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        </div>
      </section>


      <section className="section-dark" style={{ padding: "48px 0" }} aria-labelledby="community-heading">
        <div className="container" style={{ textAlign: "center" }}>
          <h2 id="community-heading" style={{ fontSize: 24, fontWeight: 700, marginBottom: 8 }}>
            Join Thousands Of Students
          </h2>
          <p style={{ fontSize: 15, marginBottom: 28 }}>
            Get instant coupon updates and exam guidance.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
            <a
              href={ambassador.social.telegram}
              target="_blank"
              rel="noopener noreferrer"
              id="join-telegram"
              className="btn-primary"
              style={{ flex: "0 1 180px" }}
            >
              Join Telegram
            </a>
            <a
              href={ambassador.social.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              id="join-whatsapp"
              className="btn-outline-yellow"
              style={{ flex: "0 1 180px", color: "#FFFFFF", borderColor: "#FFFFFF" }}
            >
              Join WhatsApp
            </a>
          </div>
        </div>
      </section>


      <section className="section section-border" aria-labelledby="faq-heading">
        <div className="container">
          <h2 id="faq-heading" className="section-heading">Frequently Asked Questions</h2>
          <div>
            {FAQ_DATA.map((item, i) => (
              <FAQItem key={i} question={item.q} answer={item.a} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
