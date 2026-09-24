import Link from "next/link";
import CopyCouponButton from "../../components/CopyCouponButton";
import { getSiteData } from "../../../lib/siteData";

export const metadata = {
  title: "SAY100 PW Coupon Code – JEE, NEET & Foundation Batch Discount | Priyanshu",
  description:
    "Use PW coupon code SAY100 to save on Physics Wallah JEE, NEET, and Foundation batches. Valid for Arjuna JEE 2027, Lakshya JEE 2027, Yakeen NEET 2.0 2027, Arjuna NEET 2027, Lakshya NEET 2027, and all Foundation Class 6–10 batches. Verified by Priyanshu – Official PW Campus Ambassador, IIT Patna.",
  authors: [{ name: "Priyanshu Shekhar", url: "https://www.coupondaily.in/about" }],
  alternates: {
    canonical: "https://www.coupondaily.in/blog/pw-say100-coupon-code-jee-neet-foundation",
  },
  openGraph: {
    type: "article",
    locale: "en_IN",
    url: "https://www.coupondaily.in/blog/pw-say100-coupon-code-jee-neet-foundation",
    siteName: "CouponDaily – PW Coupon Code",
    title: "SAY100 PW Coupon Code – JEE, NEET & Foundation Batch Discount",
    description:
      "PW coupon code SAY100 gives discount on JEE, NEET & Foundation batches on pw.live — Arjuna JEE 2027, Lakshya JEE 2027, Yakeen NEET 2.0 2027, Lakshya NEET 2027, and Class 6–10 Foundation. Verified by Priyanshu, IIT Patna.",
    images: [
      {
        url: "https://www.coupondaily.in/priyanshu.jpg",
        width: 800,
        height: 800,
        alt: "Priyanshu Shekhar – Official PW Campus Ambassador – SAY100 Coupon Code",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SAY100 PW Coupon Code – JEE, NEET & Foundation Discount",
    description:
      "PW coupon code SAY100 for JEE, NEET & Foundation batches. Verified by Priyanshu – Official PW Campus Ambassador, IIT Patna.",
    images: ["https://www.coupondaily.in/priyanshu.jpg"],
  },
};

function buildJsonLd(data) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": "https://www.coupondaily.in/blog/pw-say100-coupon-code-jee-neet-foundation#article",
        headline: "SAY100 PW Coupon Code – JEE, NEET & Foundation Batch Discount (2027)",
        description:
          "PW coupon code SAY100 gives discount specifically on Physics Wallah JEE, NEET, and Foundation batches — Arjuna JEE 2027, Lakshya JEE 2027, Yakeen NEET 2.0 2027, Arjuna NEET 2027, Lakshya NEET 2027, and Class 6–10 Foundation batches.",
        image: "https://www.coupondaily.in/og-image.png",
        url: "https://www.coupondaily.in/blog/pw-say100-coupon-code-jee-neet-foundation",
        datePublished: "2026-08-23",
        dateModified: "2026-09-24T00:00:00.000Z",
        author: {
          "@type": "Person",
          "@id": "https://www.coupondaily.in/#person",
          name: "Priyanshu Shekhar",
          url: "https://www.coupondaily.in/about",
          jobTitle: "Official PW Campus Ambassador",
          affiliation: { "@type": "Organization", name: "Physics Wallah", url: "https://pw.live" },
        },
        publisher: {
          "@type": "Organization",
          name: "CouponDaily",
          url: "https://www.coupondaily.in",
          logo: { "@type": "ImageObject", url: "https://www.coupondaily.in/og-image.png" },
        },
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": "https://www.coupondaily.in/blog/pw-say100-coupon-code-jee-neet-foundation",
        },
        isPartOf: { "@id": "https://www.coupondaily.in/#website" },
        inLanguage: "en-IN",
        keywords:
          "SAY100, pw coupon code SAY100, SAY100 coupon code jee, SAY100 coupon code neet, SAY100 coupon code foundation, pw say100, say100 physics wallah",
        about: [
          { "@type": "Thing", name: "Physics Wallah Coupon Code", url: "https://www.coupondaily.in/pw-coupon-code" },
          { "@type": "Thing", name: "JEE Preparation", sameAs: "https://en.wikipedia.org/wiki/Joint_Entrance_Examination" },
          { "@type": "Thing", name: "NEET Preparation", sameAs: "https://en.wikipedia.org/wiki/National_Eligibility_cum_Entrance_Test" },
        ],
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.coupondaily.in/blog/pw-say100-coupon-code-jee-neet-foundation#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.coupondaily.in" },
          { "@type": "ListItem", position: 2, name: "Blog", item: "https://www.coupondaily.in/blog" },
          { "@type": "ListItem", position: 3, name: "SAY100 PW Coupon Code – JEE, NEET & Foundation", item: "https://www.coupondaily.in/blog/pw-say100-coupon-code-jee-neet-foundation" },
        ],
      },
      {
        "@type": "Course",
        "@id": "https://www.coupondaily.in/blog/pw-say100-coupon-code-jee-neet-foundation#course-offer",
        name: "PW JEE, NEET & Foundation Batches 2027",
        description:
          "PW coupon code SAY100 gives discount on Physics Wallah JEE batches (Arjuna JEE 2027, Lakshya JEE 2027, Prayas JEE dropper), NEET batches (Yakeen NEET 2.0 2027, Lakshya NEET 2027, Arjuna NEET 2027), and Foundation batches (Class 6–10).",
        provider: {
          "@type": "Organization",
          name: "Physics Wallah",
          sameAs: "https://pw.live",
        },
        offers: {
          "@type": "Offer",
          price: 0,
          priceCurrency: "INR",
          category: "Educational Discount",
          name: "PW Coupon Code SAY100",
          description: "Instant discount on JEE, NEET, and Foundation batches at pw.live",
          url: "https://www.coupondaily.in/blog/pw-say100-coupon-code-jee-neet-foundation",
          offeredBy: {
            "@type": "Person",
            "@id": "https://www.coupondaily.in/#person",
            name: "Priyanshu Shekhar",
            url: "https://www.coupondaily.in/about",
          },
        },
      },
      {
        "@type": "HowTo",
        "@id": "https://www.coupondaily.in/blog/pw-say100-coupon-code-jee-neet-foundation#howto",
        name: "How to Apply PW Coupon Code SAY100 on pw.live",
        description: "Step-by-step guide to apply PW coupon code SAY100 on JEE, NEET, or Foundation batches on pw.live or the PW app.",
        totalTime: "PT2M",
        step: [
          { "@type": "HowToStep", position: 1, name: "Copy the Code", text: "Click the Copy Code button on this page to copy SAY100 to your clipboard." },
          { "@type": "HowToStep", position: 2, name: "Open pw.live or the PW App", text: "Go to pw.live in your browser or open the Physics Wallah app on your phone." },
          { "@type": "HowToStep", position: 3, name: "Select Your Batch", text: "Browse the JEE, NEET, or Foundation section and click on the batch you want — Arjuna JEE 2027, Lakshya NEET 2027, Yakeen NEET 2.0 2027, or your class Foundation batch." },
          { "@type": "HowToStep", position: 4, name: "Apply SAY100 at Checkout", text: "On the payment screen, locate the coupon code field. Type or paste SAY100 and click Apply." },
          { "@type": "HowToStep", position: 5, name: "Complete Payment", text: "The discount will be applied instantly. Confirm the reduced price and complete your payment." },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.coupondaily.in/blog/pw-say100-coupon-code-jee-neet-foundation#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "Is PW coupon code SAY100 valid for JEE batches?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. PW coupon code SAY100 is valid for all Physics Wallah JEE batches including Arjuna JEE 2027 (Class 11), Lakshya JEE 2027 (Class 12), Prayas JEE dropper 2027, and IIT JAM batches on pw.live.",
            },
          },
          {
            "@type": "Question",
            name: "Does SAY100 work on Yakeen NEET 2.0 2027?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. SAY100 is a valid PW coupon code for Yakeen NEET 2.0 2027, the NEET dropper batch on pw.live. Apply SAY100 at the payment screen after selecting your plan.",
            },
          },
          {
            "@type": "Question",
            name: "Can I use SAY100 on PW Foundation batches for Class 6 to 10?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. SAY100 works on all PW Foundation batches for Class 6, 7, 8, 9, and 10 on pw.live, including CBSE, ICSE, and State Board Foundation batches.",
            },
          },
          {
            "@type": "Question",
            name: "Does SAY100 work on GATE, UPSC, or SSC batches?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "SAY100 is specifically valid for JEE, NEET, and Foundation batches on pw.live. For GATE Wallah, PW OnlyIAS UPSC, or SSC Wallah batches, use the universal ambassador code available on the homepage of coupondaily.in.",
            },
          },
          {
            "@type": "Question",
            name: "Is SAY100 a verified PW coupon code?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. SAY100 is a verified PW coupon code published by Priyanshu Shekhar, an Official PW Campus Ambassador from IIT Patna, appointed directly by Physics Wallah through their official ambassador program.",
            },
          },
          {
            "@type": "Question",
            name: "Can SAY100 be used on the PW app?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. SAY100 works on both pw.live (website) and the Physics Wallah app (Android and iOS). On the app, proceed to checkout after selecting your JEE, NEET, or Foundation batch, then enter SAY100 in the coupon field and tap Apply.",
            },
          },
          {
            "@type": "Question",
            name: "What should I do if SAY100 is not working?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "If SAY100 is not working: (1) confirm you are applying it on a JEE, NEET, or Foundation batch; (2) ensure you are on the payment screen — not the browse screen; (3) confirm you are logged in. If the issue persists, message Priyanshu on WhatsApp for the current active code.",
            },
          },
          {
            "@type": "Question",
            name: "pw coupon code SAY100 kaise use kare?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "pw.live ya PW app par jaayein. JEE, NEET ya Foundation batch select karein. Buy Now click karein, payment screen par coupon code field mein SAY100 type karein aur Apply click karein. Discount turant apply ho jaayegi.",
            },
          },
        ],
      },
    ],
  };
}

const SAY100_BATCHES = [
  {
    exam: "JEE",
    batches: ["Arjuna JEE 2027 (Class 11)", "Lakshya JEE 2027 (Class 12)", "Prayas JEE 2027 (Dropper)", "IIT JAM 2027"],
    valid: true,
  },
  {
    exam: "NEET",
    batches: ["Yakeen NEET 2.0 2027 (Dropper)", "Lakshya NEET 2027 (Class 12)", "Arjuna NEET 2027 (Class 11)"],
    valid: true,
  },
  {
    exam: "Foundation",
    batches: ["Class 6 Foundation", "Class 7 Foundation", "Class 8 – Neev 2027", "Class 9 – Neev 2027", "Class 10 – Udaan 2027"],
    valid: true,
  },
  {
    exam: "GATE / ESE",
    batches: ["GATE Wallah batches", "ESE / AE-JE batches"],
    valid: false,
  },
  {
    exam: "UPSC",
    batches: ["PW OnlyIAS batches", "UPPSC, BPSC, MPPSC batches"],
    valid: false,
  },
  {
    exam: "SSC / Railway",
    batches: ["SSC CGL, SSC JE", "RRB JE, AE JE batches"],
    valid: false,
  },
];

export default async function SAY100CouponPage() {
  const data = await getSiteData();
  const jsonLd = buildJsonLd(data);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="blog-article-page">
        <header className="blog-article-header">
          <div className="container">
            <div className="blog-article-tag">JEE · NEET · Foundation</div>
            <h1 className="blog-article-h1">
              SAY100 PW Coupon Code – JEE, NEET &amp; Foundation Batch Discount (2027)
            </h1>
            <div className="blog-article-meta">
              <span>By Priyanshu Shekhar – Official PW Campus Ambassador, IIT Patna</span>
              <span>August 23, 2026</span>
              <span>6 min read</span>
            </div>
          </div>
        </header>

        <div className="container">
          <nav aria-label="Breadcrumb" style={{ marginBottom: 16, fontSize: 13, color: "var(--text-secondary)" }}>
            <Link href="/" style={{ color: "var(--text-secondary)", textDecoration: "none" }}>Home</Link>
            <span style={{ margin: "0 6px" }}>›</span>
            <Link href="/blog" style={{ color: "var(--text-secondary)", textDecoration: "none" }}>Blog</Link>
            <span style={{ margin: "0 6px" }}>›</span>
            <span style={{ color: "var(--text-primary)", fontWeight: 500 }}>SAY100 PW Coupon Code</span>
          </nav>

          <article className="blog-article-body">

            <p>
              <strong>SAY100</strong> is an active PW coupon code specifically valid for{" "}
              <strong>JEE, NEET, and Foundation batches</strong> on pw.live and the PW app. If you
              are enrolling in Arjuna JEE 2027, Lakshya NEET 2027, Yakeen NEET 2.0 2027 (dropper),
              or any Foundation batch for Class 6–10, SAY100 is a code to try at checkout.
            </p>
            <p>
              <strong>Important:</strong> SAY100 is a category-specific code — it is scoped to JEE,
              NEET, and Foundation batches only. It does not apply to GATE, UPSC, SSC, or Banking
              batches. See the eligibility table below before applying.
            </p>

            {/* Primary CTA */}
            <div className="blog-coupon-box">
              <div className="blog-coupon-box-code">SAY100</div>
              <div className="blog-coupon-box-label">
                Valid for PW JEE, NEET &amp; Foundation batches on pw.live
              </div>
              <div style={{ marginTop: 12 }}>
                <CopyCouponButton couponCode="SAY100" id="blog-say100-copy-top" className="btn-primary" />
              </div>
            </div>

            {/* Eligibility table */}
            <h2>Which PW Batches Does SAY100 Apply To?</h2>
            <p>
              Here is the full eligibility breakdown — green means SAY100 works, grey means use the
              universal ambassador code instead:
            </p>

            <div style={{ overflowX: "auto", marginBottom: 28 }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14, lineHeight: 1.7 }}>
                <thead>
                  <tr style={{ background: "var(--bg-card)", borderBottom: "2px solid var(--border)" }}>
                    <th style={{ padding: "10px 14px", textAlign: "left" }}>Exam Category</th>
                    <th style={{ padding: "10px 14px", textAlign: "left" }}>Batches Covered</th>
                    <th style={{ padding: "10px 14px", textAlign: "center" }}>Code to Use</th>
                  </tr>
                </thead>
                <tbody>
                  {SAY100_BATCHES.map((row, i) => (
                    <tr
                      key={row.exam}
                      style={{
                        background: i % 2 === 0 ? "transparent" : "var(--bg-card)",
                        borderBottom: "1px solid var(--border)",
                      }}
                    >
                      <td style={{ padding: "10px 14px", fontWeight: 600 }}>{row.exam}</td>
                      <td style={{ padding: "10px 14px", color: "var(--text-secondary)" }}>
                        {row.batches.join(", ")}
                      </td>
                      <td style={{ padding: "10px 14px", textAlign: "center" }}>
                        {row.valid ? (
                          <span style={{ background: "#16a34a", color: "#fff", borderRadius: 4, padding: "2px 10px", fontWeight: 700, fontSize: 12 }}>
                            SAY100
                          </span>
                        ) : (
                          <span style={{ background: "var(--accent-muted, #1e293b)", color: "var(--accent)", border: "1px solid var(--accent)", borderRadius: 4, padding: "2px 10px", fontWeight: 700, fontSize: 12, letterSpacing: "0.02em" }}>
                            {data.codes.universal}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p>
              For GATE, UPSC, SSC, Banking, CA, and all other categories, use the universal
              ambassador code <strong>{data.codes.universal}</strong> by Priyanshu — it works on
              every batch on pw.live.
            </p>

            {/* JEE */}
            <h2>SAY100 for JEE – Arjuna JEE 2027, Lakshya JEE 2027 &amp; Prayas Dropper</h2>
            <p>
              SAY100 is valid on all Physics Wallah JEE preparation batches. Choose the right batch
              based on your current class and exam status:
            </p>
            <ul>
              <li>
                <strong>Arjuna JEE 2027</strong> – Two-year program for Class 11 students. Covers
                the complete JEE Main + Advanced syllabus across both Class 11 and 12. Best if you
                are starting preparation early with a full two-year runway.
              </li>
              <li>
                <strong>Lakshya JEE 2027</strong> – One-year intensive program for Class 12 students
                targeting JEE in the current exam cycle. Live lectures, PYQ revision, and mock tests.
              </li>
              <li>
                <strong>Prayas JEE 2027 (Dropper)</strong> – For students who appeared for JEE and
                are taking another attempt. Revision-heavy with advanced problem sets and strategy
                sessions.
              </li>
              <li>
                <strong>IIT JAM 2027</strong> – For science graduates targeting IIT JAM. SAY100
                applies on IIT JAM batches as well.
              </li>
            </ul>
            <p>
              Apply SAY100 at the payment screen after selecting your plan (Base, Infinity, or
              Infinity Pro). The code works across all plan variants for JEE batches.
            </p>

            {/* NEET */}
            <h2>SAY100 for NEET – Yakeen NEET 2.0 2027, Lakshya NEET &amp; Arjuna NEET</h2>
            <p>
              SAY100 covers the full range of PW NEET batches. The most searched NEET batch for
              2026–27 is <strong>Yakeen NEET 2.0 2027</strong> — the dedicated dropper batch for
              students retaking NEET. SAY100 is valid for this batch.
            </p>
            <ul>
              <li>
                <strong>Yakeen NEET 2.0 2027</strong> – Strictly for NEET repeaters. Not a beginner
                course — it assumes Class 11 &amp; 12 content is familiar and focuses on high-level
                revision, NCERT mastery, full-length mocks, and exam strategy.
              </li>
              <li>
                <strong>Lakshya NEET 2027</strong> – One-year program for Class 12 students
                targeting NEET this academic cycle. Comprehensive NCERT coverage with live classes.
              </li>
              <li>
                <strong>Arjuna NEET 2027</strong> – Two-year program for Class 11 students building
                from fundamentals for NEET 2027.
              </li>
            </ul>
            <p>
              <strong>Common mistake:</strong> NEET students often apply codes on the browse screen
              before selecting a plan. The coupon field only activates on the actual payment screen —
              after you have logged in, selected a batch, chosen a plan, and clicked Buy Now. Apply
              SAY100 only at that step.
            </p>

            {/* Foundation */}
            <h2>SAY100 for Foundation – Class 6 to Class 10 Batches</h2>
            <p>
              SAY100 also works on all PW Foundation batches for school students. Whether you are in
              Class 6 or Class 10, the code is valid on Foundation courses on pw.live covering CBSE,
              ICSE, and State Board syllabi.
            </p>
            <ul>
              <li>
                <strong>Class 6 &amp; 7 Foundation</strong> – Science and Mathematics with
                CBSE/ICSE alignment and early Olympiad exposure.
              </li>
              <li>
                <strong>Class 8 Foundation (Neev 2027)</strong> – Deeper concept building with board
                exam preparation and Olympiad content.
              </li>
              <li>
                <strong>Class 9 Foundation (Neev 2027)</strong> – Board exam preparation combined
                with early JEE/NEET concept introduction.
              </li>
              <li>
                <strong>Class 10 Foundation (Udaan 2027)</strong> – Board exam intensive with
                JEE/NEET readiness modules to prepare for the Class 11 transition.
              </li>
            </ul>

            {/* How to use */}
            <h2>How to Apply SAY100 on pw.live – Step by Step</h2>
            <ol>
              <li>Copy <strong>SAY100</strong> using the Copy button at the top of this page.</li>
              <li>Open <strong>pw.live</strong> in your browser or launch the PW app.</li>
              <li>Navigate to the <strong>JEE, NEET, or Foundation</strong> section and select your batch.</li>
              <li>Choose your plan variant and click <strong>Buy Now</strong> / <strong>Enroll Now</strong>.</li>
              <li>On the payment screen, find the coupon field. Enter <strong>SAY100</strong> and click <strong>Apply</strong>.</li>
              <li>The discount is applied immediately. Complete payment at the reduced price.</li>
            </ol>

            {/* Universal code secondary */}
            <div style={{ marginTop: 24, padding: "16px 20px", background: "var(--bg-card)", borderRadius: 10, border: "1px solid var(--border)" }}>
              <p style={{ margin: 0, fontSize: 14, color: "var(--text-secondary)" }}>
                <strong style={{ color: "var(--text-primary)" }}>Also available – Universal Ambassador Code:</strong>{" "}
                If SAY100 does not apply to your batch, or you are enrolling in GATE, UPSC, SSC, CA,
                Banking, or any other category, use Priyanshu&apos;s verified universal ambassador
                code{" "}
                <strong style={{ color: "var(--accent)" }}>{data.codes.universal}</strong> — it works
                on every batch on pw.live.
              </p>
              <div style={{ marginTop: 12 }}>
                <CopyCouponButton couponCode={data.codes.universal} id="blog-say100-universal-copy" className="btn-outline" />
              </div>
            </div>

            {/* FAQ */}
            <h2>Frequently Asked Questions – SAY100 PW Coupon Code</h2>

            <h3>Is SAY100 a verified PW coupon code?</h3>
            <p>
              Yes. SAY100 is a verified PW coupon code for JEE, NEET, and Foundation batches. It is
              published here by Priyanshu Shekhar, an Official PW Campus Ambassador from IIT Patna,
              appointed directly by Physics Wallah through their official campus ambassador program.
            </p>

            <h3>Does SAY100 work on Yakeen NEET 2.0 2027?</h3>
            <p>
              Yes. SAY100 is valid for Yakeen NEET 2.0 2027 — the dropper batch for students
              repeating NEET. Apply it on the payment screen after selecting your plan on pw.live or
              the PW app.
            </p>

            <h3>Can I use SAY100 on Arjuna JEE 2027?</h3>
            <p>
              Yes. SAY100 works on Arjuna JEE 2027, Lakshya JEE 2027, and the Prayas JEE dropper
              batch. Apply it at checkout on pw.live.
            </p>

            <h3>Does SAY100 work on GATE or UPSC batches?</h3>
            <p>
              SAY100 is specifically for JEE, NEET, and Foundation batches. For GATE Wallah, PW
              OnlyIAS (UPSC), SSC Wallah, or Banking Wallah batches, use the universal ambassador
              code <strong>{data.codes.universal}</strong> — available on the homepage of
              coupondaily.in.
            </p>

            <h3>What if SAY100 shows as invalid at checkout?</h3>
            <p>
              Check: (1) you are applying the code on a JEE, NEET, or Foundation batch; (2) you are
              on the payment screen, not the batch browse screen; (3) you are logged into your PW
              account. If the issue persists, message Priyanshu on WhatsApp for the current active
              code for your specific batch.
            </p>

            <h3>pw coupon code SAY100 kaise use kare?</h3>
            <p>
              pw.live ya PW app par jaayein. JEE, NEET ya Foundation batch select karein. Buy Now
              click karein. Payment screen par coupon code field mein <strong>SAY100</strong> type
              karein aur Apply click karein. Discount turant apply ho jaayegi.
            </p>

            {/* Bottom CTA */}
            <div style={{ marginTop: 32 }}>
              <div className="blog-coupon-box">
                <div className="blog-coupon-box-code">SAY100</div>
                <div className="blog-coupon-box-label">
                  JEE · NEET · Foundation – Apply at checkout on pw.live
                </div>
                <div style={{ marginTop: 12 }}>
                  <CopyCouponButton couponCode="SAY100" id="blog-say100-copy-bottom" className="btn-primary" />
                </div>
              </div>
            </div>

            <div style={{ marginTop: 32, display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link href="/pw-jee-coupon-code" className="btn-outline">PW JEE Coupon Codes</Link>
              <Link href="/pw-neet-coupon-code" className="btn-outline">PW NEET Coupon Codes</Link>
              <Link href="/blog/pw-foundation-coupon-code-class-6-to-10" className="btn-outline">Foundation Coupon Guide</Link>
              <a
                href="https://wa.me/message/MU75BTWC3XWUK1"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                WhatsApp Priyanshu
              </a>
            </div>

            <div style={{ marginTop: 32, paddingTop: 24, borderTop: "1px solid var(--border)" }}>
              <p style={{ fontSize: 13, color: "var(--text-muted)" }}>
                Last updated: August 23, 2026 · Written by Priyanshu Shekhar, Official PW Campus
                Ambassador, IIT Patna · SAY100 is valid for JEE, NEET &amp; Foundation batches on
                pw.live.
              </p>
            </div>
          </article>
        </div>
      </div>
    </>
  );
}
