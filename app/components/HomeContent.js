import Link from "next/link";
import FaqAccordion from "./FaqAccordion";
import CopyCouponButton from "./CopyCouponButton";
import data from "../../public/data/coupons.json";
import ReviewCard from "./ReviewCard";
import BatchCard from "./BatchCard";
import BlogCard from "./BlogCard";
import Image from "next/image";

const { coupons, batches, reviews, ambassador } = data;

const BLOG_POSTS = [
  {
    slug: "pw-coupon-code-kaise-use-kare-2026",
    href: "/blog/pw-coupon-code-kaise-use-kare-2026",
    tag: "Guide",
    title: "PW Coupon Code Kaise Use Kare? Step-by-Step Guide (July 2026)",
    excerpt: "Complete walkthrough of applying Physics Wallah coupon codes on pw.live and the PW app — with common mistakes to avoid and the latest checkout flow explained.",
    date: "July 19, 2026",
    readTime: "5 min read",
  },
  {
    slug: "physics-wallah-goat-sale-july-2026",
    href: "/blog/physics-wallah-goat-sale-july-2026",
    tag: "Sale Alert",
    title: "Physics Wallah GOAT Sale July 2026 – Complete Discount Breakdown",
    excerpt: "Everything about the ongoing PW GOAT Sale — which batches are discounted, sale dates, how to combine sale prices with coupon code 5346BHAN for maximum savings.",
    date: "July 19, 2026",
    readTime: "4 min read",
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

      {/* GOAT Sale Alert – July 2026 */}
      <section className="section section-border" aria-labelledby="sale-alert-heading">
        <div className="container">
          <div className="sale-alert-section">
            <div className="sale-alert-badge">LIVE NOW</div>
            <h2 id="sale-alert-heading" className="sale-alert-title">
              PW GOAT Sale July 2026 – Lowest Prices of the Season
            </h2>
            <div className="sale-alert-items">
              <div className="sale-alert-item">
                <span className="sale-alert-item-icon">●</span>
                <span><strong>JEE and NEET GOAT Sale (July 15–20):</strong> Steep discounts on Arjuna, Lakshya, and Yakeen batches for the 2027 session. The Infinity and Infinity Pro subscription plans have also been marked down to their lowest prices this year.</span>
              </div>
              <div className="sale-alert-item">
                <span className="sale-alert-item-icon">●</span>
                <span><strong>CBSE and ICSE GOAT Sale (July 18–26):</strong> Students in Class 9 through 12 can grab up to 46% off on ICSE and CBSE batches. This is the largest school-level discount PW has run this season.</span>
              </div>
              <div className="sale-alert-item">
                <span className="sale-alert-item-icon">●</span>
                <span><strong>Yakeen NEET 3.0 2027 launches July 26.</strong> Early enrollment is already open. You can pair the launch price with code <strong>5346BHAN</strong> at checkout for an additional discount on top.</span>
              </div>
              <div className="sale-alert-item">
                <span className="sale-alert-item-icon">●</span>
                <span><strong>Re-NEET UG 2026 results were declared on July 16.</strong> Several PW students from the Lakshya and Yakeen batches secured ranks inside the top 100, continuing a strong track record from previous years.</span>
              </div>
              <div className="sale-alert-item">
                <span className="sale-alert-item-icon">●</span>
                <span><strong>MBA Fastrack 2026 (CAT + OMETs)</strong> has been announced with classes starting August 6. The code <strong>5346BHAN</strong> works on this batch as well.</span>
              </div>
            </div>
            <div className="sale-alert-tip">
              Worth noting: The ambassador coupon code <strong>5346BHAN</strong> stacks on top of sale prices. So even when a batch is already discounted during the GOAT Sale, you can still apply the code at checkout for extra savings.
            </div>
          </div>
        </div>
      </section>

      {/* 5 Ways Students Save on PW Courses */}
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
                Ambassador codes like <strong>5346BHAN</strong> are issued directly by Physics Wallah through its official campus ambassador program. They tend to stay active much longer than random promo codes you find on the internet, and they work across every batch on pw.live and the PW app. Just paste the code at checkout to get your discount applied instantly.
              </div>
            </div>
            <div className="tip-card">
              <div className="tip-card-number">Tip 2</div>
              <div className="tip-card-title">Time Your Enrollment Around Seasonal Sales</div>
              <div className="tip-card-desc">
                PW runs major discount events several times a year — the GOAT Sale in July, Vishwas Diwas around Republic Day, and special pricing during batch launches. These platform-wide price drops are the most consistent way to save. The current GOAT Sale is running right now and ends July 20 for JEE and NEET batches.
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

      {/* Student Success Stories — NEET and JEE 2026 */}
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

      {/* Blog Preview */}
      <section className="section section-border" aria-labelledby="blog-preview-heading">
        <div className="container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <h2 id="blog-preview-heading" className="section-heading" style={{ marginBottom: 0 }}>
              Latest from Our Blog
            </h2>
            <Link
              href="/blog"
              style={{ fontSize: 14, fontWeight: 600, color: "var(--text-secondary)", textDecoration: "none" }}
            >
              View All →
            </Link>
          </div>
          <div className="home-blog-preview-grid">
            <BlogCard post={BLOG_POSTS[0]} />
            <BlogCard post={BLOG_POSTS[1]} />
            <BlogCard post={BLOG_POSTS[2]} />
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
            <p style={{ marginBottom: 16 }}>
              All coupon codes listed here are manually verified and work on both the Physics Wallah App and the official website. Instead of paying the full course fee, apply the latest PW referral and promo codes during checkout and enjoy affordable, high-quality education from India's leading ed-tech platform.
            </p>

            <h3 style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginTop: 24, marginBottom: 12 }}>
              How to Apply a PW Coupon Code in 2026
            </h3>
            <p style={{ marginBottom: 12 }}>
              Applying a Physics Wallah coupon code is simple and takes only a few minutes. Follow these easy steps to activate your discount and get the best price on your favorite PW course or batch.
            </p>
            <ol style={{ paddingLeft: 20, marginBottom: 16, display: "flex", flexDirection: "column", gap: "8px" }}>
              <li>Open the official <strong>Physics Wallah app</strong> or visit the official <strong>pw.live</strong> website.</li>
              <li>Browse and select your preferred course or batch, such as NEET, JEE, UPSC, SSC, Banking, GATE, CA, CS, or CUET preparation programs.</li>
              <li>Click on the <strong>"Buy Now"</strong> or <strong>"Enroll Now"</strong> button to continue to the checkout page.</li>
              <li>On the payment screen, locate the <strong>"Apply Coupon"</strong> or <strong>"Have a Coupon Code?"</strong> section.</li>
              <li>Copy a verified PW promo code such as <strong>5346BHAN</strong> from our website.</li>
              <li>Paste the coupon code into the discount box and click on the <strong>"Apply"</strong> button.</li>
              <li>Once the coupon is successfully applied, the discounted amount will automatically appear in the final course price.</li>
              <li>Complete the payment process and enjoy instant savings on your Physics Wallah course enrollment.</li>
            </ol>

            <h3 style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginTop: 24, marginBottom: 12 }}>
              Valid Offers for NEET, JEE, and UPSC Aspirants
            </h3>
            <p style={{ marginBottom: 16 }}>
              Our comprehensive list covers every major stream for the academic year 2026. Aspirants targeting NEET and JEE can slash their batch fees significantly by applying the code <strong>5346BHAN</strong>. Whether you are aiming for engineering through Lakshya JEE and Arjuna JEE, or preparing for medical entrance with Lakshya NEET and Arjuna NEET, this universal code ensures you never pay full price. We also provide high-value savings for UPSC and State PCS aspirants, making India's best administrative preparation more affordable.
            </p>

            <h3 style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginTop: 24, marginBottom: 12 }}>
              Discounts on GATE, CSIR NET, UGC NET, and IIT JAM
            </h3>
            <p style={{ marginBottom: 16 }}>
              For students focusing on higher education and technical careers, we offer verified codes. Use <strong>5346BHAN</strong> for GATE preparation to unlock massive savings. Additionally, the code works perfectly for CSIR NET, UGC NET, and IIT JAM, helping you start your journey toward a professorship or research career with a huge financial advantage.
            </p>

            <h3 style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginTop: 24, marginBottom: 12 }}>
              Offers for MBA, Law, CA, and CS Students
            </h3>
            <p style={{ marginBottom: 16 }}>
              Physics Wallah is now a leader in professional courses. Use the ambassador code to get the highest discount on MBA, CAT, GMAT, and IPMAT batches. Law aspirants preparing for CLAT can also reduce their enrollment fees. For commerce students pursuing CA and CS, the code <strong>5346BHAN</strong> provides an instant price drop, ensuring you get the best ROI on your education.
            </p>

            <h3 style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginTop: 24, marginBottom: 12 }}>
              Savings on School, Govt Exams, and PW Store
            </h3>
            <p style={{ marginBottom: 16 }}>
              Don't pay full price for government job preparation. Use our special PW Coupon Code for Banking, SSC, Railways, Teaching, NDA, and All Govt Exams. We also cover specialized technical roles, including AE/JE, JAIIB, CAIIB, and Judiciary exams. Furthermore, if you are purchasing study materials, books, or modules at the PW Store, or looking for offline admissions at PW Vidyapeeth, you can leverage our codes to grab substantial rebates on center fees and materials.
            </p>

            <h3 style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginTop: 24, marginBottom: 12 }}>
              PW Coupon Code Discount Structure
            </h3>
            <p style={{ marginBottom: 12 }}>
              The code <strong>5346BHAN</strong> works on a tiered discount model. The more expensive your course, the more you save. Here is the exact discount structure:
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

            <h3 style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginTop: 24, marginBottom: 12 }}>
              Why Trust Us?
            </h3>
            <p>
              As India's #1 PW Campus Ambassador and a student at IIT Patna, my goal is to ensure nobody overpays for their education. The codes provided here—like <strong>5346BHAN</strong>—are 100% verified, updated daily, and sourced directly from Physics Wallah. Just pick the course that aligns with your goals, apply the code, and focus entirely on your studies.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
