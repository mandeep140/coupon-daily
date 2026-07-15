import Link from "next/link";
import FaqAccordion from "./FaqAccordion";
import CopyCouponButton from "./CopyCouponButton";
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

function HeroCouponCard({ coupon }) {
  return (
    <div className="hero-coupon-card">
      <div className="hero-coupon-left">
        <div className="hero-coupon-code">{coupon.code}</div>
        <div className="hero-coupon-discount">{coupon.discount}</div>
        <div className="hero-coupon-desc">{coupon.description}</div>
      </div>
      <CopyCouponButton
        couponCode={coupon.code}
        id={`hero-copy-${coupon.id}`}
        className="hero-coupon-btn"
      />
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
            <div className="hero-coupons-grid" aria-label="Latest PW coupon codes">
              {coupons.slice(0, 4).map((coupon) => (
                <HeroCouponCard key={coupon.id} coupon={coupon} />
              ))}
            </div>
            <p className="hero-subtext">
              Looking for the latest and verified PW Coupon Code 2026 to save big on your online coaching fees? You're in the right place. We bring you the most trusted and updated Physics Wallah promo codes that help students unlock massive discounts on top-selling batches, test series, and study materials.
            </p>
            <p className="hero-subtext" style={{ marginTop: "12px" }}>
              Whether you are preparing for competitive exams like JEE Main, JEE Advanced, NEET UG, UPSC, SSC, Banking, GATE, CUET, MBA CAT, NDA, professional courses such as CA and CS, these exclusive PW discount codes can help you reduce your learning costs by up to 99%.
            </p>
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
                priority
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
              <FaqAccordion key={i} question={item.q} answer={item.a} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-border" aria-labelledby="blog-heading">
        <div className="container">
          <h2 id="blog-heading" className="section-heading">How to Maximize Your Savings on Physics Wallah in 2026</h2>
          <div className="blog-content" style={{ fontSize: 15, color: "var(--text-secondary)", lineHeight: 1.8 }}>
            <p style={{ marginBottom: 16 }}>
              Preparing for competitive exams in India is a tough grind, and the last thing you should worry about is the cost of quality coaching. Physics Wallah (PW) has already revolutionized the ed-tech space with affordable pricing, but did you know you can reduce these costs even further? By using an official PW coupon code during checkout, you can unlock instant discounts on almost every batch available on the platform.
            </p>

            <h3 style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginTop: 24, marginBottom: 12 }}>
              PW Coupon Code Discount Structure
            </h3>
            <p style={{ marginBottom: 12 }}>
              The code <strong>1662SOET</strong> works on a tiered discount model. The more expensive your course, the more you save. Here is the exact discount structure:
            </p>
            <div style={{ overflowX: "auto", marginBottom: 16 }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }} aria-label="PW coupon code discount tiers">
                <thead>
                  <tr style={{ background: "var(--pw-yellow-light)", borderBottom: "2px solid var(--pw-yellow)" }}>
                    <th style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: "var(--text-primary)" }}>Order Value</th>
                    <th style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: "var(--text-primary)" }}>Discount</th>
                    <th style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: "var(--text-primary)" }}>Applicable Batches</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { order: "Any order", discount: "₹150 OFF", batches: "All PW courses (minimum discount)" },
                    { order: "Above ₹1,999", discount: "₹200 OFF", batches: "Foundation, Skill, Banking, SSC batches" },
                    { order: "Above ₹2,999", discount: "₹300 OFF", batches: "Mid-range JEE, NEET, GATE batches" },
                    { order: "Above ₹4,999", discount: "₹500 OFF", batches: "Lakshya JEE, GATE Wallah, PW OnlyIAS UPSC" },
                    { order: "Premium batches", discount: "Up to ₹5,000 OFF", batches: "Select long-term premium programs" },
                  ].map((row, i) => (
                    <tr key={i} style={{ borderBottom: "1px solid var(--border)", background: i % 2 === 0 ? "var(--bg-white)" : "var(--bg-light)" }}>
                      <td style={{ padding: "10px 14px", color: "var(--text-primary)", fontWeight: 600 }}>{row.order}</td>
                      <td style={{ padding: "10px 14px", color: "var(--success)", fontWeight: 700 }}>{row.discount}</td>
                      <td style={{ padding: "10px 14px", color: "var(--text-secondary)" }}>{row.batches}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p style={{ marginBottom: 16 }}>
              Whether you&apos;re an engineering aspirant aiming for the IITs or a medical hopeful preparing for NEET, finding the right batch is crucial. For instance, class 11 and 12 students typically enroll in the Arjuna and Lakshya batches. If you are targeting engineering, make sure to check out our dedicated <Link href="/pw-jee-coupon-code" style={{ fontWeight: 600, textDecoration: "underline", color: "inherit" }}>PW JEE coupon code</Link> page to secure the best price for your preparation journey. Similarly, future doctors can find maximum savings for their batches on our <Link href="/pw-neet-coupon-code" style={{ fontWeight: 600, textDecoration: "underline", color: "inherit" }}>PW NEET coupon code</Link> guide.
            </p>

            <p style={{ marginBottom: 16 }}>
              But PW isn&apos;t just about JEE and NEET anymore. If you prefer a traditional classroom environment, the Vidyapeeth offline centers offer incredible infrastructure and doubt-solving facilities. You can apply our <Link href="/pw-vidyapeeth-coupon-code" style={{ fontWeight: 600, textDecoration: "underline", color: "inherit" }}>PW Vidyapeeth coupon code</Link> at the time of your offline admission to cut down on those center fees significantly.
            </p>

            <h3 style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginTop: 24, marginBottom: 12 }}>
              Beyond Engineering and Medical
            </h3>
            <p style={{ marginBottom: 16 }}>
              Physics Wallah has expanded its horizons to help graduates and professionals as well. If you are an engineering graduate looking to crack the GATE exam or secure a PSU job, the GATE Wallah batches are highly recommended. Don&apos;t forget to use a <Link href="/pw-gate-coupon-code" style={{ fontWeight: 600, textDecoration: "underline", color: "inherit" }}>PW GATE coupon code</Link> before making your payment.
            </p>

            <p style={{ marginBottom: 16 }}>
              For civil services aspirants, the OnlyIAS collaboration brings top-tier UPSC coaching at unmatched prices. We track the latest <Link href="/pw-upsc-coupon-code" style={{ fontWeight: 600, textDecoration: "underline", color: "inherit" }}>PW UPSC coupon codes</Link> so you don&apos;t have to pay full price for these comprehensive programs. And if you&apos;re looking to upskill in tech, data science, or finance, the <Link href="/pw-skills-coupon-code" style={{ fontWeight: 600, textDecoration: "underline", color: "inherit" }}>PW Skills coupon code</Link> will help you access premium certification courses without breaking the bank.
            </p>

            <h3 style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginTop: 24, marginBottom: 12 }}>
              Why Trust Us?
            </h3>
            <p>
              As India&apos;s #1 PW Campus Ambassador and a student at IIT Patna, my goal is to ensure nobody overpays for their education. The codes provided here—like <strong>1662SOET</strong>—are 100% verified, updated daily, and sourced directly from Physics Wallah. Just pick the course that aligns with your goals, apply the code, and focus entirely on your studies.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
