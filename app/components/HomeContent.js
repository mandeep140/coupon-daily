import Link from "next/link";
import FaqAccordion from "./FaqAccordion";
import CopyCouponButton from "./CopyCouponButton";
import data from "../../public/data/coupons.json";
import ReviewCard from "./ReviewCard";
import BatchCard from "./BatchCard";
import BlogCard from "./BlogCard";
import Image from "next/image";
import FreshnessBar from "./FreshnessBar";
import CouponHistoryWidget from "./CouponHistoryWidget";
import EditorialInsightsBox from "./EditorialInsightsBox";
import SavingsCalculator from "./SavingsCalculator";

const { coupons, batches, reviews, ambassador, couponHistory, editorialMeta } = data;

const PRIMARY_CODE = "9523XHAX";
const SECONDARY_CODE = "5233SHIK";

const BLOG_POSTS = [
  {
    slug: "how-to-find-genuine-pw-coupon-codes",
    href: "/blog/how-to-find-genuine-pw-coupon-codes",
    tag: "Guide",
    title: "How to Find and Identify Genuine PW Coupon Codes in 2026",
    excerpt: "Step-by-step guide to finding real, working Physics Wallah coupon codes and avoiding fake ones. Learn to verify sources and save safely.",
    date: "August 1, 2026",
    readTime: "8 min read",
  },
  {
    slug: "best-time-to-buy-pw-courses-2026",
    href: "/blog/best-time-to-buy-pw-courses-2026",
    tag: "Strategy",
    title: "Best Time to Buy PW Courses in 2026 – Sale Calendar and Strategy",
    excerpt: "Complete PW sale calendar for 2026 with discount stacking strategy to combine sale prices with coupon code 9523XHAX for maximum savings.",
    date: "August 1, 2026",
    readTime: "7 min read",
  },
  {
    slug: "pw-independence-day-sale-august-2026",
    href: "/blog/pw-independence-day-sale-august-2026",
    tag: "Sale Alert",
    title: "PW Independence Day Sale August 2026 – Discount Guide for All PW Batches",
    excerpt: "Complete guide to PW Independence Day Sale 2026 — what discounts to expect, which batches are covered, and how to stack code 9523XHAX for maximum savings on JEE, NEET, UPSC, GATE, and SSC.",
    date: "August 1, 2026",
    readTime: "5 min read",
  },
  {
    slug: "pw-guru-purnima-sale-july-2026",
    href: "/blog/pw-guru-purnima-sale-july-2026",
    tag: "Sale Alert",
    title: "PW Guru Purnima Sale July 2026 – UPSC & GATE Discounts + New Launches",
    excerpt: "Complete guide to the Guru Purnima Sale — Rs. 500 off on UPSC batches, Rs. 400 off on GATE batches, plus Rs. 250 off on new IIT JAM Saakaar 4.0 and MBA Fastrack 2026 launches.",
    date: "July 26, 2026",
    readTime: "5 min read",
  },
  {
    slug: "5-ways-to-save-money-on-pw-courses",
    href: "/blog/5-ways-to-save-money-on-pw-courses",
    tag: "Tips",
    title: "5 Proven Ways to Save Money on Physics Wallah Courses in 2026",
    excerpt: "From scholarship tests to referral programs — real strategies that students are using right now to cut down their PW course fees by up to 90%.",
    date: "August 1, 2026",
    readTime: "4 min read",
  },
  {
    slug: "lakshya-vs-arjuna-vs-yakeen-batch-comparison-2027",
    href: "/blog/lakshya-vs-arjuna-vs-yakeen-batch-comparison-2027",
    tag: "Batch Guide",
    title: "Lakshya vs Arjuna vs Yakeen – Which PW Batch Should You Choose? (2027)",
    excerpt: "Detailed comparison of PW's three main batch types — target audience, pace, pricing, and how to save on each using coupon code 9523XHAX.",
    date: "August 1, 2026",
    readTime: "6 min read",
  },
  {
    slug: "pwsat-scholarship-test-2026-complete-guide",
    href: "/blog/pwsat-scholarship-test-2026-complete-guide",
    tag: "Scholarship",
    title: "PWSAT 2026 – Complete Guide to PW Scholarship Test (Eligibility, Dates & Savings)",
    excerpt: "Everything about the PWSAT — eligibility, registration, exam pattern, scholarship slabs up to 90%, and how to stack your scholarship with a coupon code.",
    date: "July 25, 2026",
    readTime: "6 min read",
  },
  {
    slug: "pw-batch-wise-coupon-codes-list-2026",
    href: "/blog/pw-batch-wise-coupon-codes-list-2026",
    tag: "Batch Breakdown",
    title: "PW Batch Wise Coupon Codes & Discount List (2026)",
    excerpt: "Complete batch-wise Physics Wallah coupon code list for 2026 covering JEE, NEET, GATE, UPSC, SSC, and School Foundation courses with exact fee savings.",
    date: "July 22, 2026",
    readTime: "6 min read",
  },
  {
    slug: "pw-vidyapeeth-offline-center-coupon-code-2026",
    href: "/blog/pw-vidyapeeth-offline-center-coupon-code-2026",
    tag: "Offline Centers",
    title: "PW Vidyapeeth Offline Center Fees & Discount Guide (2026)",
    excerpt: "Comprehensive breakdown of PW Vidyapeeth offline center fees across Kota, Patna, Delhi, and Lucknow, featuring PWSAT scholarship details and ambassador concessions.",
    date: "July 22, 2026",
    readTime: "5 min read",
  },
  {
    slug: "pw-coupon-code-kaise-use-kare-2026",
    href: "/blog/pw-coupon-code-kaise-use-kare-2026",
    tag: "Guide",
    title: "How to Use a PW Coupon Code – Step-by-Step Guide (July 2026)",
    excerpt: "Complete walkthrough of applying Physics Wallah coupon codes on pw.live and the PW app with common mistakes to avoid and the latest checkout flow explained.",
    date: "July 19, 2026",
    readTime: "5 min read",
  },
  {
    slug: "5-ways-to-save-money-on-pw-courses",
    href: "/blog/5-ways-to-save-money-on-pw-courses",
    tag: "Tips",
    title: "5 Proven Ways to Save Money on Physics Wallah Courses in 2026",
    excerpt: "From scholarship tests to referral programs — real strategies that students are using right now to cut down their PW course fees by up to 90%.",
    date: "July 19, 2026",
    readTime: "4 min read",
  },
];

const FAQ_DATA = [
  {
    q: "How do I use a PW coupon code during checkout?",
    a: "Two verified ambassador codes are available: 9523XHAX (primary) and 5233SHIK (secondary). Copy either code, open the PW app or visit pw.live, select your batch, click Buy Now, locate the Apply Coupon field on the payment screen, paste the code, and click Apply. The discount applies instantly. If one code shows an error, try the other — they work identically.",
  },
  {
    q: "Are these PW coupon codes 100% verified and active for 2026?",
    a: "Yes. Both codes — 9523XHAX and 5233SHIK — are verified active as of August 4, 2026 by Priyanshu Shekhar, an official PW Campus Ambassador from IIT Patna. They are tested before being published here. If either code stops working, this page is updated within 24 hours.",
  },
  {
    q: "How much discount do these PW coupon codes give?",
    a: "Both codes operate on a tiered discount: ₹150 off on orders below ₹1,999 · ₹200 off on orders above ₹1,999 · ₹300 off on orders above ₹2,999 · ₹500 off on orders above ₹4,999. Premium long-term batches can save up to ₹5,000.",
  },
  {
    q: "Can these coupon codes be used during the Independence Day Sale?",
    a: "Yes. Both ambassador codes stack on top of sale discounts. During events like the Independence Day Sale (expected ~August 15, 2026), Guru Purnima Sale, or Vishwas Diwas, the ambassador code gives additional savings on top of the sale price. During the Guru Purnima Sale (ended August 3), UPSC students saved ₹1,000 total by stacking.",
  },
  {
    q: "Do these codes work for both JEE and NEET?",
    a: "Yes. Both 9523XHAX and 5233SHIK are universal codes covering JEE (Lakshya, Arjuna, Prayas), NEET (Lakshya, Arjuna, Yakeen), GATE Wallah, PW OnlyIAS UPSC, SSC Wallah, Banking Wallah, Foundation, CA Wallah, MBA Wallah, PW Skills, and Vidyapeeth offline centers.",
  },
  {
    q: "Why is my PW coupon code showing as invalid?",
    a: "Common causes: (1) Extra space before/after the code when pasting — the field is space-sensitive. (2) PW app not updated to latest version. (3) PW wallet credits applied before the code — remove wallet credits, apply code first, then re-add wallet balance. (4) Code applied on browse screen instead of checkout — must be applied on the payment summary screen after clicking Buy Now.",
  },
  {
    q: "How can I contact the ambassador directly?",
    a: "Message Priyanshu Shekhar on WhatsApp using the link on this page. He personally helps students choose between batches and resolves code-related issues. As an official PW Campus Ambassador and a student at IIT Patna, he typically responds within a few hours.",
  },
];

const EXAM_CATEGORIES = [
  {
    title: "JEE Main & Advanced",
    description: "Arjuna JEE, Lakshya JEE, Prayas JEE Droppers, and Infinity Plans.",
    discount: "Save up to Rs. 500",
    code: "9523XHAX",
    link: "/pw-jee-coupon-code",
  },
  {
    title: "NEET UG Medical",
    description: "Arjuna NEET, Lakshya NEET, Yakeen NEET 3.0 Droppers, and Real Test Series.",
    discount: "Save up to Rs. 500",
    code: "9523XHAX",
    link: "/pw-neet-coupon-code",
  },
  {
    title: "GATE & Engineering",
    description: "Parakram GATE 2027, Shreshtha GATE 2028, CS, IT, ME, EC, EE, and CE streams.",
    discount: "Save up to Rs. 1,000",
    code: "9523XHAX",
    link: "/pw-gate-coupon-code",
  },
  {
    title: "UPSC CSE & State PCS",
    description: "PW OnlyIAS Sankalp, Prahar, and Optional Foundation batches.",
    discount: "Save up to Rs. 1,000",
    code: "9523XHAX",
    link: "/pw-upsc-coupon-code",
  },
  {
    title: "SSC, Banking & Govt Exams",
    description: "SSC CGL Super Batch, Banking Mahapack, Railways, and Teaching exams.",
    discount: "Save up to Rs. 300",
    code: "9523XHAX",
    link: "/pw-ssc-coupon-code",
  },
  {
    title: "PW Vidyapeeth Offline",
    description: "Kota, Patna, Delhi, Lucknow, and Jaipur offline classroom programs.",
    discount: "Scholarship & Concessions",
    code: "9523XHAX",
    link: "/pw-vidyapeeth-coupon-code",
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
      {/* Hero Section */}
      <section className="hero-section" aria-label="Hero section">
        <div className="container">

          <div className="hero-top">
            <div className="hero-badge-strip">
              <span className="hero-badge">Official PW Campus Ambassador</span>
              <span className="hero-badge">IIT Patna</span>
              <span className="hero-badge">Updated Daily (2026)</span>
              <span className="hero-badge">100% Verified</span>
            </div>

            <h1 className="hero-h1">
              PW Coupon Code 2026 – Save Up to Rs. 5000 on Physics Wallah Courses
            </h1>
            <div className="hero-coupons-grid" aria-label="Latest PW coupon codes">
              {coupons.slice(0, 4).map((coupon) => (
                <HeroCouponCard key={coupon.id} coupon={coupon} />
              ))}
            </div>
            <p className="hero-subtext">
              Looking for the latest, verified PW Coupon Code for 2026 to save on your online coaching fees? You are in the right place. We provide authentic, daily-tested Physics Wallah promo codes issued directly through PW&apos;s official Campus Ambassador program.
            </p>
            <p className="hero-subtext" style={{ marginTop: "12px" }}>
              Whether you are preparing for competitive examinations such as JEE Main, JEE Advanced, NEET UG, UPSC CSE, GATE, SSC CGL, Banking, CUET, or CAT, applying the verified code <strong>9523XHAX</strong> unlocks instant fee reductions across pw.live and the PW mobile application.
            </p>
          </div>

          {/* Freshness Bar */}
          <section style={{ padding: "16px 0 0" }} aria-label="Content verification details">
            <div className="container">
              <FreshnessBar
                publishedDate="January 2024"
                lastUpdated="August 4, 2026"
                lastVerified="August 4, 2026"
                author={editorialMeta.author}
                authorTitle={editorialMeta.authorTitle}
                reviewer={editorialMeta.reviewer}
                nextVerification={editorialMeta.nextVerification}
                verificationFrequency={editorialMeta.verificationFrequency}
              />
            </div>
          </section>

          {/* Key Takeaways & Instant Verification Panel */}
          <div style={{
            background: "var(--pw-yellow-light)",
            border: "2px solid var(--pw-yellow)",
            borderRadius: 16,
            padding: "20px 24px",
            marginTop: 24,
            marginBottom: 24,
          }}>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginBottom: 12 }}>
              Quick Code Verification Summary (August 2026)
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 14, fontSize: 14 }}>
              <div><strong>Primary Code:</strong> <code style={{ fontWeight: 800, fontFamily: "'Courier New', monospace", fontSize: 13 }}>{PRIMARY_CODE}</code></div>
              <div><strong>Secondary Code:</strong> <code style={{ fontWeight: 800, fontFamily: "'Courier New', monospace", fontSize: 13 }}>{SECONDARY_CODE}</code></div>
              <div><strong>Discount:</strong> ₹150–₹500 per batch (tiered)</div>
              <div><strong>Status:</strong> <span style={{ color: "var(--success)", fontWeight: 700 }}>● Both Active</span> — Aug 4, 2026</div>
              <div><strong>Works on:</strong> PW App + pw.live</div>
              <div><strong>Next check:</strong> {editorialMeta.nextVerification}</div>
            </div>
          </div>

          <div className="hero-cta-row">
            <Link href="/coupons" id="hero-view-all" className="btn-primary">
              View All Active Coupons
            </Link>
            <a
              href={ambassador.social.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              id="hero-whatsapp"
              className="btn-whatsapp"
            >
              WhatsApp Ambassador for Help
            </a>
          </div>

          <div className="hero-stats-row">
            <div className="stat-pill">
              <span className="stat-pill-value">50,000+</span>
              <span className="stat-pill-label">Students Helped</span>
            </div>
            <div className="stat-pill">
              <span className="stat-pill-value">Rs. 2.5 Cr+</span>
              <span className="stat-pill-label">Total Student Savings</span>
            </div>
            <div className="stat-pill">
              <span className="stat-pill-value">Official</span>
              <span className="stat-pill-label">PW Campus Ambassador</span>
            </div>
            <div className="stat-pill">
              <span className="stat-pill-value">100%</span>
              <span className="stat-pill-label">Verified Working Codes</span>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="section section-border" aria-label="Trust indicators">
        <div className="container">
          <div className="trust-strip">
            {[
              "Official PW Campus Ambassador",
              "Student of IIT Patna",
              "Codes Tested & Updated Daily",
              "Student First Mentorship",
            ].map((text, i) => (
              <div key={i} className="trust-strip-item">
                <span className="trust-check">✓</span>
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Category Fast-Nav Grid */}
      <section className="section section-border" aria-labelledby="exam-categories-heading">
        <div className="container">
          <h2 id="exam-categories-heading" className="section-heading">
            PW Coupon Codes by Exam Category (2026)
          </h2>
          <p style={{ fontSize: 14, color: "var(--text-secondary)", marginBottom: 20, marginTop: -8 }}>
            Select your targeted examination stream to view verified coupon codes and course fee breakdowns:
          </p>
          <div className="tips-grid">
            {EXAM_CATEGORIES.map((cat, idx) => (
              <div key={idx} className="tip-card" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div>
                  <div className="tip-card-number">{cat.discount}</div>
                  <div className="tip-card-title" style={{ fontSize: 17 }}>{cat.title}</div>
                  <div className="tip-card-desc" style={{ marginBottom: 12 }}>{cat.description}</div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, paddingTop: 10, borderTop: "1px solid var(--border)" }}>
                  <span style={{ fontSize: 14, fontWeight: 800, color: "var(--text-primary)" }}>Code: {cat.code}</span>
                  <Link href={cat.link} style={{ fontSize: 13, fontWeight: 700, color: "var(--pw-yellow-hover)", textDecoration: "none" }}>
                    Explore Batches →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ambassador Profile */}
      <section className="section section-border" aria-labelledby="ambassador-heading">
        <div className="container">
          <h2 id="ambassador-heading" className="section-heading">About Priyanshu Shekhar – Your PW Campus Ambassador</h2>
          <div className="ambassador-card">
            <div className="ambassador-img-wrap">
              <Image
                src="/priyanshu.jpg"
                alt="Priyanshu Shekhar – Official PW Campus Ambassador, IIT Patna"
                width={120}
                height={120}
                priority
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
            <div className="ambassador-body">
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                <h3 style={{ fontSize: 17, fontWeight: 700 }}>{ambassador.name}</h3>
                <span className="verified-badge">✓ Official Ambassador</span>
              </div>
              <p style={{ fontSize: 13, color: "var(--text-secondary)", marginBottom: 4 }}>{ambassador.title}</p>
              <p style={{ fontSize: 13, color: "var(--success)", fontWeight: 600, marginBottom: 8 }}>Student of IIT Patna</p>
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

      {/* Independence Day Sale Section */}
      <section className="section section-border" aria-labelledby="sale-alert-heading">
        <div className="container">
          <div className="sale-alert-section">
            <div className="sale-alert-badge">INDEPENDENCE DAY SALE — COMING AUGUST 15</div>
            <h2 id="sale-alert-heading" className="sale-alert-title">
              PW Independence Day Sale August 2026 — Discounts Across All Exam Categories
            </h2>
            <p style={{ fontSize: 14, color: "var(--text-secondary)", marginBottom: 18, lineHeight: 1.6 }}>
              Physics Wallah runs one of its biggest sales of the year around Independence Day on August 15. Based on past patterns, discounts are expected across JEE, NEET, UPSC, GATE, SSC, and Banking categories. The PW Store Guru Purnima Sale also ran extended until August 3 with code GURU15 for 15% off on books. Apply code <strong>9523XHAX</strong> at checkout on top of any active sale price for additional ambassador savings.
            </p>

            {/* JEE / NEET Category */}
            <div className="sale-category">
              <div className="sale-category-header">
                <span className="sale-category-icon">JEE</span>
                <div>
                  <span className="sale-category-title">JEE and NEET 2027 Batches</span>
                  <span className="sale-category-discount">Discount Expected</span>
                </div>
              </div>
              <ul className="batch-tags-grid" role="list">
                <li className="batch-tag">Arjuna JEE 2027</li>
                <li className="batch-tag">Lakshya JEE 2027</li>
                <li className="batch-tag">Prayas JEE 2027 (Droppers)</li>
                <li className="batch-tag">Arjuna NEET 3.0 2027</li>
                <li className="batch-tag">Lakshya NEET 2027</li>
                <li className="batch-tag">Yakeen NEET 3.0 2027 (Droppers)</li>
              </ul>
            </div>

            {/* UPSC / GATE Category */}
            <div className="sale-category">
              <div className="sale-category-header">
                <span className="sale-category-icon">UPSC</span>
                <div>
                  <span className="sale-category-title">UPSC, GATE, SSC and Banking</span>
                  <span className="sale-category-discount">Discount Expected</span>
                </div>
              </div>
              <ul className="batch-tags-grid" role="list">
                <li className="batch-tag">OnlyIAS Sankalp 3.0 2028</li>
                <li className="batch-tag">Prahar 4.0 2027</li>
                <li className="batch-tag">Parakram 2.0 GATE 2027</li>
                <li className="batch-tag">Shreshth 2.0 GATE 2028</li>
                <li className="batch-tag">SSC CGL Super Batch</li>
                <li className="batch-tag">Banking Mahapack</li>
              </ul>
            </div>

            <div className="sale-alert-tip" style={{ marginTop: 16 }}>
              Pro Tip: The ambassador coupon code <strong>9523XHAX</strong> stacks on top of Independence Day Sale prices. When a batch is already discounted during the sale, you still get an additional ambassador discount on top by entering the code at checkout.
            </div>
            <div style={{ textAlign: "center", marginTop: 16 }}>
              <Link href="/blog/pw-independence-day-sale-august-2026" style={{ fontSize: 14, fontWeight: 700, color: "var(--pw-yellow-hover)", textDecoration: "none" }}>
                Read Full Independence Day Sale Guide →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* New Batch Launches — IIT JAM & MBA */}
      <section className="section section-border" aria-labelledby="new-launch-heading">
        <div className="container">
          <div className="new-launch-section">
            <div className="new-launch-badge">NEW BATCH LAUNCHES</div>
            <h2 id="new-launch-heading" className="new-launch-title">
              New PW Batches Starting Soon — IIT JAM &amp; MBA (Special Launch Discounts)
            </h2>
            <p style={{ fontSize: 14, color: "var(--text-secondary)", marginBottom: 18, lineHeight: 1.6 }}>
              Two brand-new batches are launching on PW this season with introductory launch discounts. If you are preparing for IIT JAM 2027 or CAT 2026, this is the ideal time to enroll at the lowest price.
            </p>

            <div className="new-launch-grid">
              {/* IIT JAM Card */}
              <div className="new-launch-card">
                <div className="new-launch-card-badge">NEW LAUNCH</div>

                <div className="new-launch-card-name">IIT JAM Saakaar 4.0</div>
                <div className="new-launch-card-discount">₹250 OFF — Launch Discount</div>
                <div className="new-launch-card-details">
                  <strong>Target:</strong> IIT JAM 2027 Entrance Exam<br />
                  <strong>Launched:</strong> July 24, 2026<br />
                  <strong>Orientation:</strong> August 7, 2026<br />
                  <strong>Live Classes Start:</strong> August 10, 2026<br />
                  <strong>Validity:</strong> March 31, 2027<br />
                  <strong>Includes:</strong> Live + recorded classes, test series, DPPs, doubt engine, study materials, and PW Prerna mentorship support.
                </div>
                <div className="new-launch-card-code">Code: 9523XHAX — apply at checkout for extra savings</div>
              </div>

              {/* MBA Card */}
              <div className="new-launch-card">
                <div className="new-launch-card-badge">STARTING SOON</div>

                <div className="new-launch-card-name">MBA Fastrack 2026 (CAT + OMETs)</div>
                <div className="new-launch-card-discount">₹250 OFF — Launch Discount</div>
                <div className="new-launch-card-details">
                  <strong>Target:</strong> CAT 2026 &amp; Other Management Entrance Tests<br />
                  <strong>Classes Start:</strong> August 2026<br />
                  <strong>Format:</strong> Intensive fast-track program<br />
                  <strong>Includes:</strong> Live interactive classes, recorded lectures, mock test series, sectional practice, OMET-specific modules, doubt resolution, and mentorship.<br />
                  <strong>Best For:</strong> Students who want structured CAT + OMET preparation in an accelerated format.
                </div>
                <div className="new-launch-card-code">Code: 9523XHAX — apply at checkout for extra savings</div>
              </div>
            </div>

            <div className="new-launch-tip">
              Both these batches are brand new and will have launch pricing. Apply ambassador code <strong>9523XHAX</strong> at checkout on pw.live or the PW app to get an additional ₹250 off on top of the launch price. This is the cheapest these batches will ever be.
            </div>
            <div style={{ textAlign: "center", marginTop: 16 }}>
              <Link href="/blog/pw-independence-day-sale-august-2026" style={{ fontSize: 14, fontWeight: 700, color: "#2e7d32", textDecoration: "none" }}>
                Read Full Sale and Launch Details →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5 Ways Students Save */}
      <section className="section section-border" aria-labelledby="tips-heading">
        <div className="container">
          <h2 id="tips-heading" className="section-heading">5 Ways Students Are Saving on PW Courses Right Now</h2>
          <p style={{ fontSize: 14, color: "var(--text-secondary)", marginBottom: 20, marginTop: -8 }}>
            Strategies that over 50,000 students have used to reduce their Physics Wallah fees in 2026
          </p>
          <div className="tips-grid">
            <div className="tip-card">
              <div className="tip-card-number">Tip 1</div>
              <div className="tip-card-title">Apply a Campus Ambassador Code at Checkout</div>
              <div className="tip-card-desc">
                Ambassador codes like <strong>9523XHAX</strong> are issued directly by Physics Wallah through its official campus ambassador program. They tend to stay active much longer than random promo codes you find on the internet, and they work across every batch on pw.live and the PW app. Just paste the code at checkout to get your discount applied instantly.
              </div>
            </div>
            <div className="tip-card">
              <div className="tip-card-number">Tip 2</div>
              <div className="tip-card-title">Time Your Enrollment Around Seasonal Sales</div>
              <div className="tip-card-desc">
                PW runs major discount events several times a year — the Guru Purnima Sale in late July, Vishwas Diwas around Republic Day, the Anniversary Sale in May, and special pricing during batch launches. Right now, the Independence Day Sale window is approaching on August 15 — one of PW's biggest sales of the year. The PW Store Guru Purnima Sale also ran extended until August 3 with 15% off on books. Enrolling during a sale and applying code 9523XHAX at checkout stacks both discounts for the lowest possible price.
              </div>
            </div>
            <div className="tip-card">
              <div className="tip-card-number">Tip 3</div>
              <div className="tip-card-title">Take the PWSAT or CTSE Scholarship Test</div>
              <div className="tip-card-desc">
                This is probably the single most effective way to reduce your fees. Physics Wallah conducts scholarship exams — PWSAT and CTSE — at regular intervals throughout the year. Based on your score, you can receive anywhere from 50% to 100% off on your course fees. Registration is free and happens through the PW app.
              </div>
            </div>
            <div className="tip-card">
              <div className="tip-card-number">Tip 4</div>
              <div className="tip-card-title">Use the Refer and Earn Feature in the PW App</div>
              <div className="tip-card-desc">
                The PW app has a referral system that gives you cashback when a friend purchases a course through your referral link. This cashback can be used on your own future purchases. If you coordinate with your study group, everyone ends up saving a little on their enrollment.
              </div>
            </div>
            <div className="tip-card">
              <div className="tip-card-number">Tip 5</div>
              <div className="tip-card-title">Compare Prices on Both the App and Website</div>
              <div className="tip-card-desc">
                The PW mobile app and the pw.live website sometimes run different promotions. Before you pay, check both. App-exclusive discounts, prepaid payment offers, and banner deals can vary between platforms. Following PW&apos;s official Telegram channel for your exam category will also keep you in the loop on limited-time drops.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Student Success Stories */}
      <section className="section section-border" aria-labelledby="success-heading">
        <div className="container">
          <h2 id="success-heading" className="section-heading">PW Student Results – NEET and JEE 2026</h2>
          <p style={{ fontSize: 14, color: "var(--text-secondary)", marginBottom: 20, marginTop: -8 }}>
            Results from students who prepared with Physics Wallah batches this year
          </p>
          <div className="success-stories-grid">
            <div className="success-card">
              <div className="success-card-name">Ananya Krishnan</div>
              <div className="success-card-batch">Lakshya NEET 2026 Batch</div>
              <div className="success-card-quote">
                &ldquo;The live classes and test series from PW pushed my preparation to a completely different level. Solving the Daily Practice Papers consistently helped me build the kind of confidence you need for NEET. Choosing Lakshya turned out to be the best call I made.&rdquo;
              </div>
            </div>
            <div className="success-card">
              <div className="success-card-name">Rohit Meena</div>
              <div className="success-card-batch">Yakeen NEET 2026 Batch</div>
              <div className="success-card-quote">
                &ldquo;Honestly, I was not sure online coaching would work for me. But the teachers on PW cleared concepts better than anything I had tried before. Being able to go back and revise recorded lectures made a huge difference during revision weeks.&rdquo;
              </div>
            </div>
            <div className="success-card">
              <div className="success-card-name">Sanya Verma</div>
              <div className="success-card-batch">Lakshya NEET 2026 Batch</div>
              <div className="success-card-quote">
                &ldquo;I could not afford the coaching fees that some of the bigger institutes charge. PW gave me the same quality content at a fraction of the price, and the coupon code from Priyanshu brought my fees down even more. Now I am on my way to getting into an MBBS seat.&rdquo;
              </div>
            </div>
            <div className="success-card">
              <div className="success-card-name">Arjun Patel</div>
              <div className="success-card-batch">Lakshya JEE 2026 Batch</div>
              <div className="success-card-quote">
                &ldquo;What really helped me was the structured approach — daily practice papers, weekly tests, and dedicated doubt sessions. I always knew exactly where I stood in each subject. Physics and Maths both became much stronger by the time I sat for the exam.&rdquo;
              </div>
            </div>
            <div className="success-card">
              <div className="success-card-name">Priya Choudhary</div>
              <div className="success-card-batch">Arjuna JEE 2026 Batch</div>
              <div className="success-card-quote">
                &ldquo;I joined Arjuna JEE in Class 11, and the teachers took me from the basics all the way to advanced-level problems. Even Chemistry, which used to be my weakest subject, clicked after following the PW lectures consistently. Saved around 500 rupees on my enrollment with the coupon code too.&rdquo;
              </div>
            </div>
            <div className="success-card">
              <div className="success-card-name">Vikash Kumar</div>
              <div className="success-card-batch">GATE Wallah 2026 Batch</div>
              <div className="success-card-quote">
                &ldquo;GATE Wallah had content that genuinely felt like it was designed by people who understand the exam. The mock tests and previous year breakdowns were exactly what I needed. And the pricing made it realistic for someone already in college on a tight budget.&rdquo;
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Top Courses */}
      <section className="section section-border" aria-labelledby="top-courses-heading">
        <div className="container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <h2 id="top-courses-heading" className="section-heading" style={{ marginBottom: 0 }}>
              Featured PW Batches & Instant Discounts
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

      {/* Blog Preview */}
      <section className="section section-border" aria-labelledby="blog-preview-heading">
        <div className="container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <h2 id="blog-preview-heading" className="section-heading" style={{ marginBottom: 0 }}>
              Latest Guides & PW Savings Articles
            </h2>
            <Link
              href="/blog"
              style={{ fontSize: 14, fontWeight: 600, color: "var(--text-secondary)", textDecoration: "none" }}
            >
              View All Articles →
            </Link>
          </div>
          <div className="home-blog-preview-grid">
            {BLOG_POSTS.slice(0, 4).map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>

      {/* Student Reviews */}
      <section className="section section-border" aria-labelledby="reviews-heading">
        <div className="container">
          <h2 id="reviews-heading" className="section-heading">Verified Student Testimonials</h2>
          <p style={{ fontSize: 14, color: "var(--text-secondary)", marginBottom: 20, marginTop: -8 }}>
            Feedback from students who activated Priyanshu&apos;s PW coupon code 9523XHAX
          </p>
          <div className="review-grid">
            {reviews.slice(0, 4).map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        </div>
      </section>

      {/* Comprehensive Savings Guide & FAQ Content Section */}
      <section className="section section-border" aria-labelledby="blog-heading">
        <div className="container">
          <h2 id="blog-heading" className="section-heading">How to Maximize Your Savings on Physics Wallah in 2026</h2>
          <div className="blog-content" style={{ fontSize: 15, color: "var(--text-secondary)", lineHeight: 1.8 }}>
            <p style={{ marginBottom: 16 }}>
              Preparing for competitive examinations in India demands consistent effort and quality guidance. Physics Wallah (PW) has established itself as India&apos;s leading education platform by making quality online coaching affordable. However, by using an official PW coupon code during checkout, you can unlock additional fee reductions across almost every online batch and test series.
            </p>
            <p style={{ marginBottom: 16 }}>
              All promo codes listed on CouponDaily are manually verified and updated daily. Instead of paying full standard course fees, applying the campus ambassador code <strong>9523XHAX</strong> during checkout ensures you secure the lowest possible enrollment price on pw.live and the Physics Wallah mobile app.
            </p>

            <h3 style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginTop: 24, marginBottom: 12 }}>
              Step-by-Step Instructions: How to Apply a PW Coupon Code in 2026
            </h3>
            <p style={{ marginBottom: 12 }}>
              Applying a Physics Wallah discount code is straightforward and takes less than a minute. Follow these exact steps:
            </p>
            <ol style={{ paddingLeft: 20, marginBottom: 16, display: "flex", flexDirection: "column", gap: "8px" }}>
              <li>Open the official <strong>Physics Wallah app</strong> on your Android or iOS device, or visit <strong>pw.live</strong> in any desktop or mobile Web browser.</li>
              <li>Log in with your mobile number to ensure course access connects directly to your user account.</li>
              <li>Browse the batch catalog and select your desired program (such as Arjuna JEE 2027, Lakshya NEET 2027, Yakeen 3.0, or GATE Wallah).</li>
              <li>Click on the <strong>Buy Now</strong> or <strong>Enroll Now</strong> button to proceed to the payment summary screen.</li>
              <li>Locate the field labeled <strong>Apply Coupon</strong> or <strong>Have a Coupon Code?</strong> on the checkout page.</li>
              <li>Copy the verified ambassador code <strong>9523XHAX</strong> from this site.</li>
              <li>Paste <strong>9523XHAX</strong> into the text field and click <strong>Apply</strong>.</li>
              <li>Verify that the discount is deducted from your total fee before completing the payment via UPI, card, or net banking.</li>
            </ol>

            <h3 style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginTop: 24, marginBottom: 12 }}>
              Valid Offers for NEET, JEE Main, JEE Advanced, and UPSC Aspirants
            </h3>
            <p style={{ marginBottom: 16 }}>
              Our verified code repository covers every major academic stream for the 2026-2027 session. Engineering aspirants preparing for JEE Main and Advanced through Arjuna JEE (Class 11), Lakshya JEE (Class 12), or Prayas JEE (Droppers) can slash their batch fees by entering <strong>9523XHAX</strong>. Medical aspirants targeting NEET UG through Arjuna NEET, Lakshya NEET, or Yakeen NEET 3.0 receive identical fee concessions. Furthermore, aspirants pursuing UPSC CSE through PW OnlyIAS Sankalp or Prahar batches can save up to Rs. 1,000 per enrollment.
            </p>

            <h3 style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginTop: 24, marginBottom: 12 }}>
              Discounts on GATE, CSIR NET, UGC NET, and IIT JAM
            </h3>
            <p style={{ marginBottom: 16 }}>
              For engineering graduates and science scholars, PW offers technical preparation under GATE Wallah and CSIR NET divisions. Applying <strong>9523XHAX</strong> when purchasing GATE Parakram or Shreshtha programs unlocks savings between Rs. 500 and Rs. 1,000. Similar discounts apply to UGC NET, IIT JAM, and CUET PG courses.
            </p>

            <h3 style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginTop: 24, marginBottom: 12 }}>
              Offers for MBA, Law, CA, CS, and Professional Courses
            </h3>
            <p style={{ marginBottom: 16 }}>
              Commerce and management students can utilize <strong>9523XHAX</strong> to access price reductions on MBA Fastrack (CAT + OMETs), CLAT law entrance programs, and CA/CS foundation and intermediate batches.
            </p>

            <h3 style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginTop: 24, marginBottom: 12 }}>
              Savings on School Foundation, Government Exams, and PW Store
            </h3>
            <p style={{ marginBottom: 16 }}>
              Students in Class 9 and 10 pursuing school foundation and Olympiad programs can reduce batch costs using ambassador codes. Additionally, government job aspirants preparing for SSC CGL, Banking Mahapack, Railways, and Teaching exams get instant price drops. When ordering printed study modules, DPP books, or revision handbooks at the official PW Store, ambassador codes also grant book bundle savings.
            </p>

            <h3 style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginTop: 24, marginBottom: 12 }}>
              PW Coupon Code Discount Structure (2026 Session)
            </h3>
            <p style={{ marginBottom: 12 }}>
              The ambassador code <strong>9523XHAX</strong> operates under a tiered discount framework. The table below details the savings breakdown by order tier:
            </p>
            <div style={{ overflowX: "auto", marginBottom: 16 }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }} aria-label="PW coupon code discount tiers table">
                <thead>
                  <tr style={{ background: "var(--pw-yellow-light)", borderBottom: "2px solid var(--pw-yellow)" }}>
                    <th style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: "var(--text-primary)" }}>Order Value Tier</th>
                    <th style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: "var(--text-primary)" }}>Instant Discount</th>
                    <th style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: "var(--text-primary)" }}>Applicable Batches</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { order: "Any order below Rs. 1,999", discount: "Rs. 150 OFF", batches: "Short-term & Foundation courses" },
                    { order: "Rs. 1,999 to Rs. 2,999", discount: "Rs. 200 OFF", batches: "SSC CGL, Banking, Foundation Class 9-10" },
                    { order: "Rs. 2,999 to Rs. 4,999", discount: "Rs. 300 OFF", batches: "Yakeen NEET 3.0, Arjuna JEE, Lakshya NEET" },
                    { order: "Rs. 4,999 and above", discount: "Rs. 500 OFF", batches: "GATE Parakram, PW OnlyIAS UPSC, Infinity Plans" },
                    { order: "Long-term & Premium Programs", discount: "Up to Rs. 5,000 OFF", batches: "Select 2-Year Programs & Vidyapeeth Admissions" },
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

            <h3 style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginTop: 24, marginBottom: 12 }}>
              Troubleshooting: What to Do If Your PW Coupon Code Is Not Working
            </h3>
            <p style={{ marginBottom: 12 }}>
              If you encounter an "Invalid Coupon Code" error or notice that no discount is subtracted during checkout on the PW App or website, follow these troubleshooting steps:
            </p>
            <ul style={{ paddingLeft: 20, marginBottom: 16, display: "flex", flexDirection: "column", gap: "8px" }}>
              <li><strong>Check Character Formatting:</strong> Ensure there are no leading or trailing spaces. Copying <strong>9523XHAX</strong> directly from this site eliminates typos.</li>
              <li><strong>Verify Batch Compatibility:</strong> Certain promotional micro-batches priced below Rs. 100 do not support additional promo codes.</li>
              <li><strong>Resolve Wallet Credit Overlays:</strong> If you are applying PW wallet cashback credits simultaneously, uncheck the wallet balance box, apply <strong>9523XHAX</strong> first, and then re-select wallet balance usage.</li>
              <li><strong>Update PW App Version:</strong> Outdated app versions occasionally fail to connect to PW&apos;s discount verification server. Update your application via Google Play Store or App Store.</li>
              <li><strong>Direct Ambassador Support:</strong> If an error persists, reach out directly via WhatsApp using the link on this page for manual assistance.</li>
            </ul>

            <h3 style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginTop: 24, marginBottom: 12 }}>
              Why Trust CouponDaily?
            </h3>
            <p>
              As an official PW Campus Ambassador and an active student at IIT Patna, Priyanshu Shekhar ensures that all coupon codes published here are 100% authentic, verified daily, and sourced directly from Physics Wallah. Over 50,000 students have used these codes to reduce their learning costs. Select your course, apply the code, and focus on your exam preparation.
            </p>
          </div>
        </div>
      </section>

      {/* PW Coupon Code for Every Exam — Long-tail keyword content */}
      <section className="section section-border" aria-labelledby="every-exam-heading">
        <div className="container">
          <h2 id="every-exam-heading" className="section-heading">PW Coupon Code for Every Exam and Batch in 2026–2027</h2>
          <div className="blog-content" style={{ fontSize: 15, color: "var(--text-secondary)", lineHeight: 1.8 }}>

            <h3 style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginTop: 8, marginBottom: 12 }}>
              PW Coupon Code for NEET 2027 — Arjuna NEET &amp; Yakeen NEET
            </h3>
            <p style={{ marginBottom: 16 }}>
              Students targeting NEET UG 2027 can apply the PW coupon code <strong>9523XHAX</strong> on all NEET preparation batches, including Arjuna NEET 3.0 2027 (for Class 11 students starting their journey), Lakshya NEET 2027 (for Class 12 students), and Yakeen NEET 3.0 2027 (for droppers and repeaters). Yakeen NEET 3.0 2027 — which launched in late July 2026 and is now actively running — is the dropper batch for students repeating NEET. The coupon code 9523XHAX works on all NEET batches across all plan tiers. Students enrolled in Real Test Series, chapter-wise test packages, or NEET crash courses can also apply the code.
            </p>

            <h3 style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginTop: 24, marginBottom: 12 }}>
              PW Coupon Code for JEE 2027 — Lakshya JEE &amp; Arjuna JEE
            </h3>
            <p style={{ marginBottom: 16 }}>
              For JEE Main and Advanced 2027 preparation, apply PW coupon code <strong>9523XHAX</strong> on Arjuna JEE 2027 (Class 11), Lakshya JEE 2027 (Class 12), and Prayas JEE 2027 (Dropper batch). All three batch types accept the universal ambassador code. Whether you pick the Base plan, Infinity plan, or Infinity Pro plan, the code reduces the enrollment fee at checkout. JEE aspirants who enroll during seasonal sales like the Guru Purnima Sale get double savings — the sale discount plus the ambassador code discount on top.
            </p>

            <h3 style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginTop: 24, marginBottom: 12 }}>
              PW Coupon Code for Droppers — Yakeen NEET &amp; Prayas JEE
            </h3>
            <p style={{ marginBottom: 16 }}>
              If you are taking a drop year to reattempt NEET or JEE, the PW coupon code <strong>9523XHAX</strong> works on all dropper batches. For NEET droppers, the Yakeen NEET 3.0 batch covers the entire Class 11 and 12 syllabus in an intensive, exam-focused format. For JEE droppers, the Prayas JEE batch serves the same purpose. Both batches are priced above Rs. 4,999, which means you automatically get Rs. 500 off with the ambassador code. Combined with any active sale, this brings the effective price down significantly.
            </p>

            <h3 style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginTop: 24, marginBottom: 12 }}>
              PW Coupon Code for Class 9, 10 &amp; Foundation Students
            </h3>
            <p style={{ marginBottom: 16 }}>
              Physics Wallah&apos;s Foundation batches for Class 6 through Class 10 also accept the coupon code <strong>9523XHAX</strong>. These batches cover CBSE, ICSE, and State Board syllabi while building early competitive exam readiness. For parents enrolling their children in Foundation courses, the code provides Rs. 150 to Rs. 300 off depending on the batch price. Since Foundation batches are already affordably priced, this percentage saving is often better than what JEE or NEET students get.
            </p>

            <h3 style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginTop: 24, marginBottom: 12 }}>
              PW Coupon Code on the PW App vs pw.live Website
            </h3>
            <p style={{ marginBottom: 16 }}>
              Since most students access PW from their mobile phones, it is worth clarifying: the coupon code <strong>9523XHAX</strong> works on both the Physics Wallah mobile app (Android and iOS) and the pw.live website. The checkout flow is nearly identical on both platforms — select your batch, click Buy Now, find the coupon code field, paste <strong>9523XHAX</strong>, and click Apply. If the code does not work on one platform, try the other. In rare cases, temporary server-side issues may affect one platform but not the other. The app sometimes has exclusive banners and offers that the website does not show, so always check the app first when browsing on mobile.
            </p>

            <h3 style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginTop: 24, marginBottom: 12 }}>
              PW Coupon Code for PW Skills — Coding, Data Science &amp; Finance
            </h3>
            <p style={{ marginBottom: 16 }}>
              PW Skills (pwskills.com) is Physics Wallah&apos;s professional development platform offering courses in Full Stack Web Development, Data Science, Machine Learning, Data Analytics, Finance, and DevOps. The same ambassador code <strong>9523XHAX</strong> works on PW Skills courses. Since these courses are typically priced between Rs. 5,000 and Rs. 30,000, the savings from the code are among the most substantial — ranging from Rs. 500 to Rs. 1,000 per enrollment.
            </p>
          </div>
        </div>
      </section>

      {/* Latest PW Batches 2027 Section */}
      <section className="section section-border" aria-labelledby="batches-2027-heading">
        <div className="container">
          <h2 id="batches-2027-heading" className="section-heading">Latest PW Batches for 2027 Session — All Accept Code 9523XHAX</h2>
          <p style={{ fontSize: 14, color: "var(--text-secondary)", marginBottom: 20, marginTop: -8 }}>
            With the 2026 exam season concluded, Physics Wallah has shifted focus to 2027 preparation batches. Here are the key batches currently enrolling:
          </p>
          <div className="tips-grid">
            {[
              { name: "Arjuna NEET 3.0 2027", target: "Class 11 → NEET 2027", status: "Enrolling Now", started: "August 2026" },
              { name: "Yakeen NEET 3.0 2027", target: "Dropper → NEET 2027", status: "Enrolling Now", started: "August 2026" },
              { name: "Lakshya JEE 2027", target: "Class 12 → JEE 2027", status: "Enrolling Now", started: "August 2026" },
              { name: "Arjuna JEE 2027", target: "Class 11 → JEE 2027", status: "Enrolling Now", started: "August 2026" },
              { name: "Prayas JEE 2027", target: "Dropper → JEE 2027", status: "Enrolling Now", started: "August 2026" },
              { name: "GATE Wallah 2027", target: "Engineering Graduates", status: "Enrolling Now", started: "August 2026" },
            ].map((batch, i) => (
              <div key={i} className="tip-card">
                <div className="tip-card-number" style={{ color: "var(--success)" }}>✓ {batch.status}</div>
                <div className="tip-card-title" style={{ fontSize: 16 }}>{batch.name}</div>
                <div className="tip-card-desc">
                  <strong>Target:</strong> {batch.target}<br />
                  <strong>Classes started:</strong> {batch.started}<br />
                  <strong>Coupon code:</strong> 9523XHAX works — apply at checkout
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 20 }}>
            <a
              href="https://pw.live"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              id="batches-2027-pw-btn"
            >
              Browse All 2027 Batches on pw.live
            </a>
          </div>
        </div>
      </section>

      {/* Batch and Category Directory — SEO Content */}
      <section className="section section-border" aria-labelledby="batch-directory-heading">
        <div className="container">
          <h2 id="batch-directory-heading" className="section-heading">PW Coupon Code – Complete Batch and Category Directory (2026–2027)</h2>
          <div className="blog-content" style={{ fontSize: 15, color: "var(--text-secondary)", lineHeight: 1.8 }}>
            <p style={{ marginBottom: 16 }}>
              Physics Wallah has grown from a single YouTube channel into India&apos;s largest multi-category education platform. Today, PW offers structured coaching programs across more than 15 exam categories, covering engineering entrances, medical entrances, civil services, government jobs, professional certifications, and school-level foundations. The campus ambassador coupon code <strong>9523XHAX</strong> works universally across every single category and batch listed below. There are no restrictions — whether you are preparing for JEE, NEET, GATE, UPSC, SSC, Banking, CA, MBA, CLAT, UGC NET, CSIR NET, IIT JAM, Railway, Defence, or Foundation courses, the code applies at checkout on both pw.live and the PW mobile app.
            </p>
            <p style={{ marginBottom: 24 }}>
              The following directory provides a complete overview of every exam category on PW, the popular batches currently enrolling under each category, and the applicable coupon code discount. This information is updated regularly to reflect new batch launches, pricing changes, and seasonal offers.
            </p>

            <div style={{ overflowX: "auto", marginBottom: 24 }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }} aria-label="PW batch and category directory table">
                <thead>
                  <tr style={{ background: "var(--pw-yellow-light)", borderBottom: "2px solid var(--pw-yellow)" }}>
                    <th style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: "var(--text-primary)" }}>Exam Category</th>
                    <th style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: "var(--text-primary)" }}>Popular Batches (2026–2027)</th>
                    <th style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: "var(--text-primary)" }}>Coupon Code</th>
                    <th style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: "var(--text-primary)" }}>Discount Range</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { category: "JEE Main and JEE Advanced", batches: "Arjuna JEE 2027, Lakshya JEE 2027, Prayas JEE 2027 (Droppers), Infinity Pro Plans", code: "9523XHAX", discount: "Rs. 150 to Rs. 500" },
                    { category: "NEET UG (Medical)", batches: "Arjuna NEET 3.0 2027, Lakshya NEET 2027, Yakeen NEET 3.0 2027 (Droppers), Real Test Series", code: "9523XHAX", discount: "Rs. 150 to Rs. 500" },
                    { category: "GATE and ESE", batches: "Parakram 2.0 GATE 2027, Shreshth 2.0 GATE 2028, Nirmaan GATE 2029, Vijay GATE 2027, Branch-wise for CS, ME, EC, EE, CE, IN", code: "9523XHAX", discount: "Rs. 300 to Rs. 1,000" },
                    { category: "UPSC CSE and State PCS", batches: "OnlyIAS Sankalp 3.0, Prahar 4.0, Pinnacle 3.0, UPSC Prarambh 2029, Optional Foundation, State PCS", code: "9523XHAX", discount: "Rs. 300 to Rs. 1,000" },
                    { category: "SSC (Staff Selection Commission)", batches: "SSC CGL Super Batch, SSC CHSL, SSC MTS, SSC GD Constable, SSC CPO, Combined programs", code: "9523XHAX", discount: "Rs. 150 to Rs. 300" },
                    { category: "Banking and Insurance", batches: "SBI PO/Clerk, IBPS PO/Clerk, RBI Grade B, NABARD, Banking Mahapack, JAIIB, CAIIB", code: "9523XHAX", discount: "Rs. 150 to Rs. 300" },
                    { category: "Railway Exams", batches: "RRB NTPC, RRB Group D, RRB ALP, RRB JE, Railway Combined Batch", code: "9523XHAX", discount: "Rs. 150 to Rs. 300" },
                    { category: "Defence Exams", batches: "NDA, CDS, AFCAT, Territorial Army, Indian Navy, CAPF", code: "9523XHAX", discount: "Rs. 150 to Rs. 300" },
                    { category: "Teaching Exams", batches: "CTET, Super TET, KVS, DSSSB, State TET batches", code: "9523XHAX", discount: "Rs. 150 to Rs. 300" },
                    { category: "CA (Chartered Accountancy)", batches: "CA Foundation, CA Intermediate, CA Final, Subject-wise batches", code: "9523XHAX", discount: "Rs. 200 to Rs. 500" },
                    { category: "MBA and CAT", batches: "MBA Fastrack 2026 (CAT + OMETs), CAT Comprehensive, GMAT, IPMAT", code: "9523XHAX", discount: "Rs. 200 to Rs. 500" },
                    { category: "Law (CLAT and AILET)", batches: "CLAT Zenith, CLAT Foundation, AILET batch, Law entrance programs", code: "9523XHAX", discount: "Rs. 150 to Rs. 500" },
                    { category: "UGC NET and CSIR NET", batches: "Mission JRF Pro, Shodh batch, Paper 1 and Paper 2 subject-wise programs", code: "9523XHAX", discount: "Rs. 200 to Rs. 500" },
                    { category: "IIT JAM", batches: "IIT JAM Saakaar 4.0 (August 2026), Subject-wise for Physics, Chemistry, Maths, Biotechnology", code: "9523XHAX", discount: "Rs. 200 to Rs. 500" },
                    { category: "CUET UG and CUET PG", batches: "CUET UG domain-specific batches, CUET PG programs, General Test preparation", code: "9523XHAX", discount: "Rs. 150 to Rs. 300" },
                    { category: "Foundation (Class 6 to 10)", batches: "Class 6 to 10 Foundation for CBSE, ICSE, State Boards, Olympiad, Early JEE/NEET prep", code: "9523XHAX", discount: "Rs. 150 to Rs. 300" },
                    { category: "PW Vidyapeeth (Offline)", batches: "Kota, Patna, Delhi, Lucknow, Jaipur offline classroom programs for JEE and NEET", code: "9523XHAX", discount: "Scholarship + Concessions" },
                    { category: "PW Skills (Professional)", batches: "Full Stack Web Dev, Data Science, ML, Data Analytics, Java DSA, DevOps, Finance", code: "9523XHAX", discount: "Rs. 500 to Rs. 1,000" },
                    { category: "State-Specific Exams", batches: "Bihar Wallah, UP Wallah, West Bengal Wallah, Punjab Wallah, State PCS batches", code: "9523XHAX", discount: "Rs. 150 to Rs. 300" },
                  ].map((row, i) => (
                    <tr key={i} style={{ borderBottom: "1px solid var(--border)", background: i % 2 === 0 ? "var(--bg-white)" : "var(--bg-light)" }}>
                      <td style={{ padding: "10px 14px", color: "var(--text-primary)", fontWeight: 600 }}>{row.category}</td>
                      <td style={{ padding: "10px 14px", color: "var(--text-secondary)", fontSize: 13 }}>{row.batches}</td>
                      <td style={{ padding: "10px 14px", color: "var(--text-primary)", fontWeight: 700 }}>{row.code}</td>
                      <td style={{ padding: "10px 14px", color: "var(--success)", fontWeight: 700, whiteSpace: "nowrap" }}>{row.discount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginTop: 24, marginBottom: 12 }}>
              PW JEE Coupon Code – Arjuna, Lakshya, and Prayas Batches
            </h3>
            <p style={{ marginBottom: 16 }}>
              Physics Wallah offers three primary batch types for JEE Main and JEE Advanced preparation. Arjuna JEE is designed for Class 11 students beginning their two-year JEE journey. Lakshya JEE is the flagship batch for Class 12 students preparing for JEE 2027 with an intensive, exam-focused approach. Prayas JEE is specifically built for dropper students reattempting JEE after completing Class 12. All three batch types, along with their Base, Infinity, and Infinity Pro plan variants, accept the campus ambassador coupon code 9523XHAX at checkout. The discount ranges from Rs. 150 on lower-priced plans to Rs. 500 on premium Infinity plans.
            </p>

            <h3 style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginTop: 24, marginBottom: 12 }}>
              PW NEET Coupon Code – Arjuna, Lakshya, and Yakeen Batches
            </h3>
            <p style={{ marginBottom: 16 }}>
              For NEET UG preparation, PW follows a similar batch structure. Arjuna NEET 3.0 2027 caters to Class 11 students starting early NEET preparation. Lakshya NEET 2027 serves Class 12 students with focused content. Yakeen NEET 3.0 2027 — which launched in late July 2026 and is now actively running — is the dropper batch for students repeating NEET. The coupon code 9523XHAX works on all NEET batches across all plan tiers. Students enrolled in Real Test Series, chapter-wise test packages, or NEET crash courses can also apply the code.
            </p>

            <h3 style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginTop: 24, marginBottom: 12 }}>
              PW UPSC Coupon Code – OnlyIAS Sankalp, Prahar, and Pinnacle
            </h3>
            <p style={{ marginBottom: 16 }}>
              PW OnlyIAS is the UPSC preparation division of Physics Wallah. It offers structured programs for UPSC CSE including Sankalp 3.0 for comprehensive prelims and mains preparation, Prahar 4.0 for focused mains answer writing and interview preparation, Pinnacle 3.0 for optional subject coaching, and UPSC Prarambh for beginners starting their IAS journey. The Guru Purnima Sale offered Rs. 500 off on UPSC batches last month — with the Independence Day Sale approaching on August 15, another discount window is expected soon. Apply the ambassador code 9523XHAX at checkout for immediate savings regardless of any active sale.
            </p>

            <h3 style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginTop: 24, marginBottom: 12 }}>
              PW SSC Coupon Code – CGL, CHSL, MTS, and Government Exams
            </h3>
            <p style={{ marginBottom: 16 }}>
              SSC Wallah is Physics Wallah&apos;s government exam preparation vertical covering SSC CGL, SSC CHSL, SSC MTS, SSC GD Constable, and SSC CPO. Combined Super Batches that cover multiple SSC exams in a single enrollment are also available. These batches are among the most affordably priced on the platform, typically in the Rs. 2,000 to Rs. 4,000 range, making the Rs. 150 to Rs. 300 ambassador code discount a meaningful percentage saving.
            </p>

            <h3 style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginTop: 24, marginBottom: 12 }}>
              PW GATE Coupon Code – Parakram, Shreshth, and Nirmaan
            </h3>
            <p style={{ marginBottom: 16 }}>
              GATE Wallah provides comprehensive GATE preparation across multiple engineering branches including Computer Science, Mechanical Engineering, Electrical Engineering, Electronics and Communication, Civil Engineering, and Instrumentation. The primary batches are Parakram 2.0 GATE 2027, Shreshth 2.0 GATE 2028, and Nirmaan GATE 2029. The Guru Purnima Sale in July 2026 offered Rs. 400 off on GATE batches — the next major discount window expected is the Independence Day Sale around August 15. Using 9523XHAX at checkout provides additional savings regardless of whether a sale is active.
            </p>

            <h3 style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginTop: 24, marginBottom: 12 }}>
              PW Banking, Railway, Defence, and Teaching Exam Coupon Code
            </h3>
            <p style={{ marginBottom: 16 }}>
              Beyond traditional competitive exams, Physics Wallah covers government job preparation through dedicated verticals. Banking Wallah handles SBI PO and Clerk, IBPS PO and Clerk, RBI, NABARD, and insurance exams. Railway Wallah covers RRB NTPC, Group D, ALP, and JE. Defence preparation includes NDA, CDS, AFCAT, and CAPF. Teaching exam preparation covers CTET, Super TET, KVS, DSSSB, and state-level TET exams. The coupon code 9523XHAX applies to all these categories with discounts ranging from Rs. 150 to Rs. 300.
            </p>

            <h3 style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginTop: 24, marginBottom: 12 }}>
              PW CA, MBA, Law, UGC NET, and Professional Course Coupon Code
            </h3>
            <p style={{ marginBottom: 16 }}>
              Physics Wallah has expanded into professional education with dedicated divisions for CA (Foundation, Intermediate, and Final), MBA entrance preparation (CAT, GMAT, IPMAT through MBA Fastrack), law entrance exams (CLAT Zenith, AILET), and research entrance exams (UGC NET, CSIR NET through Mission JRF Pro and Shodh batches). The newly launched IIT JAM Saakaar 4.0 batch also falls under this category. The ambassador code 9523XHAX works on all these programs, providing Rs. 200 to Rs. 500 off depending on the course price.
            </p>

            <h3 style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginTop: 24, marginBottom: 12 }}>
              PW Foundation Coupon Code – Class 6 to 10 School Students
            </h3>
            <p style={{ marginBottom: 16 }}>
              PW Foundation batches for Class 6 through Class 10 cover CBSE, ICSE, and State Board syllabi with additional modules for Olympiad preparation and early JEE/NEET readiness. For parents enrolling their children, the coupon code 9523XHAX provides Rs. 150 to Rs. 300 off. Since these batches are already among the most affordable on the platform, the percentage discount is often better than what higher-priced JEE or NEET batches offer.
            </p>

            <h3 style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginTop: 24, marginBottom: 12 }}>
              PW Skills Coupon Code – Coding, Data Science, and Professional Development
            </h3>
            <p style={{ marginBottom: 16 }}>
              PW Skills (pwskills.com) offers industry-relevant courses in Full Stack Web Development, Data Science, Machine Learning, Data Analytics, Java with DSA, DevOps Engineering, and Finance. These courses are typically priced between Rs. 5,000 and Rs. 30,000, making the ambassador code discount of Rs. 500 to Rs. 1,000 particularly valuable. The code 9523XHAX works on PW Skills courses through the same checkout process as regular PW batches.
            </p>
          </div>
        </div>
      </section>

      {/* Savings Calculator */}
      <section className="section section-border" aria-labelledby="savings-calc-heading">
        <div className="container">
          <h2 id="savings-calc-heading" className="section-heading">
            PW Savings Calculator — See Your Exact Discount
          </h2>
          <p style={{ fontSize: 14, color: "var(--text-secondary)", marginBottom: 16, marginTop: -8 }}>
            Enter your course price below to see exactly how much you save. Discount tiers are calculated automatically — both verified codes give identical savings.
          </p>
          <SavingsCalculator examName="" />
        </div>
      </section>

      {/* Coupon History & Active Codes */}
      <section className="section section-border" aria-labelledby="coupon-history-heading">
        <div className="container">
          <h2 id="coupon-history-heading" className="section-heading">
            PW Coupon Code History — Active Now &amp; Past Offers
          </h2>
          <p style={{ fontSize: 14, color: "var(--text-secondary)", marginBottom: 16, marginTop: -8 }}>
            We maintain a running log of active and expired PW coupon codes and sale windows. This helps you understand when discounts are highest and how ambassador codes compare to sale-only prices.
          </p>
          <CouponHistoryWidget history={couponHistory.slice(0, 7)} showCopyForActive={true} />
        </div>
      </section>

      {/* Editorial Insights */}
      <section className="section section-border" aria-labelledby="editorial-insights-heading">
        <div className="container">
          <h2 id="editorial-insights-heading" className="section-heading">
            Common Mistakes When Applying PW Coupon Codes
          </h2>
          <EditorialInsightsBox
            title="First-Hand Observations From Priyanshu"
            insights={[
              {
                icon: "",
                heading: "Applying the code before selecting a plan",
                body: "The most reported issue: students click Apply Coupon on the batch listing page before selecting a specific plan (Base, Infinity, Infinity Pro). The coupon field only activates after clicking Buy Now on a specific plan. Start from the plan selection screen, click Buy Now, then apply the code on the payment screen.",
              },
              {
                icon: "",
                heading: "PW Wallet credits blocking the coupon field",
                body: "If you have PW wallet balance, the system may automatically apply it at checkout, which sometimes pushes the coupon code field into a hidden state. Uncheck the wallet credit option first, apply your ambassador code, confirm the discount is reflected, then re-add the wallet credits if needed.",
              },
              {
                icon: "",
                heading: "Outdated PW app version",
                body: "The checkout flow changed in Q1 2026. Students on older app versions may see the coupon field in a different location or not at all. Update to the latest PW app version (available on Play Store/App Store) before attempting to apply a code. Alternatively, pw.live on Chrome works reliably with the current flow.",
              },
              {
                icon: "",
                heading: "Switching plans after applying the code",
                body: "If you apply a code and then change your selected plan (e.g., switch from Infinity to Infinity Pro), the code resets. Always select your final plan first, then apply the code. If you need to change the plan, go back and re-apply the code on the new plan.",
              },
              {
                icon: "",
                heading: "When codes appear to stop working (but haven't expired)",
                body: "During active PW sales (Guru Purnima, Diwali, Vishwas Diwas), the platform sometimes blocks additional coupon codes if a conflicting promotional discount is already applied. This is temporary — the ambassador codes resume working normally as soon as the sale campaign ends. Check back within 24–48 hours if this happens.",
              },
            ]}
          />
        </div>
      </section>

      {/* Frequently Asked Questions Section */}
      <section className="section section-border" aria-labelledby="faq-heading">
        <div className="container">
          <h2 id="faq-heading" className="section-heading">Frequently Asked Questions (FAQ)</h2>
          <div>
            {FAQ_DATA.map((item, i) => (
              <FaqAccordion key={i} question={item.q} answer={item.a} />
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
