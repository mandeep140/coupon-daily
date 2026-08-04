import Link from "next/link";
import data from "../../public/data/coupons.json";
import FaqAccordion from "./FaqAccordion";
import CopyCouponButton from "./CopyCouponButton";

const { ambassador } = data;

const COUPON_CODE = "9523XHAX";

const ALL_BATCHES = [
  { name: "Lakshya JEE 2026", category: "JEE", badge: "Best Seller", color: "blue" },
  { name: "Arjuna JEE 2026", category: "JEE", badge: "Trending", color: "blue" },
  { name: "Lakshya JEE 2027", category: "JEE", badge: "New", color: "blue" },
  { name: "Arjuna JEE 2027", category: "JEE", badge: "New", color: "blue" },
  { name: "Lakshya NEET 2026", category: "NEET", badge: "Most Popular", color: "green" },
  { name: "Arjuna NEET 2026", category: "NEET", badge: "Trending", color: "green" },
  { name: "Lakshya NEET 2027", category: "NEET", badge: "New", color: "green" },
  { name: "Arjuna NEET 2027", category: "NEET", badge: "New", color: "green" },
  { name: "GATE Wallah 2026", category: "GATE", badge: "GATE", color: "orange" },
  { name: "GATE Wallah 2027", category: "GATE", badge: "New", color: "orange" },
  { name: "PW OnlyIAS UPSC 2026", category: "UPSC", badge: "UPSC", color: "purple" },
  { name: "PW OnlyIAS UPSC 2027", category: "UPSC", badge: "New", color: "purple" },
  { name: "SSC Wallah CGL 2026", category: "SSC", badge: "SSC", color: "red" },
  { name: "SSC Wallah CHSL 2026", category: "SSC", badge: "SSC", color: "red" },
  { name: "Foundation Class 6-7", category: "Foundation", badge: "Foundation", color: "gold" },
  { name: "Foundation Class 8", category: "Foundation", badge: "Foundation", color: "gold" },
  { name: "Foundation Class 9-10", category: "Foundation", badge: "Popular", color: "gold" },
  { name: "Banking Wallah 2026", category: "Banking", badge: "Banking", color: "blue" },
  { name: "MBA Wallah 2026", category: "MBA", badge: "MBA", color: "purple" },
  { name: "CA Wallah Foundation", category: "CA", badge: "CA", color: "gold" },
  { name: "UGC NET / CSIR NET", category: "UGC NET", badge: "UGC NET", color: "green" },
  { name: "IIT JAM 2026", category: "IIT JAM", badge: "IIT JAM", color: "red" },
  { name: "CLAT Wallah 2026", category: "CLAT", badge: "CLAT", color: "purple" },
  { name: "Railway Wallah 2026", category: "Railway", badge: "Railway", color: "orange" },
  { name: "PW Skills - Coding", category: "Skill", badge: "Skill", color: "blue" },
  { name: "PW Skills - Finance", category: "Skill", badge: "Skill", color: "green" },
];

const BADGE_COLORS = {
  blue: { bg: "#EFF6FF", color: "#1d4ed8" },
  green: { bg: "#f0fdf4", color: "#15803d" },
  gold: { bg: "#FFF8E1", color: "#92700c" },
  red: { bg: "#fef2f2", color: "#b91c1c" },
  purple: { bg: "#faf5ff", color: "#7c3aed" },
  orange: { bg: "#fff7ed", color: "#c2410c" },
};

const HOW_TO_STEPS = [
  { step: 1, title: "Copy the Code", desc: "Click the Copy Code button to copy 9523XHAX to your clipboard." },
  { step: 2, title: "Visit pw.live", desc: "Go to pw.live or open the Physics Wallah app on your phone." },
  { step: 3, title: "Select Your Batch", desc: "Choose the course or batch you want to enrol in." },
  { step: 4, title: "Apply at Checkout", desc: "Paste the code 9523XHAX in the coupon field and click Apply." },
  { step: 5, title: "Get Your Discount", desc: "Your discount of upto Rs. 5000 will be applied right away." },
];

const BLOG_SECTIONS = [
  {
    id: "what-is-pw-coupon-code",
    heading: "What is a PW Coupon Code?",
    content: `A PW coupon code is a discount code officially issued by Physics Wallah through its campus ambassador Program. These codes are shared by top-performing campus ambassadors who help students across India get access to PW courses at lower prices.

When you enter a PW coupon code at checkout on pw.live, you get an instant discount on the course or batch you are buying. The savings can range from Rs. 150 to Rs. 5000, depending on the course price.

PW coupon codes are completely free to use. There is no hidden charge, no registration fee, and no catch. You simply apply the code and save money on your enrollment.`,
  },
  {
    id: "what-is-brand-ambassador-code",
    heading: "PW campus ambassador Code Explained",
    content: `Physics Wallah runs an official campus ambassador Program where top students from colleges and universities across India are appointed as PW campus ambassadors. Each ambassador gets a unique coupon code to share with other students.

Priyanshu Shekhar is ranked number one in this program across all of India. Physics Wallah has officially recognised him as the top-performing ambassador in the country. His coupon code, 9523XHAX, is a universal code that works on every course and batch listed on pw.live.

Most coupon codes you come across online are either expired, limited to one specific batch, or completely fake. Priyanshu's code is directly issued by Physics Wallah and stays active throughout the year.`,
  },
  {
    id: "about-priyanshu",
    heading: "Who is Priyanshu? India's Number One PW campus ambassador",
    content: `Priyanshu Shekhar is a student at IIT Patna and holds the number one rank among all PW campus ambassadors in India. This ranking is officially given by Physics Wallah based on performance in the ambassador program.

Priyanshu is ranked number one among all PW campus ambassadors in India. He is currently studying at IIT Patna. He has helped over 50,000 students save money on PW courses. Total savings across all students he has assisted is over Rs. 2.5 Crore. All coupon codes he shares are tested and verified before being published.

He is also available on WhatsApp for anyone who needs help picking the right course or has trouble applying the coupon code.`,
  },
  {
    id: "universal-code",
    heading: "Why 9523XHAX is a Universal PW Coupon Code",
    content: `The code 9523XHAX works across every category of PW courses on pw.live. It does not matter whether you are preparing for JEE, NEET, GATE, UPSC, SSC, Banking, MBA, CA, UGC NET, IIT JAM, CLAT, Railway, Foundation, or any Skill Development course. This one code applies to all of them.

Most codes people find through random searches are either expired, tied to one specific batch, or simply do not exist. The code 9523XHAX is different because it comes directly from PW's official ambassador program, it works on all batches without any restriction, and it stays active and is updated when needed.

If you are looking for the most reliable PW coupon code, this is the one to use.`,
  },
  {
    id: "discount-structure",
    heading: "How Much Discount Can You Get?",
    content: `The coupon code 9523XHAX gives you a discount of upto Rs. 5000 on PW courses. The amount you save depends on the price of the course you are purchasing.

Rs. 150 off on orders below Rs. 1999. Rs. 200 off on orders above Rs. 1999. Rs. 300 off on orders above Rs. 2999. Rs. 500 off on orders above Rs. 4999. Higher discounts are available on premium batches, going upto Rs. 5000.

So the more expensive the course, the more you save. For long-term batches like Lakshya JEE, GATE Wallah, or PW OnlyIAS UPSC, your savings can easily be between Rs. 1000 and Rs. 5000.`,
  },
];

const FAQ_DATA = [
  {
    q: "What is the PW coupon code for 2026?",
    a: "The PW coupon code for 2026 is 9523XHAX by Priyanshu, who is India's number one PW campus ambassador. It gives upto Rs. 5000 off on all PW courses and batches.",
  },
  {
    q: "Is 9523XHAX applicable on all PW courses?",
    a: "Yes. 9523XHAX is a universal PW coupon code that works on all Physics Wallah batches including JEE, NEET, GATE, UPSC, SSC, Foundation, Skill, Banking, CA, MBA, and more.",
  },
  {
    q: "How do I apply a PW coupon code on pw.live?",
    a: "Go to pw.live and select the batch you want. Proceed to the checkout page, enter the coupon code 9523XHAX in the promo code field, and click Apply. The discount gets applied immediately.",
  },
  {
    q: "Is Priyanshu's PW coupon code genuine?",
    a: "Yes. Priyanshu is India's number one official PW campus ambassador, ranked number one among all ambassadors by Physics Wallah itself. His coupon code comes directly from PW's official ambassador program.",
  },
  {
    q: "Can I contact Priyanshu if I have any trouble?",
    a: "Yes. You can message Priyanshu on WhatsApp and he will personally help you with the coupon code, course selection, or any other question you have.",
  },
  {
    q: "Is there any extra charge to use a PW coupon code?",
    a: "No. Priyanshu's PW coupon codes are completely free. They only bring the course price down. There are no hidden fees or conditions.",
  },
  {
    q: "How often is the PW coupon code updated?",
    a: "The code 9523XHAX is active throughout 2026. If Physics Wallah makes any changes, Priyanshu updates the code on this website right away. You can also message him on WhatsApp to get the latest working code.",
  },
  {
    q: "Does the PW coupon code work on the PW mobile app?",
    a: "Yes. The code 9523XHAX works on both the PW mobile app (available on Android and iOS) and the pw.live website. The checkout process is the same — select your batch, click Buy Now, paste the code in the coupon field, and click Apply.",
  },
  {
    q: "What is the PW coupon code for NEET 2027?",
    a: "The PW coupon code for NEET 2027 batches is 9523XHAX. It works on Arjuna NEET 3.0 2027, Lakshya NEET 2027, and Yakeen NEET 3.0 2027. Apply it at checkout for Rs. 150 to Rs. 5000 off.",
  },
  {
    q: "Is there a PW coupon code for JEE 2027 batches?",
    a: "Yes. The code 9523XHAX works on all JEE 2027 batches including Arjuna JEE 2027, Lakshya JEE 2027, and Prayas JEE 2027. It gives Rs. 500 off on batches priced above Rs. 4999.",
  },
  {
    q: "Does the PW coupon code work for dropper batches?",
    a: "Yes. The code 9523XHAX works on Yakeen NEET (NEET droppers) and Prayas JEE (JEE droppers). These are intensive full-syllabus revision batches for students reattempting the exam after Class 12.",
  },
  {
    q: "Can I use the PW coupon code during a sale like GOAT Sale?",
    a: "Yes. The ambassador code 9523XHAX stacks on top of sale prices. During the GOAT Sale, Vishwas Diwas, or any other PW sale event, you get the sale discount first, and then the coupon code provides an additional reduction at checkout.",
  },
];

function CouponHero() {
  return (
    <section className="pw-blog-hero" aria-label="PW Coupon Code">
      <div style={{ padding: "12px 0" }}>
        <div className="container">
          <nav aria-label="Breadcrumb" style={{ fontSize: 13, color: "var(--text-muted)" }}>
            <Link href="/" style={{ color: "var(--text-muted)", textDecoration: "none" }}>Home</Link>
            <span style={{ margin: "0 6px" }}>›</span>
            <span style={{ color: "var(--text-secondary)" }}>PW Coupon Code</span>
          </nav>
        </div>
      </div>

      <div className="container">
        <div className="pw-blog-hero-inner">
          <div className="pw-blog-badges">
            <span className="hero-badge">Official campus ambassador Code</span>
            <span className="hero-badge">Works on All Batches</span>
            <span className="hero-badge">100% Verified</span>
            <span className="hero-badge">Free to Use</span>
          </div>

          <h1 className="pw-blog-h1">
            PW Coupon Code 2026
            <span className="pw-blog-h1-highlight"> Upto Rs. 5000 Discount</span>
            <br className="pw-blog-h1-break" />
            on All PW Courses
          </h1>

          <div className="pw-coupon-showcase" style={{ maxWidth: 480, margin: "0 auto 16px" }}>
            <div className="pw-coupon-showcase-label">Primary Verified Ambassador Code</div>
            <div className="pw-coupon-showcase-code">{COUPON_CODE}</div>
            <div className="pw-coupon-showcase-discount">Upto Rs. 5000 OFF</div>
            <CopyCouponButton
              couponCode={COUPON_CODE}
              id="hero-copy-coupon-btn-primary"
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
            <div className="pw-coupon-showcase-discount">Upto Rs. 5000 OFF</div>
            <CopyCouponButton
              couponCode="5233SHIK"
              id="hero-copy-coupon-btn-secondary"
              className="pw-coupon-copy-btn"
              label="Copy Code"
              successLabel="Copied! Apply on pw.live"
            />
            <div className="pw-coupon-showcase-note">
              Last verified: August 4, 2026 · Same discount as primary code
            </div>
          </div>

          <p className="pw-blog-subtext">
            Use verified coupon codes by Priyanshu, an official PW campus ambassador from IIT Patna, and save upto Rs. 5000 on any Physics Wallah course or batch. Both codes are universally active on all courses.
          </p>

          <div className="pw-blog-cta-row">
            <a
              href="https://pw.live"
              target="_blank"
              rel="noopener noreferrer"
              id="blog-hero-use-code"
              className="btn-primary"
            >
              Use Code on pw.live
            </a>
            <a
              href={ambassador.social.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              id="blog-hero-whatsapp"
              className="btn-whatsapp"
            >
              WhatsApp Priyanshu
            </a>
          </div>

          <div className="pw-blog-stats">
            <div className="pw-blog-stat">
              <span className="pw-blog-stat-value">50,000+</span>
              <span className="pw-blog-stat-label">Students Helped</span>
            </div>
            <div className="pw-blog-stat">
              <span className="pw-blog-stat-value">Rs. 2.5 Cr+</span>
              <span className="pw-blog-stat-label">Total Savings</span>
            </div>
            <div className="pw-blog-stat">
              <span className="pw-blog-stat-value">Official</span>
              <span className="pw-blog-stat-label">PW Ambassador</span>
            </div>
            <div className="pw-blog-stat">
              <span className="pw-blog-stat-value">Rs. 5000</span>
              <span className="pw-blog-stat-label">Max Discount</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function PWCouponCodeContent() {
  return (
    <div className="pw-blog-page">
      <CouponHero />

      <div className="pw-wa-banner">
        <div className="container">
          <div className="pw-wa-banner-inner">
            <div className="pw-wa-banner-text">
              <strong>Having trouble?</strong>
              <span> If the coupon is not working or you are not sure which course to pick, you can message Priyanshu on WhatsApp and he will sort it out for you.</span>
            </div>
            <a
              href={ambassador.social.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              id="wa-banner-btn"
              className="btn-whatsapp"
              style={{ flexShrink: 0 }}
            >
              WhatsApp Now
            </a>
          </div>
        </div>
      </div>

      <section className="pw-seo-content" style={{ padding: "40px 20px", marginTop: "40px", borderTop: "1px solid #e2e8f0" }}>
        <div className="container" style={{ maxWidth: "800px", margin: "0 auto", color: "#334155", lineHeight: "1.7" }}>
          <h2 style={{ fontSize: "28px", fontWeight: "700", color: "#1e293b", marginBottom: "20px" }}>
            100% Working PW Coupon Code & Discount Code 2026
          </h2>
          <p style={{ marginBottom: "16px" }}>
            Are you looking for a valid <strong>PW coupon code</strong> or <strong>PW discount code</strong> to save money on your Physics Wallah course enrollment? You are at the right place. Education should be affordable for everyone, and using a verified promo code is the best way to get maximum discounts on your favorite batches like JEE, NEET, UPSC, SSC, or GATE.
          </p>

          <h3 style={{ fontSize: "22px", fontWeight: "600", color: "#1e293b", marginTop: "30px", marginBottom: "16px" }}>
            Why Use Our Physics Wallah Coupon Code?
          </h3>
          <p style={{ marginBottom: "16px" }}>
            Finding a working <strong>Physics Wallah coupon code</strong> online can be frustrating. Many websites provide expired or fake codes. Our exclusive campus ambassador code <strong>9523XHAX</strong> is officially recognized by Physics Wallah and remains active throughout the year. Here is why you should use it:
          </p>
          <ul style={{ listStyleType: "disc", paddingLeft: "24px", marginBottom: "20px" }}>
            <li style={{ marginBottom: "8px" }}><strong>Universal Application:</strong> This single PW discount code works across all categories, including Vidyapeeth, Pathshala, and purely online batches on the PW App.</li>
            <li style={{ marginBottom: "8px" }}><strong>Maximum Savings:</strong> Get up to ₹5000 off instantly. The discount scales with the price of the batch, ensuring you get the best possible deal.</li>
            <li style={{ marginBottom: "8px" }}><strong>100% Genuine:</strong> Distributed by Priyanshu, an Official PW Campus Ambassador from IIT Patna.</li>
          </ul>

          <h3 style={{ fontSize: "22px", fontWeight: "600", color: "#1e293b", marginTop: "30px", marginBottom: "16px" }}>
            Physics Wallah Offers & Special Discount Codes
          </h3>
          <p style={{ marginBottom: "16px" }}>
            Apart from standard batches, this <strong>PW promo code</strong> is also valid during major Physics Wallah sales like <em>Vishwas Diwas</em>, Diwali offers, and Independence Day sales. During these periods, course prices are already dropped, and applying the coupon code gives you an <em>extra</em> discount over the discounted price. This is the ultimate hack to buy premium courses like Lakshya, Arjuna, or Yakeen at the lowest possible price.
          </p>

          <h3 style={{ fontSize: "22px", fontWeight: "600", color: "#1e293b", marginTop: "30px", marginBottom: "16px" }}>
            How to Apply the PW Discount Code on the App?
          </h3>
          <p style={{ marginBottom: "16px" }}>
            If you are using the PW mobile app, the process is simple. Log in with your mobile number, browse your desired course (e.g., NEET or JEE), and click "Buy Now". On the checkout screen, scroll down to the "Write Coupon Code" section. Type <strong>9523XHAX</strong> and click apply. The total amount payable will instantly reduce. Complete your payment via UPI, Card, or Net Banking.
          </p>

          <p style={{ fontSize: "14px", color: "#64748b", marginTop: "30px", borderTop: "1px solid #e2e8f0", paddingTop: "20px" }}>
            <em>Disclaimer: Discount amounts vary based on course fees. The PW coupon code 9523XHAX is officially provided under the Campus Ambassador program. For any discrepancies or issues during checkout, you can reach out for free assistance.</em>
          </p>
        </div>
      </section>

      <article className="pw-blog-article">
        <div className="container pw-blog-container">

          {BLOG_SECTIONS.map((section) => (
            <section key={section.id} id={section.id} className="pw-blog-section section-border">
              <h2 className="pw-blog-section-heading">{section.heading}</h2>
              <div className="pw-blog-section-body">
                {section.content.split("\n\n").map((para, i) => (
                  <p key={i} style={{ marginBottom: 14, whiteSpace: "pre-line" }}>
                    {para}
                  </p>
                ))}
              </div>
            </section>
          ))}

          <section id="how-to-use-pw-coupon-code" className="pw-blog-section section-border">
            <h2 className="pw-blog-section-heading">How to Use PW Coupon Code</h2>
            <div className="pw-how-to-grid">
              {HOW_TO_STEPS.map((step) => (
                <div key={step.step} className="pw-how-to-card">
                  <div className="pw-how-to-step">Step {step.step}</div>
                  <div className="pw-how-to-title">{step.title}</div>
                  <div className="pw-how-to-desc">{step.desc}</div>
                </div>
              ))}
            </div>
          </section>

          <section id="pw-coupon-code-applicable-batches" className="pw-blog-section section-border">
            <h2 className="pw-blog-section-heading">All PW Batches Where 9523XHAX Works</h2>
            <p className="pw-blog-section-intro">
              The PW coupon code <strong>9523XHAX</strong> is a universal code. It works on every batch and course on Physics Wallah. Below is the full list of batches where you can apply this code.
            </p>

            <div className="pw-batches-grid">
              {ALL_BATCHES.map((batch, i) => {
                const clr = BADGE_COLORS[batch.color] || BADGE_COLORS.blue;
                return (
                  <div key={i} className="pw-batch-row">
                    <div className="pw-batch-info">
                      <div className="pw-batch-name">{batch.name}</div>
                      <div className="pw-batch-category">{batch.category}</div>
                    </div>
                    <span
                      className="pw-batch-badge"
                      style={{ background: clr.bg, color: clr.color }}
                    >
                      {batch.badge}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="pw-batches-note">
              <strong>Note:</strong> This list covers the most popular batches. The coupon code 9523XHAX works on all batches on pw.live, including any new ones added later. If your batch is not listed here, the code still works. You can message Priyanshu on WhatsApp to confirm.
            </div>
          </section>

          <div className="pw-inline-cta section-border" style={{ padding: "32px 0" }}>
            <div className="pw-inline-cta-box">
              <div className="pw-inline-cta-heading">Apply the Code and Save on Your PW Course</div>
              <div className="pw-inline-cta-code">{COUPON_CODE}</div>
              <div className="pw-inline-cta-sub">Copy this code and enter it at the pw.live checkout</div>
              <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", marginTop: 20 }}>
                <a
                  href="https://pw.live"
                  target="_blank"
                  rel="noopener noreferrer"
                  id="inline-cta-pw-live"
                  className="btn-primary"
                >
                  Enrol on pw.live
                </a>
                <a
                  href={ambassador.social.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="inline-cta-whatsapp"
                  className="btn-whatsapp"
                >
                  Need Help? WhatsApp Priyanshu
                </a>
              </div>
            </div>
          </div>

          <section id="about-priyanshu-ambassador" className="pw-blog-section section-border">
            <h2 className="pw-blog-section-heading">About Priyanshu, India&apos;s Number One PW campus ambassador</h2>
            <div className="pw-ambassador-blog-card">
              <div className="pw-ambassador-blog-info">
                <div className="pw-ambassador-blog-name">Priyanshu Shekhar</div>
                <div className="pw-ambassador-blog-title">India&apos;s Number One PW campus ambassador and Top Performer</div>
                <div className="pw-ambassador-blog-tag">Student of IIT Patna</div>
                <p className="pw-ambassador-blog-bio">
                  Priyanshu Shekhar is India&apos;s top-ranked campus ambassador for Physics Wallah. He was appointed directly by PW and has helped over 50,000 students across India save money on PW courses using his verified coupon codes. Being a student at IIT Patna, he understands what students need and helps them make the right decisions about course selection and enrollment.
                </p>
                <div className="pw-ambassador-blog-stats">
                  <div className="pw-amb-stat"><span>Official</span><small>PW Ambassador</small></div>
                  <div className="pw-amb-stat"><span>50K+</span><small>Students Helped</small></div>
                  <div className="pw-amb-stat"><span>Rs. 2.5Cr+</span><small>Total Savings</small></div>
                </div>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 16 }}>
                  <Link href="/about" className="btn-secondary" style={{ fontSize: 13 }}>
                    Know More About Priyanshu
                  </Link>
                  <a
                    href={ambassador.social.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    id="about-whatsapp-btn"
                    className="btn-whatsapp"
                    style={{ fontSize: 13 }}
                  >
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </section>

          <section id="pw-coupon-code-mobile-app" className="pw-blog-section section-border">
            <h2 className="pw-blog-section-heading">How to Apply PW Coupon Code on PW App (Mobile)</h2>
            <div className="pw-blog-section-body">
              <p style={{ marginBottom: 14 }}>
                Most PW students use the Physics Wallah mobile app for their studies. Since you are likely reading this on your phone right now, here is exactly how to apply the coupon code 9523XHAX on the PW app:
              </p>
              <p style={{ marginBottom: 14 }}>
                <strong>Step 1:</strong> Open the PW app and make sure you are logged in with your mobile number. <strong>Step 2:</strong> Browse through Batches or use the Search to find your desired batch — Arjuna NEET 2027, Lakshya JEE 2027, Yakeen 3.0, GATE Wallah, or any other. <strong>Step 3:</strong> Tap on the batch and then tap &quot;Buy Now&quot; or &quot;Enroll Now&quot;. <strong>Step 4:</strong> On the checkout screen, scroll down until you see &quot;Write Coupon Code&quot; or &quot;Apply Coupon&quot;. <strong>Step 5:</strong> Paste <strong>9523XHAX</strong> and tap Apply. The discount shows immediately in your total.
              </p>
              <p style={{ marginBottom: 14 }}>
                If the coupon field is not visible, try scrolling down on the payment screen — it is sometimes placed below the price breakdown on mobile screens. If you still cannot find it or the code gives an error, try switching to pw.live in your mobile browser. The code works on both platforms.
              </p>
            </div>
          </section>

          <section id="pw-coupon-code-2027-batches" className="pw-blog-section section-border">
            <h2 className="pw-blog-section-heading">PW Coupon Code for 2027 Batches — JEE, NEET &amp; Dropper</h2>
            <div className="pw-blog-section-body">
              <p style={{ marginBottom: 14 }}>
                With the 2026 exam cycle completed, Physics Wallah has launched its 2027 preparation batches. All of these new batches accept the coupon code <strong>9523XHAX</strong> at checkout. Here is a quick overview of the key 2027 batches currently enrolling:
              </p>
              <p style={{ marginBottom: 14 }}>
                <strong>NEET 2027:</strong> Arjuna NEET 3.0 2027 (Class 11 students), Lakshya NEET 2027 (Class 12 students), and Yakeen NEET 3.0 2027 (Droppers — launched July 26, 2026). All three accept the universal ambassador code.
              </p>
              <p style={{ marginBottom: 14 }}>
                <strong>JEE 2027:</strong> Arjuna JEE 2027 (Class 11), Lakshya JEE 2027 (Class 12), and Prayas JEE 2027 (Droppers). Whether you choose the Base plan, Infinity, or Infinity Pro tier, the coupon code applies.
              </p>
              <p style={{ marginBottom: 14 }}>
                <strong>GATE, UPSC &amp; Others:</strong> GATE Wallah 2027, PW OnlyIAS UPSC batches, SSC Wallah, Banking Wallah, MBA Wallah, and all other categories are also enrolling for the new session. The code 9523XHAX works across all of them without any restriction.
              </p>
              <p style={{ marginBottom: 14 }}>
                If you are not sure which batch is right for your situation — whether to choose Arjuna or Lakshya, whether to go with Infinity or Infinity Pro, or whether a dropper batch makes sense for you — message Priyanshu on WhatsApp. He helps students make these decisions every day.
              </p>
            </div>
          </section>

          <section id="pw-coupon-code-faq" className="pw-blog-section section-border">
            <h2 className="pw-blog-section-heading">Frequently Asked Questions About PW Coupon Code</h2>
            <div>
              {FAQ_DATA.map((item, i) => (
                <FaqAccordion key={i} question={item.q} answer={item.a} />
              ))}
            </div>
          </section>

          <section id="contact-priyanshu" className="pw-final-cta section-border" style={{ padding: "40px 0" }}>
            <div className="pw-final-cta-box">
              <h2 className="pw-final-cta-heading">Need Help? Message Priyanshu on WhatsApp</h2>
              <p className="pw-final-cta-sub">
                If the coupon code is not applying, if you are confused about which batch to pick, or if you have any other question, just send Priyanshu a message on WhatsApp. He responds personally and will help you out.
              </p>
              <div className="pw-final-cta-points">
                <span>Coupon code support</span>
                <span>Course selection help</span>
                <span>Batch comparison</span>
                <span>Guidance from an IIT Patna student</span>
              </div>
              <a
                href={ambassador.social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                id="final-cta-whatsapp-btn"
                className="btn-whatsapp"
                style={{ fontSize: 17, padding: "16px 36px", marginTop: 24, display: "inline-flex" }}
              >
                WhatsApp Priyanshu
              </a>
              <p className="pw-final-cta-disclaimer">
                Free help. No spam. Priyanshu replies personally.
              </p>
            </div>
          </section>

        </div>
      </article>
    </div>
  );
}
