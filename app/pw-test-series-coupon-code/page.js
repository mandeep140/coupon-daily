import Link from "next/link";
import CopyCouponButton from "../components/CopyCouponButton";
import FaqAccordion from "../components/FaqAccordion";
import ReviewCollectionCTA from "../components/ReviewCollectionCTA";
import FreshnessBar from "../components/FreshnessBar";
import { getSiteData } from "../../lib/siteData";

export async function generateMetadata() {
  const data = await getSiteData();
  const testCode = data.codes.testSeries;
  return {
    title: "PW Test Series Coupon Code 2026-2027: Save on RTS, MIP, GATE, NEET & JEE | Priyanshu",
    description: `Verified PW test series coupon code ${testCode} active for 2026 and 2027. Save on PW Real Test Series (RTS), Vidyapeeth VP MIP, GATE, NEET, JEE, UPSC, SSC and Banking test series. Verified by Priyanshu Shekhar, Official PW Campus Ambassador, IIT Patna.`,
    authors: [{ name: "Priyanshu Shekhar", url: "https://www.coupondaily.in/about" }],
    alternates: { canonical: "https://www.coupondaily.in/pw-test-series-coupon-code" },
    openGraph: {
      type: "article",
      locale: "en_IN",
      url: "https://www.coupondaily.in/pw-test-series-coupon-code",
      siteName: "CouponDaily: PW Coupon Code 2026",
      title: "PW Test Series Coupon Code 2026-2027: Extra Discount on RTS, MIP, NEET & JEE",
      description: `Use coupon code ${testCode} to get an extra discount on all Physics Wallah test series packages, including Real Test Series (RTS), VP MIP, GATE, NEET, JEE and UPSC mocks on pw.live.`,
      images: [{ url: "/priyanshu.jpg", width: 800, height: 800, alt: "Priyanshu: PW Test Series Coupon Code" }],
    },
  };
}

function buildJsonLd(data, testCode) {
  const lastVerified = data.couponCodes.primary.lastVerified;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://www.coupondaily.in/pw-test-series-coupon-code#webpage",
        url: "https://www.coupondaily.in/pw-test-series-coupon-code",
        name: "PW Test Series Coupon Code 2026: Discount on RTS, MIP, NEET, JEE & GATE Mocks",
        description: `Verified PW test series coupon code (${testCode}) for extra discounts on Physics Wallah Real Test Series, VP MIP, and exam test packages.`,
        isPartOf: { "@id": "https://www.coupondaily.in/#website" },
        author: { "@id": "https://www.coupondaily.in/#person" },
        inLanguage: "en-IN",
        datePublished: "2026-11-15",
        dateModified: lastVerified,
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.coupondaily.in/pw-test-series-coupon-code#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.coupondaily.in" },
          { "@type": "ListItem", position: 2, name: "PW Coupon Code", item: "https://www.coupondaily.in/pw-coupon-code" },
          { "@type": "ListItem", position: 3, name: "PW Test Series Coupon Code", item: "https://www.coupondaily.in/pw-test-series-coupon-code" },
        ],
      },
      {
        "@type": "HowTo",
        "@id": "https://www.coupondaily.in/pw-test-series-coupon-code#howto",
        name: `How to Apply PW Test Series Coupon Code ${testCode}`,
        description: `Step-by-step tutorial on how to use coupon code ${testCode} for Physics Wallah test series packages on pw.live and the PW app.`,
        totalTime: "PT2M",
        step: [
          {
            "@type": "HowToStep",
            position: 1,
            name: "Copy the Test Series Code",
            text: `Click the copy button for code ${testCode} on this page.`,
          },
          {
            "@type": "HowToStep",
            position: 2,
            name: "Select Your Test Series on PW",
            text: "Open the PW mobile app or visit pw.live, go to the Test Series tab, and pick your target exam (NEET, JEE, GATE, UPSC, SSC, Banking, or VP MIP).",
          },
          {
            "@type": "HowToStep",
            position: 3,
            name: "Proceed to Checkout",
            text: "Click Enroll Now or Buy Now to go to the order summary page.",
          },
          {
            "@type": "HowToStep",
            position: 4,
            name: `Enter Code ${testCode}`,
            text: `Paste ${testCode} into the Apply Coupon field and click Apply to see the discount deducted from your cart.`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.coupondaily.in/pw-test-series-coupon-code#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "What is the verified PW test series coupon code for 2026 and 2027?",
            acceptedAnswer: {
              "@type": "Answer",
              text: `The active PW test series coupon code is ${testCode}. It gives an additional discount on PW Real Test Series (RTS), Vidyapeeth MIP (Marks Improvement Program), and online mock tests for NEET, JEE, GATE, UPSC, SSC, Banking, CUET, UGC NET, NDA, and IIT JAM.`,
            },
          },
          {
            "@type": "Question",
            name: `Does code ${testCode} work on PW GATE test series?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `Yes, ${testCode} works on GATE Wallah test series for GATE 2026 and GATE 2027 across Computer Science (CS/IT), Mechanical (ME), Civil (CE), Electrical (EE), and Electronics (ECE) branches, including subject tests and full-length mock tests.`,
            },
          },
          {
            "@type": "Question",
            name: "How does the coupon code work for PW Real Test Series (RTS) for NEET and JEE?",
            acceptedAnswer: {
              "@type": "Answer",
              text: `When enrolling for the PW Real Test Series (RTS) for NEET 2026 or JEE 2026 on pw.live, enter coupon code ${testCode} in the promo box at checkout. The discount applies instantly to both the offline center package and the online test pass.`,
            },
          },
          {
            "@type": "Question",
            name: "What is the VP MIP test series coupon code?",
            acceptedAnswer: {
              "@type": "Answer",
              text: `For Vidyapeeth Marks Improvement Program (VP MIP) test series, you can apply code ${testCode} during registration on the PW app or pw.live to claim your fee reduction before confirming your offline test center.`,
            },
          },
          {
            "@type": "Question",
            name: `Can I use ${testCode} for UPSC, SSC, and Banking test series?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `Yes, ${testCode} is valid across all test series sections on Physics Wallah, including OnlyIAS UPSC Prelims test series, SSC CGL test pass, Banking Mahapack tests, CUET test papers, UGC NET, and NDA mock exams.`,
            },
          },
          {
            "@type": "Question",
            name: "Can the test series coupon code be stacked with ongoing Physics Wallah sales?",
            acceptedAnswer: {
              "@type": "Answer",
              text: `Yes, when Physics Wallah runs festive discounts (like Diwali Sale, Vishwas Diwas, or New Batch launch offers), applying ${testCode} provides an additional discount on top of the already reduced sale fee.`,
            },
          },
        ],
      },
    ],
  };
}

export default async function PWTestSeriesCouponCodePage() {
  const data = await getSiteData();
  const testCode = data.codes.testSeries;
  const universalCode = data.codes.universal;
  const jsonLd = buildJsonLd(data, testCode);

  const TEST_SERIES_PACKAGES = [
    {
      name: "PW Real Test Series (RTS) NEET 2026 / 2027",
      target: "NEET UG",
      mode: "Offline Centers + Online Analytics",
      features: "Real NTA OMR sheets, 150+ offline cities, All India Rank, video explanations",
      price: "Rs. 2,499 - Rs. 4,999",
      discount: `Extra Off with ${testCode}`,
    },
    {
      name: "PW Real Test Series (RTS) JEE 2026 / 2027",
      target: "JEE Main & Advanced",
      mode: "Offline CBT Centers + Online Portal",
      features: "Real NTA screen interface, admit cards, detailed percentile analytics, rank prediction",
      price: "Rs. 2,499 - Rs. 4,999",
      discount: `Extra Off with ${testCode}`,
    },
    {
      name: "Vidyapeeth MIP (Marks Improvement Program)",
      target: "NEET & JEE Droppers / Class 12",
      mode: "PW Vidyapeeth Offline Centers",
      features: "Intensive offline test series, mistake notebook review, faculty doubt sessions",
      price: "Rs. 1,999 - Rs. 3,999",
      discount: `Extra Off with ${testCode}`,
    },
    {
      name: "GATE Wallah Test Series 2026 / 2027",
      target: "GATE (CS, ME, CE, EE, ECE)",
      mode: "Online CBT with Virtual Calculator",
      features: "Subject-wise tests, multi-subject tests, and full-length mock tests (FLTs)",
      price: "Rs. 999 - Rs. 1,999",
      discount: `Extra Off with ${testCode}`,
    },
    {
      name: "ESE Engineering Services Test Series",
      target: "ESE Prelims & Mains",
      mode: "Online + Evaluated Practice",
      features: "General Studies, Engineering Aptitude, and branch technical papers",
      price: "Rs. 1,499 - Rs. 2,999",
      discount: `Extra Off with ${testCode}`,
    },
    {
      name: "PW OnlyIAS UPSC Prelims & Mains Test Series",
      target: "UPSC CSE 2026 / 2027",
      mode: "Online + One-on-One Evaluation",
      features: "Srijan Prelims test series, CSAT full mocks, Mains copy evaluation with model answers",
      price: "Rs. 1,999 - Rs. 5,999",
      discount: `Extra Off with ${testCode}`,
    },
    {
      name: "PW SSC & Railway Test Pass",
      target: "SSC CGL, CHSL, MTS, GD, RRB",
      mode: "Online Portal & App",
      features: "Bilingual mock tests, sectional time analytics, previous year papers (PYQs)",
      price: "Rs. 499 - Rs. 999",
      discount: `Extra Off with ${testCode}`,
    },
    {
      name: "PW Banking Mahapack Test Series",
      target: "IBPS PO, Clerk, SBI PO, RRB",
      mode: "Online Live Mocks",
      features: "Speed drills, sectional puzzles, descriptive paper practice",
      price: "Rs. 599 - Rs. 1,299",
      discount: `Extra Off with ${testCode}`,
    },
    {
      name: "CUET UG & UGC NET Test Series",
      target: "CUET UG, UGC NET Paper 1 & 2",
      mode: "Online Computer-Based Format",
      features: "Domain subject tests, general test practice, detailed answer keys",
      price: "Rs. 599 - Rs. 1,499",
      discount: `Extra Off with ${testCode}`,
    },
    {
      name: "PW NDA & Defence Test Series",
      target: "NDA, CDS, AFCAT",
      mode: "Online + OMR Download Option",
      features: "Mathematics speed tests, General Ability Test (GAT) papers",
      price: "Rs. 499 - Rs. 999",
      discount: `Extra Off with ${testCode}`,
    },
    {
      name: "PW IIT JAM Test Series",
      target: "IIT JAM Physics, Chemistry, Maths",
      mode: "Online CBT Simulation",
      features: "MSQ, MCQ, and NAT questions strictly aligned with IIT JAM examination standards",
      price: "Rs. 799 - Rs. 1,499",
      discount: `Extra Off with ${testCode}`,
    },
  ];

  const FAQ_ITEMS = [
    {
      q: "What is the active PW test series coupon code for 2026 and 2027?",
      a: `The verified PW test series coupon code is ${testCode}. Entering ${testCode} at checkout unlocks an extra discount on all test series packages on pw.live and the PW mobile app. As an alternative, universal ambassador code ${universalCode} is also active.`,
    },
    {
      q: `Does coupon code ${testCode} work for the PW GATE test series?`,
      a: `Yes. Code ${testCode} is fully applicable on GATE Wallah test series packages for GATE 2026 and GATE 2027. It covers Computer Science (CS), Electronics and Communication (ECE), Mechanical (ME), Electrical (EE), Civil (CE), Chemical (CH), and Instrumentation (IN) branches.`,
    },
    {
      q: "What discount do I get on PW Real Test Series (RTS) for NEET and JEE?",
      a: `Applying code ${testCode} on PW Real Test Series (RTS) gives an instant price cut at checkout. RTS provides genuine NTA exam center simulation with admit cards, OMR sheets for NEET, and CBT terminals for JEE across 150+ cities in India.`,
    },
    {
      q: "Can I use this coupon code for Vidyapeeth MIP (Marks Improvement Program) test series?",
      a: `Yes. Students enrolling for the VP MIP test series (Marks Improvement Program) for JEE or NEET at Vidyapeeth offline centers can apply ${testCode} during the registration step on pw.live to reduce their test series fees.`,
    },
    {
      q: "Are there coupon codes for UPSC, SSC, Banking, and CUET test series?",
      a: `Yes. Code ${testCode} works across all non-engineering and non-medical categories, including PW OnlyIAS UPSC Prelims test series, SSC CGL test pass, Banking Mahapack tests, CUET UG practice papers, UGC NET, NDA, and IIT JAM test series.`,
    },
    {
      q: `Can ${testCode} be used on both offline and online test series?`,
      a: `Yes. Whether you choose the offline center test series (such as Real Test Series and VP MIP with printed OMR sheets and assigned exam centers) or the digital online test pass on the PW app, code ${testCode} can be entered on the checkout page.`,
    },
    {
      q: "Does the coupon code stack with active Physics Wallah sales?",
      a: `Yes. When Physics Wallah runs festive sale windows like Diwali Sale, Vishwas Diwas, or batch launch promotions, code ${testCode} stacks directly on top of the already reduced prices, giving you the lowest final cart value.`,
    },
    {
      q: "What should I do if the coupon code shows invalid or expired?",
      a: `First, ensure you typed ${testCode} in uppercase without spaces. If your account has already used a test series code previously or has an incomplete pending transaction, clear the cart or try universal code ${universalCode}. You can also reach out to Priyanshu on WhatsApp for immediate verification.`,
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div style={{ paddingBottom: 80 }}>
        {/* Breadcrumb Navigation */}
        <div style={{ padding: "12px 0 0", borderBottom: "1px solid var(--border)" }}>
          <div className="container">
            <nav aria-label="Breadcrumb" style={{ fontSize: 13, color: "var(--text-muted)" }}>
              <Link href="/" style={{ color: "var(--text-muted)", textDecoration: "none" }}>
                Home
              </Link>
              <span style={{ margin: "0 6px" }}>›</span>
              <Link href="/pw-coupon-code" style={{ color: "var(--text-muted)", textDecoration: "none" }}>
                PW Coupon Code
              </Link>
              <span style={{ margin: "0 6px" }}>›</span>
              <span style={{ color: "var(--text-secondary)" }}>PW Test Series Coupon Code</span>
            </nav>
          </div>
        </div>

        {/* Content Freshness Bar */}
        {/* <section style={{ padding: "16px 0 0" }} aria-label="Content verification details">
          <div className="container">
            <FreshnessBar
              publishedDate="January 2026"
              lastUpdated="November 15, 2026"
              lastVerified="November 15, 2026"
              author="Priyanshu Shekhar"
              authorTitle="Official PW Campus Ambassador, IIT Patna"
              reviewer="CouponDaily Editorial Team"
              nextVerification="November 22, 2026"
              verificationFrequency="Weekly"
            />
          </div>
        </section> */}

        {/* Hero Section */}
        <section className="hero-section" aria-label="PW Test Series Coupon Code Hero">
          <div className="container">
            <div className="hero-top">
              <div className="hero-badge-strip">
                <span className="hero-badge">Official Campus Ambassador Code</span>
                <span className="hero-badge">IIT Patna Verified</span>
                <span className="hero-badge">Works on All Test Series</span>
                <span className="hero-badge">Online &amp; Offline Center Mocks</span>
              </div>

              <h1 className="hero-h1">
                PW Test Series Coupon Code 2026: Extra Discount on RTS, MIP, GATE, NEET &amp; JEE Mocks
              </h1>

              <p className="hero-subtext">
                The verified PW test series coupon code is <strong>{testCode}</strong>. Use it at checkout on pw.live or the Physics Wallah app to claim an additional discount on PW Real Test Series (RTS), Vidyapeeth MIP, and all test series packages for NEET, JEE, GATE, ESE, UPSC, SSC, Banking, CUET, UGC NET, NDA, and IIT JAM.
              </p>
            </div>

            {/* Test Series Coupon Showcase Card */}
            <div
              className="pw-coupon-showcase"
              style={{
                maxWidth: 520,
                margin: "24px auto 16px",
                borderColor: "#f59e0b",
                background: "var(--bg-light)",
                boxShadow: "0 4px 16px rgba(245, 158, 11, 0.15)",
              }}
            >
              <div
                style={{
                  display: "inline-block",
                  fontSize: 12,
                  fontWeight: 700,
                  color: "#d97706",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  marginBottom: 8,
                  padding: "4px 10px",
                  background: "rgba(217, 119, 6, 0.12)",
                  borderRadius: 4,
                }}
              >
                Test Series Coupon Code
              </div>

              <div className="pw-coupon-showcase-code" style={{ fontSize: 32, letterSpacing: "2px" }}>
                {testCode}
              </div>

              <div className="pw-coupon-showcase-discount" style={{ color: "#d97706", fontWeight: 700 }}>
                Special Discount on All PW Test Series
              </div>

              <p style={{ fontSize: 13, color: "var(--text-secondary)", margin: "8px 0 16px" }}>
                Applicable on Real Test Series (RTS), VP MIP, GATE, NEET, JEE, UPSC, SSC, Banking &amp; Defence tests
              </p>

              <CopyCouponButton
                couponCode={testCode}
                id="hero-test-series-copy-code"
                className="pw-coupon-copy-btn"
                label="Copy Test Series Code"
                successLabel="Copied! Apply on pw.live"
              />
            </div>

            {/* Universal Backup Code */}
            <div
              style={{
                maxWidth: 520,
                margin: "0 auto 24px",
                padding: "12px 16px",
                background: "var(--bg-white)",
                border: "1px dashed var(--border)",
                borderRadius: 8,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
              }}
            >
              <div>
                <span style={{ fontSize: 12, color: "var(--text-muted)", display: "block" }}>
                  Alternative Universal Code (Courses + Tests):
                </span>
                <strong style={{ fontSize: 16, color: "var(--text-primary)" }}>{universalCode}</strong>
              </div>
              <CopyCouponButton
                couponCode={universalCode}
                id="hero-universal-backup-copy"
                className="btn-outline-yellow"
                label="Copy Universal"
                successLabel="Copied!"
              />
            </div>

            {/* Hero CTA Buttons */}
            <div className="hero-cta-row">
              <a
                href="https://pw.live/test-series"
                target="_blank"
                rel="noopener noreferrer"
                id="test-series-pw-live-btn"
                className="btn-primary"
              >
                Explore Test Series on pw.live
              </a>
              <a
                href="https://wa.me/message/MU75BTWC3XWUK1"
                target="_blank"
                rel="noopener noreferrer"
                id="test-series-whatsapp-btn"
                className="btn-whatsapp"
              >
                Ask Priyanshu on WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* Editorial Insights Section */}
        <section className="section section-border" aria-label="PW Test Series Editorial Insights">
          <div className="container">
            <h2 className="section-heading">Why Test Series Require a Specific Strategy and Code</h2>
            <p style={{ fontSize: 14, color: "var(--text-secondary)", marginBottom: 24, marginTop: -8 }}>
              Advice from Priyanshu Shekhar, Official PW Campus Ambassador and student at IIT Patna
            </p>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                gap: 20,
              }}
            >
              <div
                style={{
                  background: "var(--bg-white)",
                  border: "1px solid var(--border)",
                  borderRadius: 10,
                  padding: 20,
                }}
              >
                <div style={{ fontSize: 13, fontWeight: 700, color: "#d97706", textTransform: "uppercase", marginBottom: 6 }}>
                  Offline Exam Simulation
                </div>
                <h3 style={{ fontSize: 17, margin: "0 0 10px", color: "var(--text-primary)" }}>
                  Real Center Experience Matters
                </h3>
                <p style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.6, margin: 0 }}>
                  Online tests on your phone or laptop cannot replicate physical exam center pressure, travel fatigue, or physical OMR sheet bubbling. Programs like PW Real Test Series (RTS) and Vidyapeeth MIP solve this by placing you inside actual examination centers with strict NTA timing protocols.
                </p>
              </div>

              <div
                style={{
                  background: "var(--bg-white)",
                  border: "1px solid var(--border)",
                  borderRadius: 10,
                  padding: 20,
                }}
              >
                <div style={{ fontSize: 13, fontWeight: 700, color: "var(--pw-blue)", textTransform: "uppercase", marginBottom: 6 }}>
                  Pan-India Ranking (AIR)
                </div>
                <h3 style={{ fontSize: 17, margin: "0 0 10px", color: "var(--text-primary)" }}>
                  Benchmarking Against 100,000+ Students
                </h3>
                <p style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.6, margin: 0 }}>
                  Taking tests with a small local coaching batch often gives false confidence. PW test series enroll hundreds of thousands of aspirants nationwide, providing an accurate All India Rank (AIR), percentile metrics, and chapter-wise weakness reports.
                </p>
              </div>

              <div
                style={{
                  background: "var(--bg-white)",
                  border: "1px solid var(--border)",
                  borderRadius: 10,
                  padding: 20,
                }}
              >
                <div style={{ fontSize: 13, fontWeight: 700, color: "#16a34a", textTransform: "uppercase", marginBottom: 6 }}>
                  Coupon Code Application
                </div>
                <h3 style={{ fontSize: 17, margin: "0 0 10px", color: "var(--text-primary)" }}>
                  How {testCode} Unlocks Savings
                </h3>
                <p style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.6, margin: 0 }}>
                  Many students mistakenly believe test series packages do not accept coupon codes. Code {testCode} is specifically configured to apply across standalone test series, offline test passes, and exam combo packages on pw.live and the PW app.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Detailed Breakdown by Exam Vertical */}
        <section className="section" aria-label="Detailed Test Series Breakdown">
          <div className="container">
            <h2 className="section-heading">Complete PW Test Series Breakdown by Category</h2>
            <p style={{ fontSize: 14, color: "var(--text-secondary)", marginBottom: 28, marginTop: -8 }}>
              Find your exam category below to see how code {testCode} applies to your test package
            </p>

            {/* NEET Real Test Series & VP MIP */}
            <div style={{ marginBottom: 32, padding: "24px", background: "var(--bg-white)", border: "1px solid var(--border)", borderRadius: 10 }}>
              <div style={{ display: "inline-block", fontSize: 12, fontWeight: 700, color: "#16a34a", background: "rgba(22, 163, 74, 0.1)", padding: "3px 8px", borderRadius: 4, marginBottom: 10 }}>
                Medical Entrance Exam
              </div>
              <h3 style={{ fontSize: 20, margin: "0 0 12px", color: "var(--text-primary)" }}>
                PW Test Series for NEET 2026 and NEET 2027 (RTS &amp; VP MIP)
              </h3>
              <p style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.6, marginBottom: 14 }}>
                For medical aspirants, Physics Wallah offers two distinct test series options:
              </p>
              <ul style={{ paddingLeft: 20, fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.7, marginBottom: 14 }}>
                <li>
                  <strong>PW Real Test Series (RTS) NEET 2026 / 2027:</strong> Replicates the exact physical NEET examination day. Students receive official admit cards, report to designated examination centers across 150+ cities, and solve papers on authentic carbon-copy OMR sheets with strict 3 hour and 20 minute timing. Post-exam, detailed video solutions and All India Rank comparisons are published on the PW app.
                </li>
                <li>
                  <strong>Vidyapeeth Marks Improvement Program (VP MIP) NEET &amp; JEE:</strong> An intensive offline test series designed for Class 12 and Droppers (Yakeen and Prayas batch students) who want regular, weekly offline mock testing at local PW Vidyapeeth centers. Whether you enrolled in the MIP test series in 2025 or are registering for the 2026 and 2027 batches, this program focuses heavily on eliminating negative marking in Physics, Chemistry, and Mathematics/Biology.
                </li>
              </ul>
              <p style={{ fontSize: 14, color: "var(--text-secondary)", margin: 0 }}>
                Applying coupon code <strong>{testCode}</strong> at checkout provides an extra discount on both RTS and VP MIP packages on pw.live.
              </p>
            </div>

            {/* JEE Real Test Series & Rankers Test Series */}
            <div style={{ marginBottom: 32, padding: "24px", background: "var(--bg-white)", border: "1px solid var(--border)", borderRadius: 10 }}>
              <div style={{ display: "inline-block", fontSize: 12, fontWeight: 700, color: "var(--pw-blue)", background: "rgba(90, 75, 218, 0.1)", padding: "3px 8px", borderRadius: 4, marginBottom: 10 }}>
                Engineering Entrance Exam
              </div>
              <h3 style={{ fontSize: 20, margin: "0 0 12px", color: "var(--text-primary)" }}>
                PW Test Series for JEE 2026 and JEE 2027 (RTS, MIP &amp; Rankers Test Series)
              </h3>
              <p style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.6, marginBottom: 14 }}>
                Engineering students preparing for JEE Main and JEE Advanced have access to realistic computer-based simulations:
              </p>
              <ul style={{ paddingLeft: 20, fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.7, marginBottom: 14 }}>
                <li>
                  <strong>PW Real Test Series JEE Main &amp; Advanced:</strong> Held at offline computer labs that mirror the official NTA computer-based testing (CBT) interface. Familiarizes students with numeric entry questions, question palette navigation, and screen fatigue before exam day.
                </li>
                <li>
                  <strong>PW Rankers Test Series:</strong> Tailored for high-percentile students aiming for top IITs. Includes multi-correct questions, comprehension matrix matches, and integer-type problems matching the difficulty curve of JEE Advanced.
                </li>
                <li>
                  <strong>VP MIP JEE:</strong> Vidyapeeth offline test schedule for Arjuna, Lakshya, and Prayas students, tracking syllabus milestones throughout the academic year.
                </li>
              </ul>
              <p style={{ fontSize: 14, color: "var(--text-secondary)", margin: 0 }}>
                Use coupon code <strong>{testCode}</strong> on the checkout screen to deduct the test series discount before confirming your enrollment.
              </p>
            </div>

            {/* GATE Wallah & ESE Test Series */}
            <div style={{ marginBottom: 32, padding: "24px", background: "var(--bg-white)", border: "1px solid var(--border)", borderRadius: 10 }}>
              <div style={{ display: "inline-block", fontSize: 12, fontWeight: 700, color: "#d97706", background: "rgba(217, 119, 6, 0.1)", padding: "3px 8px", borderRadius: 4, marginBottom: 10 }}>
                Postgraduate Engineering &amp; PSU Exams
              </div>
              <h3 style={{ fontSize: 20, margin: "0 0 12px", color: "var(--text-primary)" }}>
                PW GATE Test Series 2026 and 2027 (GATE Wallah &amp; ESE)
              </h3>
              <p style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.6, marginBottom: 14 }}>
                GATE Wallah has established one of the most accurate test series interfaces for engineering graduates:
              </p>
              <ul style={{ paddingLeft: 20, fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.7, marginBottom: 14 }}>
                <li>
                  <strong>Branch-Wise Coverage:</strong> Specific test passes for Computer Science (CS/IT), Mechanical (ME), Civil (CE), Electrical (EE), and Electronics (ECE) branches.
                </li>
                <li>
                  <strong>Official Interface Replica:</strong> Features the exact Virtual Calculator interface used in the real GATE examination, preventing calculation errors on exam day.
                </li>
                <li>
                  <strong>Multi-Tiered Practice:</strong> Topic-wise tests, multi-subject tests, and full-length mock tests (FLTs) structured to peak right before February.
                </li>
                <li>
                  <strong>PW ESE Test Series:</strong> Covers both General Studies and Engineering Aptitude (Paper 1) and core technical papers for UPSC Engineering Services Exam aspirants.
                </li>
              </ul>
              <p style={{ fontSize: 14, color: "var(--text-secondary)", margin: 0 }}>
                Apply code <strong>{testCode}</strong> during GATE test series checkout to save on both single-year (2026) and two-year (2027) test packages.
              </p>
            </div>

            {/* UPSC OnlyIAS, SSC, Banking, CUET, UGC NET, NDA & IIT JAM */}
            <div style={{ padding: "24px", background: "var(--bg-white)", border: "1px solid var(--border)", borderRadius: 10 }}>
              <div style={{ display: "inline-block", fontSize: 12, fontWeight: 700, color: "#7c3aed", background: "rgba(124, 58, 237, 0.1)", padding: "3px 8px", borderRadius: 4, marginBottom: 10 }}>
                Civil Services, Government &amp; College Entrances
              </div>
              <h3 style={{ fontSize: 20, margin: "0 0 12px", color: "var(--text-primary)" }}>
                PW UPSC OnlyIAS, SSC, Banking, CUET, UGC NET, NDA &amp; IIT JAM Test Series
              </h3>
              <p style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.6, marginBottom: 14 }}>
                Code <strong>{testCode}</strong> also works on every non-engineering test series offered on the Physics Wallah platform:
              </p>
              <ul style={{ paddingLeft: 20, fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.7, margin: 0 }}>
                <li>
                  <strong>PW OnlyIAS UPSC Test Series:</strong> Srijan Prelims test series, CSAT speed tests, and Mains answer-writing modules with one-on-one mentor evaluations.
                </li>
                <li>
                  <strong>PW SSC &amp; Banking Test Passes:</strong> High-frequency sectional and full mocks for SSC CGL, CHSL, MTS, CPO, IBPS PO, and SBI Clerk.
                </li>
                <li>
                  <strong>CUET UG &amp; UGC NET Test Series:</strong> Designed for university admissions and assistant professor eligibility, featuring subject-wise mock papers.
                </li>
                <li>
                  <strong>PW NDA &amp; Defence Test Series:</strong> Covers Mathematics speed drills and General Ability Test (GAT) papers for NDA and CDS aspirants.
                </li>
                <li>
                  <strong>PW IIT JAM Test Series:</strong> Realistic CBT mock tests for M.Sc. aspirants in Physics, Chemistry, Mathematics, and Biotechnology.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Pricing Comparison Table */}
        <section className="section section-border" aria-label="Test Series Pricing Table">
          <div className="container">
            <h2 className="section-heading">PW Test Series Pricing &amp; Savings with Code {testCode}</h2>
            <p style={{ fontSize: 14, color: "var(--text-secondary)", marginBottom: 20, marginTop: -8 }}>
              Overview of popular PW test series packages and discount eligibility
            </p>

            <div style={{ overflowX: "auto", marginBottom: 20 }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
                <thead>
                  <tr style={{ background: "var(--pw-yellow-light)", borderBottom: "2px solid var(--pw-yellow)" }}>
                    <th style={{ padding: "12px 14px", textAlign: "left", fontWeight: 700, color: "var(--text-primary)" }}>Test Package</th>
                    <th style={{ padding: "12px 14px", textAlign: "left", fontWeight: 700, color: "var(--text-primary)" }}>Exam Target</th>
                    <th style={{ padding: "12px 14px", textAlign: "left", fontWeight: 700, color: "var(--text-primary)" }}>Delivery Mode</th>
                    <th style={{ padding: "12px 14px", textAlign: "left", fontWeight: 700, color: "var(--text-primary)" }}>Typical Fee</th>
                    <th style={{ padding: "12px 14px", textAlign: "left", fontWeight: 700, color: "var(--text-primary)" }}>With Code {testCode}</th>
                  </tr>
                </thead>
                <tbody>
                  {TEST_SERIES_PACKAGES.map((pkg, idx) => (
                    <tr
                      key={idx}
                      style={{
                        borderBottom: "1px solid var(--border)",
                        background: idx % 2 === 0 ? "var(--bg-white)" : "var(--bg-light)",
                      }}
                    >
                      <td style={{ padding: "12px 14px", fontWeight: 600, color: "var(--text-primary)" }}>{pkg.name}</td>
                      <td style={{ padding: "12px 14px", color: "var(--text-secondary)" }}>{pkg.target}</td>
                      <td style={{ padding: "12px 14px", color: "var(--text-secondary)" }}>{pkg.mode}</td>
                      <td style={{ padding: "12px 14px", color: "var(--text-primary)" }}>{pkg.price}</td>
                      <td style={{ padding: "12px 14px", color: "var(--success)", fontWeight: 700 }}>{pkg.discount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p style={{ fontSize: 13, color: "var(--text-muted)" }}>
              *Note: Actual fees may vary depending on active seasonal promotions, bundle combinations (e.g., Batch + Test Series pass), and whether you opt for offline center access or online-only tests.
            </p>
          </div>
        </section>

        {/* Step-by-Step Guide */}
        <section className="section" aria-label="How to Apply Test Series Code">
          <div className="container">
            <h2 className="section-heading">How to Apply PW Test Series Coupon Code {testCode}</h2>
            <p style={{ fontSize: 14, color: "var(--text-secondary)", marginBottom: 24, marginTop: -8 }}>
              Follow these simple steps on pw.live or the Physics Wallah mobile app
            </p>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                gap: 16,
                marginBottom: 24,
              }}
            >
              <div style={{ background: "var(--bg-white)", border: "1px solid var(--border)", borderRadius: 8, padding: 18 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: "var(--pw-blue)", marginBottom: 6 }}>Step 1</div>
                <h3 style={{ fontSize: 16, margin: "0 0 8px" }}>Copy Code {testCode}</h3>
                <p style={{ fontSize: 13, color: "var(--text-secondary)", margin: 0, lineHeight: 1.5 }}>
                  Click the copy button at the top of this page to save code <strong>{testCode}</strong> to your clipboard.
                </p>
              </div>

              <div style={{ background: "var(--bg-white)", border: "1px solid var(--border)", borderRadius: 8, padding: 18 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: "var(--pw-blue)", marginBottom: 6 }}>Step 2</div>
                <h3 style={{ fontSize: 16, margin: "0 0 8px" }}>Select Your Test Package</h3>
                <p style={{ fontSize: 13, color: "var(--text-secondary)", margin: 0, lineHeight: 1.5 }}>
                  Navigate to the Test Series section on pw.live or the PW app and choose your exam (RTS, VP MIP, GATE, NEET, JEE, UPSC, etc.).
                </p>
              </div>

              <div style={{ background: "var(--bg-white)", border: "1px solid var(--border)", borderRadius: 8, padding: 18 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: "var(--pw-blue)", marginBottom: 6 }}>Step 3</div>
                <h3 style={{ fontSize: 16, margin: "0 0 8px" }}>Proceed to Checkout</h3>
                <p style={{ fontSize: 13, color: "var(--text-secondary)", margin: 0, lineHeight: 1.5 }}>
                  Click Enroll Now or Buy Now to view the payment summary screen. Select your test center if booking offline RTS or MIP.
                </p>
              </div>

              <div style={{ background: "var(--bg-white)", border: "1px solid var(--border)", borderRadius: 8, padding: 18 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: "var(--pw-blue)", marginBottom: 6 }}>Step 4</div>
                <h3 style={{ fontSize: 16, margin: "0 0 8px" }}>Apply Code &amp; Save</h3>
                <p style={{ fontSize: 13, color: "var(--text-secondary)", margin: 0, lineHeight: 1.5 }}>
                  Paste <strong>{testCode}</strong> into the Apply Coupon box and hit Apply. Complete payment at the discounted price.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="section section-border" aria-label="Common Test Promo Codes FAQs">
          <div className="container">
            <h2 className="section-heading">Frequently Asked Questions on PW Test Series Coupon Codes</h2>
            <p style={{ fontSize: 14, color: "var(--text-secondary)", marginBottom: 24, marginTop: -8 }}>
              Common test promo codes, discount eligibility, and troubleshooting tips
            </p>

            <div className="faq-list">
              {FAQ_ITEMS.map((item, i) => (
                <FaqAccordion key={i} question={item.q} answer={item.a} />
              ))}
            </div>
          </div>
        </section>

        {/* Review Collection CTA */}
        <section style={{ padding: "20px 0" }} aria-label="Student feedback">
          <div className="container">
            <ReviewCollectionCTA />
          </div>
        </section>

        {/* Related Category Links */}
        <section className="section section-border" aria-label="Related coupon guides">
          <div className="container">
            <h2 className="section-heading">Related PW Coupon Code Categories</h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: 16,
                marginTop: 16,
              }}
            >
              <Link
                href="/pw-jee-coupon-code"
                style={{
                  display: "block",
                  padding: 16,
                  background: "var(--bg-white)",
                  border: "1px solid var(--border)",
                  borderRadius: 8,
                  textDecoration: "none",
                }}
              >
                <div style={{ fontWeight: 700, color: "var(--text-primary)", marginBottom: 4 }}>PW JEE Coupon Code</div>
                <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>Arjuna, Lakshya &amp; Prayas discounts</div>
              </Link>

              <Link
                href="/pw-neet-coupon-code"
                style={{
                  display: "block",
                  padding: 16,
                  background: "var(--bg-white)",
                  border: "1px solid var(--border)",
                  borderRadius: 8,
                  textDecoration: "none",
                }}
              >
                <div style={{ fontWeight: 700, color: "var(--text-primary)", marginBottom: 4 }}>PW NEET Coupon Code</div>
                <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>Arjuna, Lakshya &amp; Yakeen batches</div>
              </Link>

              <Link
                href="/pw-gate-coupon-code"
                style={{
                  display: "block",
                  padding: 16,
                  background: "var(--bg-white)",
                  border: "1px solid var(--border)",
                  borderRadius: 8,
                  textDecoration: "none",
                }}
              >
                <div style={{ fontWeight: 700, color: "var(--text-primary)", marginBottom: 4 }}>PW GATE Coupon Code</div>
                <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>Parakram, Shreshtha &amp; Nirmaan</div>
              </Link>

              <Link
                href="/pw-upsc-coupon-code"
                style={{
                  display: "block",
                  padding: 16,
                  background: "var(--bg-white)",
                  border: "1px solid var(--border)",
                  borderRadius: 8,
                  textDecoration: "none",
                }}
              >
                <div style={{ fontWeight: 700, color: "var(--text-primary)", marginBottom: 4 }}>PW UPSC Coupon Code</div>
                <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>OnlyIAS Sankalp &amp; Foundation courses</div>
              </Link>

              <Link
                href="/pw-vidyapeeth-coupon-code"
                style={{
                  display: "block",
                  padding: 16,
                  background: "var(--bg-white)",
                  border: "1px solid var(--border)",
                  borderRadius: 8,
                  textDecoration: "none",
                }}
              >
                <div style={{ fontWeight: 700, color: "var(--text-primary)", marginBottom: 4 }}>PW Vidyapeeth Coupon</div>
                <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>Offline center seat booking discounts</div>
              </Link>

              <Link
                href="/pw-store-coupon-code"
                style={{
                  display: "block",
                  padding: 16,
                  background: "var(--bg-white)",
                  border: "1px solid var(--border)",
                  borderRadius: 8,
                  textDecoration: "none",
                }}
              >
                <div style={{ fontWeight: 700, color: "var(--text-primary)", marginBottom: 4 }}>PW Store Coupon Code</div>
                <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>Books, modules &amp; test kits on store.pw.live</div>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
