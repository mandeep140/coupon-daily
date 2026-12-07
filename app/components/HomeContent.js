import Link from "next/link";
import FaqAccordion from "./FaqAccordion";
import CopyCouponButton from "./CopyCouponButton";
import { getSiteData } from "../../lib/siteData";
import { formatDate } from "../../lib/formatDate";
import ReviewCard from "./ReviewCard";
import BatchCard from "./BatchCard";
import BlogCard from "./BlogCard";
import Image from "next/image";
import FreshnessBar from "./FreshnessBar";
import CouponHistoryWidget from "./CouponHistoryWidget";
import EditorialInsightsBox from "./EditorialInsightsBox";
import ReviewCollectionCTA from "./ReviewCollectionCTA";
import SavingsCalculator from "./SavingsCalculator";
import BatchFinderWizard from "./BatchFinderWizard";




const BLOG_POSTS = [
  {
    slug: "pw-upcoming-sales-events-calendar-2027",
    href: "/blog/pw-upcoming-sales-events-calendar-2027",
    tag: "2027 Sale Calendar",
    title: "PW Upcoming Sales & Events 2027: Year-End Sale, Republic Day & Vishwas Diwas Guide",
    excerpt: "Complete Physics Wallah upcoming sales and events calendar from December 2026 through 2027. Dates and coupon stacking strategy for Year-End Sale, Republic Day Offer, and Vishwas Diwas 2027.",
    date: "December 7, 2026",
    readTime: "6 min read",
  },
  {
    slug: "pw-board-exam-crash-course-jee-neet-reality-check-2027",
    href: "/blog/pw-board-exam-crash-course-jee-neet-reality-check-2027",
    tag: "Dec 2026 - Jan 2027",
    title: "PW Board Revision, JEE Session 1 & NEET Reality Check Batches: Fees & Coupon Code",
    excerpt: "Guide to Physics Wallah December-January crash courses: Class 10 & 12 Board fast-track revision, GATE Rank Improvement, and JEE/NEET Reality Check test series with SCN2027.",
    date: "December 7, 2026",
    readTime: "6 min read",
  },
  {
    slug: "pw-ssc-banking-railway-mahapack-coupon-code-comparison",
    href: "/blog/pw-ssc-banking-railway-mahapack-coupon-code-comparison",
    tag: "Govt Exam Mahapack",
    title: "PW SSC Mahapack vs Banking Mahapack vs Railway Mahapack: Comparison & Coupon Code",
    excerpt: "Compare PW SSC Mahapack, Bank Mahapack, and Railway Mahapack side by side with exams covered, pricing, and verified PW Mahapack coupon code.",
    date: "December 1, 2026",
    readTime: "7 min read",
  },
  {
    slug: "pw-gyan-utsav-diwali-mela-2026-neet-offers",
    href: "/blog/pw-gyan-utsav-diwali-mela-2026-neet-offers",
    tag: "Diwali Mela 2026",
    title: "PW Gyan Utsav × Diwali Mela 2026: Official NEET Batch Prices Out (₹11 to ₹999+) & Stacking Guide",
    excerpt: "Physics Wallah Diwali Mela NEET Offers revealed for 28–31 October 2026. Lakshya NEET at ₹999, Arjuna at ₹1,999, Yakeen at ₹2,499, ₹11 revision kits & ₹101 star faculty modules plus ambassador coupon stacking.",
    date: "October 27, 2026",
    readTime: "6 min read",
  },
  {
    slug: "pw-gandhi-jayanti-offer-2026-coupon-code",
    href: "/blog/pw-gandhi-jayanti-offer-2026-coupon-code",
    tag: "Festive Flash Sale",
    title: "PW Gandhi Jayanti Offer 2026 – 2nd October Batch Discounts, Coupon Codes & Stacking Guide",
    excerpt: "Physics Wallah Gandhi Jayanti 2026 special offer breakdown (October 1–5). Up to ₹5000 off on JEE 2027, NEET 2027, GATE, UPSC & Foundation batches. How to stack ambassador coupon codes and SAY100 for maximum double discount.",
    date: "October 1, 2026",
    readTime: "5 min read",
  },
  {
    slug: "pw-diwali-sale-2026-coupon-code-offers",
    href: "/blog/pw-diwali-sale-2026-coupon-code-offers",
    tag: "Festive Sale 2026",
    title: "PW Diwali Sale 2026 – Dates, Offers, Coupon Code Stacking & Batch Discounts",
    excerpt: "Complete guide to the Physics Wallah Diwali Sale 2026. Expected dates, batch price drops on JEE 2027, NEET 2027, GATE, UPSC & SSC batches, plus how to stack ambassador coupon codes & SAY100 for maximum savings.",
    date: "September 24, 2026",
    readTime: "6 min read",
  },
  {
    slug: "pw-prayas-batch-coupon-code-2027-dropper",
    href: "/blog/pw-prayas-batch-coupon-code-2027-dropper",
    tag: "Dropper Batch",
    title: "PW Prayas Coupon Code 2027 – Dropper Batch Discount (JEE & NEET)",
    excerpt: "Get verified PW Prayas coupon code for 2027 dropper batches. Save ₹500 instantly on Prayas JEE 1.0, 2.0, 3.0 and Prayas/Yakeen NEET on pw.live using verified ambassador codes and SAY100.",
    date: "September 24, 2026",
    readTime: "5 min read",
  },
  {
    slug: "pw-coupon-code-1000-off-maximum-discount-guide",
    href: "/blog/pw-coupon-code-1000-off-maximum-discount-guide",
    tag: "Truth & Savings",
    title: "PW Coupon Code 1000 OFF – How to Get Maximum Discount on Physics Wallah",
    excerpt: "Is there a PW coupon code for ₹1000 off? Transparent guide by Priyanshu (Official PW Campus Ambassador, IIT Patna). Learn how tiered discounts (₹150–₹5000), sale stacking, and PWSAT scholarships combine for ₹1000+ savings.",
    date: "September 24, 2026",
    readTime: "6 min read",
  },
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
    excerpt: "Complete PW sale calendar for 2026 with discount stacking strategy to combine sale prices with the current ambassador coupon code for maximum savings.",
    date: "August 1, 2026",
    readTime: "7 min read",
  },
  {
    slug: "pw-independence-day-sale-august-2026",
    href: "/blog/pw-independence-day-sale-august-2026",
    tag: "Sale Recap",
    title: "PW Independence Day Sale August 2026 – Recap & What's Next (Diwali Sale)",
    excerpt: "PW Independence Day Sale ran August 13–15, 2026. Read the recap: which batches were discounted, how stacking with the ambassador coupon code worked, and what to expect from the Diwali Sale 2026.",
    date: "August 17, 2026",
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
    excerpt: "Detailed comparison of PW's three main batch types — target audience, pace, pricing, and how to save on each using the ambassador coupon code.",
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
  {
    slug: "pw-store-coupon-code-2026",
    href: "/blog/pw-store-coupon-code-2026",
    tag: "Store Guide",
    title: "PW Store Coupon Code 2026 – Save on Books, Study Kits & Stationery",
    excerpt: "Complete guide to saving at the PW Store — the current active store code, which products it works on, step-by-step checkout instructions, and the best sale windows to order physical books and kits.",
    date: "August 17, 2026",
    readTime: "7 min read",
  },
];

function getFaqData(code, lastVerified) {
  return [
    {
      q: "How do I use a PW coupon code during checkout?",
      a: `The current verified ambassador code is ${code}. Copy the code, open the PW app or visit pw.live, select your batch, click Buy Now, locate the Apply Coupon field on the payment screen, paste the code, and click Apply. The discount applies instantly.`,
    },
    {
      q: "Are these PW coupon codes regularly verified and active?",
      a: `Yes. The code ${code} is verified active (last checked ${lastVerified.slice(0, 10)}) by Priyanshu Shekhar, an official PW Campus Ambassador from IIT Patna. Codes are usage-capped and replaced with a new one the same day they are retired.`,
    },
    {
      q: "How much discount does the PW coupon code give?",
      a: "The code operates on a tiered discount: ₹150 off on orders below ₹1,999 · ₹200 off on orders above ₹1,999 · ₹300 off on orders above ₹2,999 · ₹500 off on orders above ₹4,999. Premium long-term batches can save up to ₹5,000.",
    },
    {
      q: "Does the PW coupon code stack with active sale discounts?",
      a: "Yes. The ambassador code stacks on top of sale discounts. During events like the Guru Purnima Sale (ended August 3, 2026) and the Independence Day Sale (August 13–15, 2026), the ambassador code gave additional savings on top of the already-discounted price. During the Guru Purnima Sale, UPSC students saved ₹1,000 total by stacking. The next major sale window is Diwali 2026 (October–November).",
    },
    {
      q: "Does the code work for both JEE and NEET?",
      a: `Yes. The code ${code} is a universal code covering JEE (Lakshya, Arjuna, Prayas), NEET (Lakshya, Arjuna, Yakeen), GATE Wallah, PW OnlyIAS UPSC, SSC Wallah, Banking Wallah, Foundation, CA Wallah, MBA Wallah, PW Skills, and Vidyapeeth offline centers. Additionally, SAY100 is an active category-specific coupon code valid for JEE, NEET, and Foundation batches.`,
    },
    {
      q: "Why is my PW coupon code showing as invalid?",
      a: "Common causes: (1) Extra space before/after the code when pasting — the field is space-sensitive. (2) PW app not updated to latest version. (3) PW wallet credits applied before the code — remove wallet credits, apply code first, then re-add wallet balance. (4) Code applied on browse screen instead of checkout — must be applied on the payment summary screen after clicking Buy Now. (5) The code may have hit its usage cap and been replaced — check this page for the current one.",
    },
    {
      q: "How can I contact the ambassador directly?",
      a: "Message Priyanshu Shekhar on WhatsApp using the link on this page. He personally helps students choose between batches and resolves code-related issues. As an official PW Campus Ambassador and a student at IIT Patna, he typically responds within a few hours.",
    },
  ];
}

function getExamCategories(code) {
  return [
    {
      title: "JEE Main & Advanced",
      description: "Arjuna JEE, Lakshya JEE, Prayas JEE Droppers, and Infinity Plans.",
      discount: "Save up to Rs. 500",
      code,
      altCode: "SAY100",
      link: "/pw-jee-coupon-code",
    },
    {
      title: "NEET UG Medical",
      description: "Arjuna NEET, Lakshya NEET, Yakeen NEET 3.0 Droppers, and Real Test Series.",
      discount: "Save up to Rs. 500",
      code,
      altCode: "SAY100",
      link: "/pw-neet-coupon-code",
    },
    {
      title: "GATE & Engineering",
      description: "Parakram GATE 2027, Shreshtha GATE 2028, CS, IT, ME, EC, EE, and CE streams.",
      discount: "Save up to Rs. 1,000",
      code,
      link: "/pw-gate-coupon-code",
    },
    {
      title: "UPSC CSE & State PCS",
      description: "PW OnlyIAS Sankalp, Prahar, and Optional Foundation batches.",
      discount: "Save up to Rs. 1,000",
      code,
      link: "/pw-upsc-coupon-code",
    },
    {
      title: "SSC, Banking & Govt Exams",
      description: "SSC CGL Super Batch, Banking Mahapack, Railways, and Teaching exams.",
      discount: "Save up to Rs. 300",
      code,
      link: "/pw-ssc-coupon-code",
    },
    {
      title: "PW Vidyapeeth Offline",
      description: "Kota, Patna, Delhi, Lucknow, and Jaipur offline classroom programs.",
      discount: "Scholarship & Concessions",
      code,
      link: "/pw-vidyapeeth-coupon-code",
    },
    {
      title: "PW Test Series (RTS & MIP)",
      description: "Real Test Series (RTS), VP MIP, GATE, NEET, JEE, and UPSC mock test series.",
      discount: "Special Discount",
      code: "SCN2027",
      link: "/pw-test-series-coupon-code",
    },
  ];
}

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
        section="hero-universal"
        className="hero-coupon-btn"
      />
    </div>
  );
}

export default async function HomeContent({ data: propData }) {
  const data = propData || (await getSiteData());
  const { coupons, batches, reviews, ambassador, couponHistory, editorialMeta } = data;
  const FAQ_DATA = getFaqData(data.codes.universal, data.couponCodes.primary.lastVerified);
  const EXAM_CATEGORIES = getExamCategories(data.codes.universal);
  return (
    <div style={{ paddingBottom: 80 }}>
      {/* Hero Section */}
      <section className="hero-section" aria-label="Hero section">
        <div className="container">

          <div className="hero-top">
            <div className="hero-badge-strip">
              <span className="hero-badge">Official PW Campus Ambassador</span>
              <span className="hero-badge">IIT Patna</span>
              <span className="hero-badge">Regularly Updated</span>
              <span className="hero-badge">Regularly Verified</span>
            </div>

            <h1 className="hero-h1">
              PW Coupon Code 2026 – Verified Physics Wallah Codes &amp; Ambassador Discounts
            </h1>
            <div aria-label="Latest PW coupon codes">
              {coupons.filter((c) => c.category === "all").map((coupon) => (
                <HeroCouponCard key={coupon.id} coupon={coupon} />
              ))}
            </div>

            <div style={{ marginTop: 24 }}>
              <div style={{ display: "inline-block", fontSize: 12, fontWeight: 700, color: "var(--pw-blue)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8, padding: "4px 8px", background: "rgba(90, 75, 218, 0.1)", borderRadius: 4 }}>
                For PW Store (Books & Kits)
              </div>
              <div className="hero-coupon-card">
                <div className="hero-coupon-left">
                  <div className="hero-coupon-code">{data.codes.store}</div>
                  <div className="hero-coupon-discount">₹200 OFF</div>
                  <div className="hero-coupon-desc">Use at store.pw.live on physical books, DPP modules & stationery</div>
                </div>
                <CopyCouponButton
                  couponCode={data.codes.store}
                  id="hero-store-copy-code"
                  section="hero-store"
                  className="hero-coupon-btn"
                />
              </div>
              <div style={{ marginTop: 8, paddingTop: 8, borderTop: "1px solid var(--border)" }}>
                <span style={{ fontWeight: 600, color: "var(--text-primary)" }}>PW Store (store.pw.live):</span>{" "}
                Use code <strong style={{ color: "var(--pw-blue)" }}>{data.codes.store}</strong> to get ₹200 off on books, study kits & stationery.{" "}
                <Link href="/pw-store-coupon-code" style={{ color: "var(--pw-blue)", fontWeight: 600 }}>View PW Store Coupon →</Link>
              </div>
            </div>

            <div style={{ marginTop: 16 }}>
              <div style={{ display: "inline-block", fontSize: 12, fontWeight: 700, color: "#16a34a", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8, padding: "4px 8px", background: "rgba(22, 163, 74, 0.1)", borderRadius: 4 }}>
                For JEE, NEET &amp; Foundation Batches
              </div>
              <div className="hero-coupon-card">
                <div className="hero-coupon-left">
                  <div className="hero-coupon-code">{data.codes.jee}</div>
                  <div className="hero-coupon-discount">Special Discount</div>
                  <div className="hero-coupon-desc">Valid on Arjuna, Lakshya, Yakeen NEET 2.0 &amp; Class 6–10 Foundation batches</div>
                </div>
                <CopyCouponButton
                  couponCode={data.codes.jee}
                  id="hero-say100-copy-code"
                  section="hero-jee-neet"
                  className="hero-coupon-btn"
                />
              </div>
              <div style={{ marginTop: 8, paddingTop: 8, borderTop: "1px solid var(--border)" }}>
                <span style={{ fontWeight: 600, color: "var(--text-primary)" }}>JEE, NEET &amp; Foundation:</span>{" "}
                Use code <strong style={{ color: "#16a34a" }}>{data.codes.jee}</strong> for exclusive savings on JEE, NEET and Foundation courses.{" "}
                <Link href="/blog/pw-say100-coupon-code-jee-neet-foundation" style={{ color: "#16a34a", fontWeight: 600 }}>Read JEE/NEET Code Guide →</Link>
              </div>
            </div>

            <div style={{ marginTop: 16 }}>
              <div style={{ display: "inline-block", fontSize: 12, fontWeight: 700, color: "#d97706", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8, padding: "4px 8px", background: "rgba(217, 119, 6, 0.1)", borderRadius: 4 }}>
                Test Series Coupon Code
              </div>
              <div className="hero-coupon-card">
                <div className="hero-coupon-left">
                  <div className="hero-coupon-code">{data.codes.testSeries || "SCN2027"}</div>
                  <div className="hero-coupon-discount">Special Discount</div>
                  <div className="hero-coupon-desc">Valid on PW Real Test Series (RTS), VP MIP, GATE, NEET, JEE &amp; UPSC test series</div>
                </div>
                <CopyCouponButton
                  couponCode={data.codes.testSeries || "SCN2027"}
                  id="hero-testseries-copy-code"
                  section="hero-test-series"
                  className="hero-coupon-btn"
                />
              </div>
              <div style={{ marginTop: 8, paddingTop: 8, borderTop: "1px solid var(--border)" }}>
                <span style={{ fontWeight: 600, color: "var(--text-primary)" }}>Test Series:</span>{" "}
                Use code <strong style={{ color: "#d97706" }}>{data.codes.testSeries || "SCN2027"}</strong> for discount on all offline and online PW test series.{" "}
                <Link href="/pw-test-series-coupon-code" style={{ color: "#d97706", fontWeight: 600 }}>View PW Test Series Coupon Guide →</Link>
              </div>
            </div>
            <p className="hero-subtext" style={{ marginTop: "32px" }}>
              Looking for the latest, verified PW Coupon Code for 2026 to save on your online coaching fees? You are in the right place. We provide authentic, daily-tested Physics Wallah promo codes issued directly through PW&apos;s official Campus Ambassador program.
            </p>
            <p className="hero-subtext" style={{ marginTop: "12px" }}>
              Whether you are preparing for competitive examinations such as JEE Main, JEE Advanced, NEET UG, UPSC CSE, GATE, SSC CGL, Banking, CUET, or CAT, applying the official ambassador code unlocks instant fee reductions across pw.live and the PW mobile application. For batch-specific discount eligibility and redemption steps, visit our dedicated <Link href="/pw-coupon-code" style={{ color: "var(--pw-blue)", fontWeight: 600 }}>PW coupon code directory</Link>.
            </p>
          </div>

          {/* Freshness Bar
          <section style={{ padding: "16px 0 0" }} aria-label="Content verification details">
            <div className="container">
              <FreshnessBar
                publishedDate="January 2026"
                lastUpdated={formatDate(data.couponCodes.primary.lastVerified)}
                lastVerified={formatDate(data.couponCodes.primary.lastVerified)}
                author={editorialMeta.author}
                authorTitle={editorialMeta.authorTitle}
                reviewer={editorialMeta.reviewer}
                nextVerification={editorialMeta.nextVerification}
                verificationFrequency={editorialMeta.verificationFrequency}
              />
            </div>
          </section> */}

          {/* Key Takeaways & Instant Verification Panel */}
          <div className="pw-coupon-verification-box" style={{ marginTop: 24 }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
              <span style={{ fontWeight: 600, color: "var(--pw-blue)", fontSize: "15px" }}>Verified Active Codes</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "4px", color: "var(--text-secondary)", fontSize: "13px", lineHeight: 1.5 }}>
              <div>All codes listed above are tested and working across all PW platforms.</div>
            </div>
          </div>

          <div className="hero-cta-row">
            <Link href="/coupons" id="hero-view-all" className="btn-primary">
              Browse All Verified Physics Wallah Coupons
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
        </div>
      </section>

      {/* Trust Strip */}
      <section className="section section-border" aria-label="Trust indicators">
        <div className="container">
          <div className="trust-strip">
            {[
              "Official PW Campus Ambassador",
              "Student of IIT Patna",
              "Regularly Tested & Updated",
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
                  Read Priyanshu&apos;s Official Biography and PW Ambassador Story →
                </Link>
                <a
                  href={ambassador.social.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp"
                  style={{ fontSize: 13 }}
                >
                  Chat with the Ambassador on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Diwali Sale 2026 — Next Major Sale */}
      <section className="section section-border" aria-labelledby="sale-alert-heading">
        <div className="container">
          <div className="sale-alert-section">
            <div className="sale-alert-badge">NEXT MAJOR SALE — DIWALI 2026</div>
            <h2 id="sale-alert-heading" className="sale-alert-title">
              PW Diwali Sale 2026 — Up to ₹1,000 Off on All Exam Batches (Expected Oct–Nov)
            </h2>
            <p style={{ fontSize: 14, color: "var(--text-secondary)", marginBottom: 18, lineHeight: 1.6 }}>
              The PW Independence Day Sale (August 13–15, 2026) has concluded. The next major discount event on Physics Wallah is the <strong>Diwali Sale</strong>, expected in October–November 2026. Based on past years, this is one of the deepest discount windows of the year — covering every exam category with ₹300 to ₹1,000 off on long-term batches. Until then, the PW coupon code <strong>{data.codes.universal}</strong> gives you ₹150–₹500 off immediately at checkout — no sale required.
            </p>

            {/* What to expect */}
            <div className="sale-category">
              <div className="sale-category-header">
                <span className="sale-category-icon">JEE</span>
                <div>
                  <span className="sale-category-title">JEE, NEET, GATE and UPSC Batches</span>
                  <span className="sale-category-discount">₹500–₹1,000 OFF expected during Diwali</span>
                </div>
              </div>
              <ul className="batch-tags-grid" role="list">
                <li className="batch-tag">Arjuna JEE 2027</li>
                <li className="batch-tag">Lakshya JEE 3.0 2027</li>
                <li className="batch-tag">Arjuna NEET 3.0 2027</li>
                <li className="batch-tag">Yakeen NEET 3.0 2027</li>
                <li className="batch-tag">Parakram 2.0 GATE 2027</li>
                <li className="batch-tag">OnlyIAS UPSC Batches</li>
              </ul>
            </div>

            <div className="sale-category">
              <div className="sale-category-header">
                <span className="sale-category-icon">SSC</span>
                <div>
                  <span className="sale-category-title">SSC, Banking, Foundation and PW Skills</span>
                  <span className="sale-category-discount">₹150–₹500 OFF expected during Diwali</span>
                </div>
              </div>
              <ul className="batch-tags-grid" role="list">
                <li className="batch-tag">SSC CGL Super Batch</li>
                <li className="batch-tag">Banking Mahapack</li>
                <li className="batch-tag">Foundation Class 6–10</li>
                <li className="batch-tag">PW Skills Coding</li>
                <li className="batch-tag">CA Wallah Foundation</li>
                <li className="batch-tag">MBA Wallah CAT 2026</li>
              </ul>
            </div>

            <div className="sale-alert-tip" style={{ marginTop: 16 }}>
              Don&apos;t wait for the sale to start saving. The PW coupon code <strong>{data.codes.universal}</strong> gives you ₹500 off on courses priced above ₹4,999 right now — and it stacks on top of sale prices when Diwali arrives. Apply it at checkout on pw.live or the PW app.
            </div>
            <div style={{ textAlign: "center", marginTop: 16 }}>
              <Link href="/blog/pw-independence-day-sale-august-2026" style={{ fontSize: 14, fontWeight: 700, color: "var(--pw-yellow-hover)", textDecoration: "none" }}>
                Read the PW Independence Day Sale Recap →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Sales & Events (Dec 2026 - Mar 2027) */}
      <section className="section section-border" aria-labelledby="upcoming-sales-heading">
        <div className="container">
          <div className="new-launch-section">
            <div className="new-launch-badge">UPCOMING PW SALES &amp; EVENTS</div>
            <h2 id="upcoming-sales-heading" className="new-launch-title">
              Upcoming Physics Wallah Sales &amp; Events (Dec 2026 - Mar 2027)
            </h2>
            <p style={{ fontSize: 14, color: "var(--text-secondary)", marginBottom: 18, lineHeight: 1.6 }}>
              Track the next major PW discount windows, Board and JEE/NEET crash courses, and flagship 2027-2028 batch launches. Ambassador code <strong>{data.codes.universal}</strong> works year-round and stacks on top of sale pricing.
            </p>

            <div className="new-launch-grid">
              {(data.upcomingOffers || []).map((offer, idx) => (
                <div key={idx} className="new-launch-card">
                  <div className="new-launch-card-badge">{offer.status}</div>
                  <div className="new-launch-card-name">{offer.event}</div>
                  <div className="new-launch-card-discount">{offer.expectedDate}</div>
                  <div className="new-launch-card-details">
                    <strong>What to Expect:</strong> {offer.historicalPattern}
                    <br />
                    <br />
                    <strong>Savings Tip:</strong> {offer.tip}
                  </div>
                  <div className="new-launch-card-code">
                    Code: {data.codes.universal} (Courses) | {data.codes.testSeries || "SCN2027"} (Test Series)
                  </div>
                </div>
              ))}
            </div>

            <div className="new-launch-tip">
              Planning for the next full academic session? Check our dedicated{" "}
              <Link href="/pw-vishwas-diwas-coupon-code" style={{ color: "var(--pw-blue)", fontWeight: 700 }}>
                PW Vishwas Diwas 2027 Guide
              </Link>{" "}
              or read the{" "}
              <Link href="/blog/pw-upcoming-sales-events-calendar-2027" style={{ color: "var(--pw-blue)", fontWeight: 700 }}>
                Full 2027 PW Sale Calendar
              </Link>.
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
                Ambassador codes like <strong>{data.codes.universal}</strong> are issued directly by Physics Wallah through its official campus ambassador program. They tend to stay active much longer than random promo codes you find on the internet, and they work across every batch on pw.live and the PW app. Just paste the code at checkout to get your discount applied instantly.
              </div>
            </div>
            <div className="tip-card">
              <div className="tip-card-number">Tip 2</div>
              <div className="tip-card-title">Stack Sale Discounts with a Coupon Code</div>
              <div className="tip-card-desc">
                PW runs major discount events across the academic year: the Year-End / New Year Sale (late December), Republic Day Offer (late January), Vishwas Diwas (late February to March), Guru Purnima Sale (July), and Diwali Sale (Oct-Nov). During these events, PW coupon code <strong>{data.codes.universal}</strong> stacks on top of reduced sale prices for maximum savings, and works year-round between sales for ₹150 to ₹500 off.
              </div>
            </div>
            <div className="tip-card">
              <div className="tip-card-number">Tip 3</div>
              <div className="tip-card-title">Take the PWSAT or CTSE Scholarship Test</div>
              <div className="tip-card-desc">
                This is the single most effective way to reduce fees for Vidyapeeth offline centers and premium online batches. Physics Wallah conducts the PWSAT (Physics Wallah Scholarship Admission Test) regularly for Classes 7-12 and droppers. Based on your score, you can receive up to a <strong>90% scholarship</strong> on your course fees. Registration is free via the PW app.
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

      {/* PW Store Section */}
      <section className="section section-border" aria-labelledby="pw-store-heading">
        <div className="container">
          <h2 id="pw-store-heading" className="section-heading">
            PW Store Coupon Code – Save on Books, Study Kits &amp; Stationery
          </h2>
          <p style={{ fontSize: 15, color: "var(--text-secondary)", marginBottom: 20, marginTop: -8, lineHeight: 1.7 }}>
            Beyond online batches, Physics Wallah runs an official store at{" "}
            <strong>store.pw.live</strong> for physical study materials — printed DPP modules,
            welcome kits, NCERT-aligned books, stationery, desk accessories, and branded
            merchandise. Use coupon code <strong>{data.codes.store}</strong> at checkout to get ₹200 off
            on eligible orders.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 16, marginBottom: 24 }}>
            {[
              { title: "Books & DPP Modules", desc: "Printed JEE, NEET, UPSC, SSC, and CBSE books authored by PW faculty.", link: "/pw-jee-coupon-code" },
              { title: "Welcome Kits", desc: "BASE Kit, Combo Batch Kit, UDAAN Kit — dispatched on batch enrolment or ordered directly.", link: "/pw-neet-coupon-code" },
              { title: "Stationery & Gear", desc: "Gel pens, highlighters, notebooks, study lamps, desk organizers, and anti-blue light glasses.", link: "/pw-gate-coupon-code" },
              { title: "Branded Merchandise", desc: "PW T-shirts, pride caps, backpacks, and insulated water bottles.", link: "/pw-upsc-coupon-code" },
            ].map((item, i) => (
              <div key={i} style={{ border: "1px solid var(--border)", borderRadius: 12, padding: 16, background: "var(--bg-white)", display: "flex", flexDirection: "column" }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: "var(--text-primary)", marginBottom: 6 }}>{item.title}</div>
                <div style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.5, flexGrow: 1 }}>{item.desc}</div>
                <Link href={item.link} style={{ marginTop: 10, fontSize: 12, fontWeight: 600, color: "var(--pw-blue)", textDecoration: "none" }}>Online batch coupon →</Link>
              </div>
            ))}
          </div>

          <div className="hero-coupon-card" style={{ marginBottom: 20 }}>
            <div className="hero-coupon-left">
              <div className="hero-coupon-code">{data.codes.store}</div>
              <div className="hero-coupon-discount">₹200 OFF</div>
              <div className="hero-coupon-desc">PW Store coupon — use at store.pw.live on books, kits &amp; stationery</div>
            </div>
            <CopyCouponButton
              couponCode={data.codes.store}
              id="home-store-copy-code"
              className="hero-coupon-btn"
            />
          </div>

          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Link href="/pw-store-coupon-code" id="home-store-page-link" className="btn-primary" style={{ display: "inline-block" }}>
              View All PW Store Details →
            </Link>
            <Link href="/blog/pw-store-coupon-code-2026" className="btn-secondary" style={{ display: "inline-block" }}>
              Read the Full Store Guide
            </Link>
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
          <h2 id="reviews-heading" className="section-heading">Student Feedback</h2>
          <p style={{ fontSize: 14, color: "var(--text-secondary)", marginBottom: 20, marginTop: -8 }}>
            Feedback from students who used Priyanshu&apos;s active PW coupon code
          </p>
          {reviews.length > 0 && (
            <div className="review-grid">
              {reviews.slice(0, 4).map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
          )}
          <div style={{ marginTop: reviews.length > 0 ? 20 : 0 }}>
            <ReviewCollectionCTA />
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
              All promo codes listed on CouponDaily are manually verified and updated whenever a code changes. Instead of paying full standard course fees, applying the campus ambassador code <strong>{data.codes.universal}</strong> during checkout ensures you secure the lowest possible enrollment price on pw.live and the Physics Wallah mobile app.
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
              <li>Copy the verified ambassador code <strong>{data.codes.universal}</strong> from this site.</li>
              <li>Paste <strong>{data.codes.universal}</strong> into the text field and click <strong>Apply</strong>.</li>
              <li>Verify that the discount is deducted from your total fee before completing the payment via UPI, card, or net banking.</li>
            </ol>

            <h3 style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginTop: 24, marginBottom: 12 }}>
              Valid Offers for NEET, JEE Main, JEE Advanced, and UPSC Aspirants
            </h3>
            <p style={{ marginBottom: 16 }}>
              Our verified code repository covers every major academic stream for the 2026-2027 session. Engineering aspirants preparing for JEE Main and Advanced through Arjuna JEE (Class 11), Lakshya JEE (Class 12), or Prayas JEE (Droppers) can slash their batch fees by entering <strong>{data.codes.universal}</strong>. Medical aspirants targeting NEET UG through Arjuna NEET, Lakshya NEET, or Yakeen NEET 3.0 receive identical fee concessions. Furthermore, aspirants pursuing UPSC CSE through PW OnlyIAS Sankalp or Prahar batches can save up to Rs. 1,000 per enrollment.
            </p>

            <h3 style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginTop: 24, marginBottom: 12 }}>
              Discounts on GATE, CSIR NET, UGC NET, and IIT JAM
            </h3>
            <p style={{ marginBottom: 16 }}>
              For engineering graduates and science scholars, PW offers technical preparation under GATE Wallah and CSIR NET divisions. Applying <strong>{data.codes.universal}</strong> when purchasing GATE Parakram or Shreshtha programs unlocks savings between Rs. 500 and Rs. 1,000. Similar discounts apply to UGC NET, IIT JAM, and CUET PG courses.
            </p>

            <h3 style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginTop: 24, marginBottom: 12 }}>
              Offers for MBA, Law, CA, CS, and Professional Courses
            </h3>
            <p style={{ marginBottom: 16 }}>
              Commerce and management students can utilize <strong>{data.codes.universal}</strong> to access price reductions on MBA Fastrack (CAT + OMETs), CLAT law entrance programs, and CA/CS foundation and intermediate batches.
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
              The ambassador code <strong>{data.codes.universal}</strong> operates under a tiered discount framework. The table below details the savings breakdown by order tier:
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
              If you encounter an &ldquo;Invalid Coupon Code&rdquo; error or notice that no discount is subtracted during checkout on the PW App or website, follow these troubleshooting steps:
            </p>
            <ul style={{ paddingLeft: 20, marginBottom: 16, display: "flex", flexDirection: "column", gap: "8px" }}>
              <li><strong>Check Character Formatting:</strong> Ensure there are no leading or trailing spaces. Copying <strong>{data.codes.universal}</strong> directly from this site eliminates typos.</li>
              <li><strong>Verify Batch Compatibility:</strong> Certain promotional micro-batches priced below Rs. 100 do not support additional promo codes.</li>
              <li><strong>Resolve Wallet Credit Overlays:</strong> If you are applying PW wallet cashback credits simultaneously, uncheck the wallet balance box, apply <strong>{data.codes.universal}</strong> first, and then re-select wallet balance usage.</li>
              <li><strong>Update PW App Version:</strong> Outdated app versions occasionally fail to connect to PW&apos;s discount verification server. Update your application via Google Play Store or App Store.</li>
              <li><strong>Direct Ambassador Support:</strong> If an error persists, reach out directly via WhatsApp using the link on this page for manual assistance.</li>
            </ul>

            <h3 style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginTop: 24, marginBottom: 12 }}>
              Why Trust CouponDaily?
            </h3>
            <p>
              As an official PW Campus Ambassador and an active student at IIT Patna, Priyanshu Shekhar ensures that all coupon codes published here are sourced directly from Physics Wallah and checked regularly. Students across India have used this code to reduce their learning costs. Select your course, apply the code, and focus on your exam preparation.
            </p>
          </div>
        </div>
      </section>

      {/* Top Categories Navigation */}
      <section className="section section-border" aria-labelledby="top-categories-heading">
        <div className="container">
          <h2 id="top-categories-heading" className="section-heading">Browse Physics Wallah Coupons by Exam Category</h2>
          <p style={{ fontSize: 15, color: "var(--text-secondary)", marginBottom: 24, marginTop: -8 }}>
            Looking for a discount on a specific exam preparation batch? Select your category below for verified codes, specific batch comparisons, and saving strategies.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "20px" }}>
            {[
              { title: "JEE (Main & Advanced)", desc: "Discounts on Lakshya JEE, Arjuna JEE, and Prayas batches.", href: "/pw-jee-coupon-code", badge: "Live" },
              { title: "NEET UG", desc: "Discounts on Yakeen NEET, Lakshya NEET, and Arjuna batches.", href: "/pw-neet-coupon-code", badge: "Live" },
              { title: "GATE & ESE", desc: "Discounts on Parakram, Shreshth, and Nirmaan batches for all branches.", href: "/pw-gate-coupon-code", badge: "Live" },
              { title: "UPSC CSE", desc: "Discounts on PW OnlyIAS Sankalp, Prahar, and Pinnacle batches.", href: "/pw-upsc-coupon-code", badge: "Live" },
              { title: "SSC & Govt Exams", desc: "Discounts on SSC CGL, CHSL, MTS, CPO, and SSC Mahapack.", href: "/pw-ssc-coupon-code", badge: "Live" },
              { title: "Banking (PO & Clerk)", desc: "Discounts on Bank Mahapack, IBPS PO/Clerk, and SBI PO/Clerk.", href: "/pw-banking-coupon-code", badge: "Live" },
              { title: "Railway (NTPC & RRB)", desc: "Discounts on RRB NTPC, Safar Railway Foundation, ALP, and Group D.", href: "/pw-railway-coupon-code", badge: "Live" },
              { title: "MBA (CAT & GMAT)", desc: "Discounts on MBA Core, MBA Pro, Pioneer, and GMAT Stellar.", href: "/pw-mba-coupon-code", badge: "Live" },
              { title: "CA (Foundation, Inter, Final)", desc: "Discounts on CA Foundation, Udesh Regular, and CA Final.", href: "/pw-ca-coupon-code", badge: "Live" },
              { title: "CS Executive & ACCA", desc: "Discounts on ICSI CS Sarv 2.0 and ACCA Ignite/Mahapack.", href: "/pw-cs-executive-coupon-code", badge: "Live" },
              { title: "ACCA Global", desc: "Discounts on Ignite ACCA Knowledge and Full Course Mahapack.", href: "/pw-acca-coupon-code", badge: "Live" },
              { title: "CLAT & Law", desc: "Discounts on CLAT Pro, Zenith, Rank Booster, and CLAT PG.", href: "/pw-clat-coupon-code", badge: "Live" },
              { title: "Judiciary (PCS-J)", desc: "Discounts on Judiciary Mahapack, Nav Neeti 3.0, and AIBE.", href: "/pw-judiciary-coupon-code", badge: "Live" },
              { title: "IIT JAM", desc: "Discounts on Saakaar Physics, Chemistry, Maths, and Biotech.", href: "/pw-iit-jam-coupon-code", badge: "Live" },
              { title: "UGC NET", desc: "Discounts on Mission JRF Foundation & Pro (Paper 1 & 2).", href: "/pw-ugc-net-coupon-code", badge: "Live" },
              { title: "CSIR NET", desc: "Discounts on Shodh Life, Chemical, Maths, and Physical Sciences.", href: "/pw-csir-net-coupon-code", badge: "Live" },
              { title: "BPSC (State PSC)", desc: "Discounts on Sarv Saksham 72nd & 73rd BPSC Foundation.", href: "/pw-bpsc-coupon-code", badge: "Live" },
              { title: "Test Series (RTS / MIP)", desc: "Use SCN2027 on Real Test Series, VP MIP, GATE, and NEET mocks.", href: "/pw-test-series-coupon-code", badge: "SCN2027" },
              { title: "PW Vishwas Diwas 2027", desc: "Flagship annual event offers, batch launches, and coupon stacking.", href: "/pw-vishwas-diwas-coupon-code", badge: "Event" },
              { title: "PW Vidyapeeth (Offline)", desc: "Discounts and concessions for offline centers across India.", href: "/pw-vidyapeeth-coupon-code", badge: "Live" },
              { title: "PW Skills & AI", desc: "Discounts on AI Engineer, Data Science, Full Stack, and Finance.", href: "/pw-skills-coupon-code", badge: "Live" },
            ].map((cat, i) => (
              <div key={i} style={{ border: "1px solid var(--border)", borderRadius: "12px", padding: "20px", display: "flex", flexDirection: "column", background: "var(--bg-white)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px" }}>
                  <h3 style={{ fontSize: "18px", fontWeight: "700", color: "var(--text-primary)", margin: 0 }}>{cat.title}</h3>
                  <span style={{ fontSize: "11px", fontWeight: "700", background: "var(--success-light)", color: "var(--success)", padding: "3px 8px", borderRadius: "12px", textTransform: "uppercase" }}>{cat.badge}</span>
                </div>
                <p style={{ fontSize: "14px", color: "var(--text-secondary)", marginBottom: "20px", flexGrow: 1, lineHeight: "1.5" }}>{cat.desc}</p>
                <Link href={cat.href} style={{ fontSize: "14px", fontWeight: "600", color: "var(--pw-blue)", textDecoration: "none", display: "inline-block" }}>
                  View {cat.title} Coupons →
                </Link>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "32px" }}>
            <Link href="/coupons" className="btn-primary" style={{ display: "inline-block" }}>View All Active Coupons</Link>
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
            Enter your course price below to see exactly how much you save. Discount tiers are calculated automatically — The verified code gives identical savings.
          </p>
          <SavingsCalculator examName="" />
        </div>
      </section>

      {/* Batch Finder Wizard (Complete) */}
      <section className="section section-border" aria-labelledby="batch-finder-heading">
        <div className="container">
          <h2 id="batch-finder-heading" className="section-heading">
            PW Batch Finder & Eligibility Checker
          </h2>
          <p style={{ fontSize: 14, color: "var(--text-secondary)", marginBottom: 16, marginTop: -8 }}>
            Select your target exam to find the exact batch you need and verify its eligibility for the ambassador discount.
          </p>
          <div style={{ maxWidth: "600px" }}>
            <BatchFinderWizard isMini={false} />
          </div>
        </div>
      </section>

      {/* Coupon History & Active Codes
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
      </section> */}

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
