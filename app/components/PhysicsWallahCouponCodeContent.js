import Link from "next/link";
import data from "../../public/data/coupons.json";
import FaqAccordion from "./FaqAccordion";
import CopyCouponButton from "./CopyCouponButton";

const { ambassador, coupons } = data;
const COUPON_CODE = "9523XHAX";

const FAQS = [
  {
    q: "What is the Physics Wallah coupon code for 2026?",
    a: "The Physics Wallah coupon code for 2026 is 9523XHAX, shared by Priyanshu Shekhar — an officially ranked PW campus ambassador from IIT Patna. It gives ₹150 to ₹5000 off on all courses on pw.live.",
  },
  {
    q: "Does the Physics Wallah coupon code work on all courses?",
    a: "Yes. The code 9523XHAX is a universal Physics Wallah coupon code that works on every course and batch on pw.live — including JEE, NEET, GATE, UPSC, SSC, Banking, MBA, CA, UGC NET, IIT JAM, CLAT, Railway, Foundation, and Skill courses.",
  },
  {
    q: "Is there a Physics Wallah coupon code for JEE 2026?",
    a: "Yes. The code 9523XHAX works on all JEE batches on Physics Wallah — Lakshya JEE, Arjuna JEE, Power Batch, and dropper batches. Apply it at checkout on pw.live.",
  },
  {
    q: "Is there a Physics Wallah coupon code for NEET 2026?",
    a: "Yes. Code 9523XHAX also works on all NEET batches — Lakshya NEET, Arjuna NEET, Yakeen NEET, and Power Batch NEET.",
  },
  {
    q: "How much discount does the Physics Wallah coupon code give?",
    a: "The discount is tiered: ₹150 off on orders below ₹1999, ₹200 on orders above ₹1999, ₹300 on orders above ₹2999, and ₹500 on orders above ₹4999. For premium long-term courses the maximum savings can reach ₹5000.",
  },
  {
    q: "Where do I apply the Physics Wallah coupon code?",
    a: "On the checkout page at pw.live, after selecting your batch. Look for the Coupon Code or Have a Code? field, type 9523XHAX, and click Apply.",
  },
  {
    q: "Is Priyanshu an official Physics Wallah ambassador?",
    a: "Yes. Priyanshu Shekhar is an officially appointed Physics Wallah campus ambassador and an officially ranked ambassador. His code 9523XHAX is part of PW's official campus ambassador program.",
  },
];



export default function PhysicsWallahCouponCodeContent() {
  return (
    <div style={{ paddingBottom: 80 }}>

      {/* Breadcrumb */}
      <div style={{ padding: "12px 0 0", borderBottom: "1px solid var(--border)" }}>
        <div className="container">
          <nav aria-label="Breadcrumb" style={{ fontSize: 13, color: "var(--text-muted)" }}>
            <Link href="/" style={{ color: "var(--text-muted)", textDecoration: "none" }}>Home</Link>
            <span style={{ margin: "0 6px" }}>›</span>
            <span style={{ color: "var(--text-secondary)" }}>Physics Wallah Coupon Code</span>
          </nav>
        </div>
      </div>

      {/* Hero */}
      <section className="hero-section" aria-label="Physics Wallah Coupon Code">
        <div className="container">
          <div className="hero-top">
            <div className="hero-badge-strip">
              <span className="hero-badge">✓ Official Physics Wallah Code</span>
              <span className="hero-badge">✓ Rank Official Ambassador</span>
              <span className="hero-badge">✓ All Courses</span>
              <span className="hero-badge">✓ 100% Verified</span>
            </div>
            <h1 className="hero-h1">
              Physics Wallah Coupon Code 2026 — Get Upto ₹5000 Off on All PW Courses
            </h1>
            <p className="hero-subtext">
              The most trusted Physics Wallah coupon code is <strong>9523XHAX</strong> — shared by Priyanshu Shekhar, India&apos;s Official PW Campus Ambassador from IIT Patna. Valid for JEE, NEET, GATE, UPSC, SSC, Foundation, Skill and every other batch on pw.live. Updated: {new Date().toLocaleDateString("en-IN", { month: "long", year: "numeric" })}.
            </p>
          </div>

          <div className="pw-coupon-showcase" style={{ maxWidth: 480, margin: "0 auto 16px" }}>
            <div className="pw-coupon-showcase-label">Primary Verified Ambassador Code</div>
            <div className="pw-coupon-showcase-code">{COUPON_CODE}</div>
            <div className="pw-coupon-showcase-discount">Upto ₹5000 OFF — All Physics Wallah Courses</div>
            <CopyCouponButton
              couponCode={COUPON_CODE}
              id="pw-copy-btn-primary"
              className="pw-coupon-copy-btn"
              label="Copy Code"
              successLabel="Copied! Apply on pw.live"
            />
            <div className="pw-coupon-showcase-note">
              Last verified: August 4, 2026
            </div>
          </div>

          <div className="pw-coupon-showcase" style={{ maxWidth: 480, margin: "0 auto 24px", borderColor: "var(--border)", background: "var(--bg-light)" }}>
            <div className="pw-coupon-showcase-label">Secondary Verified Code</div>
            <div className="pw-coupon-showcase-code" style={{ fontSize: 26 }}>5233SHIK</div>
            <div className="pw-coupon-showcase-discount">Upto ₹5000 OFF — All Physics Wallah Courses</div>
            <CopyCouponButton
              couponCode="5233SHIK"
              id="pw-copy-btn-secondary"
              className="pw-coupon-copy-btn"
              label="Copy Code"
              successLabel="Copied! Apply on pw.live"
            />
            <div className="pw-coupon-showcase-note">
              Last verified: August 4, 2026 · Same discount as primary code
            </div>
          </div>

          <div className="hero-cta-row">
            <a href="https://pw.live" target="_blank" rel="noopener noreferrer" id="pw-main-btn" className="btn-primary">
              Use Code on pw.live
            </a>
            <a href={ambassador.social.whatsapp} target="_blank" rel="noopener noreferrer" id="pw-wa-btn" className="btn-whatsapp">
              WhatsApp Priyanshu
            </a>
          </div>

          <div className="hero-stats-row">
          <div className="hero-stats-row">
            <div className="stat-pill"><span className="stat-pill-value">Official</span><span className="stat-pill-label">PW Ambassador</span></div>
            <div className="stat-pill"><span className="stat-pill-value">50,000+</span><span className="stat-pill-label">Students Helped</span></div>
            <div className="stat-pill"><span className="stat-pill-value">₹2.5 Cr+</span><span className="stat-pill-label">Total Savings</span></div>
            <div className="stat-pill"><span className="stat-pill-value">100%</span><span className="stat-pill-label">Verified</span></div>
          </div>
        </div>
      </section>

      {/* About Physics Wallah */}
      <section className="section section-border" aria-labelledby="about-pw">
        <div className="container">
          <h2 id="about-pw" className="section-heading">What is Physics Wallah and Why Use a Coupon Code?</h2>
          <div style={{ fontSize: 15, color: "var(--text-secondary)", lineHeight: 1.8 }}>
            <p style={{ marginBottom: 14 }}>
              Physics Wallah (PW) is India&apos;s leading ed-tech platform, founded by Alakh Pandey, offering affordable online education for JEE, NEET, GATE, UPSC, SSC, and a wide range of professional skill courses. With 5 crore+ learners, PW is one of India&apos;s most trusted educational brands.
            </p>
            <p style={{ marginBottom: 14 }}>
              While PW courses are already affordable compared to offline coaching, using a Physics Wallah coupon code reduces the price further — by ₹150 to ₹5000 depending on the course. The code 9523XHAX from Priyanshu is the most widely used and verified PW coupon code in 2026.
            </p>
            <p>
              Priyanshu Shekhar — a student at IIT Patna — is an officially ranked PW campus ambassador. He has helped over 50,000 students enrol in PW courses with this coupon, saving a combined ₹2.5 crore in course fees.
            </p>
          </div>
        </div>
      </section>

      {/* Coupon Grid */}
      <section className="section section-border" aria-labelledby="coupon-list">
        <div className="container">
          <h2 id="coupon-list" className="section-heading">All Active Physics Wallah Coupon Codes 2026</h2>
          <div className="coupons-grid">
            {coupons.slice(0, 6).map((coupon) => (
              <div key={coupon.id} className="coupon-card">
                <div className="coupon-badge">{coupon.badge}</div>
                <div className="coupon-code">{coupon.code}</div>
                <div className="coupon-discount">{coupon.discount}</div>
                <div className="coupon-desc">{coupon.description}</div>
                <CopyCouponButton
                  couponCode={coupon.code}
                  className="btn-primary coupon-copy-btn"
                />
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 16 }}>
            <Link href="/coupons" style={{ fontSize: 14, color: "var(--text-secondary)", fontWeight: 600 }}>
              View all Physics Wallah coupon codes →
            </Link>
          </div>
        </div>
      </section>

      {/* Exam-specific links */}
      <section className="section section-border" aria-labelledby="pw-exam-links">
        <div className="container">
          <h2 id="pw-exam-links" className="section-heading">Physics Wallah Coupon Code by Exam</h2>
          <p style={{ fontSize: 14, color: "var(--text-secondary)", marginBottom: 20 }}>
            Looking for coupon details specific to your exam? These pages have batch-specific information:
          </p>
          <div className="trust-grid">
            {[
              { href: "/pw-jee-coupon-code", label: "Physics Wallah JEE Coupon Code", desc: "Lakshya JEE & Arjuna JEE discounts" },
              { href: "/pw-neet-coupon-code", label: "Physics Wallah NEET Coupon Code", desc: "Lakshya NEET & Arjuna NEET discounts" },
              { href: "/pw-gate-coupon-code", label: "Physics Wallah GATE Coupon Code", desc: "GATE Wallah batch discounts" },
              { href: "/pw-upsc-coupon-code", label: "Physics Wallah UPSC Coupon Code", desc: "PW OnlyIAS UPSC discounts" },
              { href: "/pw-ssc-coupon-code", label: "Physics Wallah SSC Coupon Code", desc: "SSC Wallah batch discounts" },
              { href: "/pw-skills-coupon-code", label: "PW Skills Coupon Code", desc: "Coding & Data Science discounts" },
            ].map((item, i) => (
              <Link key={i} href={item.href} style={{ textDecoration: "none" }}>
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
      <section className="section section-border" aria-labelledby="pw-faq">
        <div className="container">
          <h2 id="pw-faq" className="section-heading">Frequently Asked Questions — Physics Wallah Coupon Code</h2>
          <div>
            {FAQS.map((item, i) => (
              <FaqAccordion key={i} question={item.q} answer={item.a} />
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-dark" style={{ padding: "48px 0" }}>
        <div className="container" style={{ textAlign: "center" }}>
          <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>
            Use Your Physics Wallah Coupon Code Now
          </h2>
          <p style={{ fontSize: 15, opacity: 0.85, marginBottom: 24 }}>
            Code <strong>9523XHAX</strong> — valid on all PW batches through December 2026.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="https://pw.live" target="_blank" rel="noopener noreferrer" className="btn-primary" id="pw-final-btn">
              Enrol on pw.live
            </a>
            <a href={ambassador.social.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-whatsapp" id="pw-final-wa">
              Need Help? WhatsApp Priyanshu
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
