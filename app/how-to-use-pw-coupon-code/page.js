import Link from "next/link";
import { getSiteData } from "../../lib/siteData";
import { formatDate } from "../../lib/formatDate";

export const metadata = {
  title: "How to Use PW Coupon Code on pw.live – Step by Step Guide | Priyanshu",
  description:
    "Complete step-by-step guide on how to use the current PW coupon code on pw.live. How to apply PW coupon code on app, troubleshoot errors, and save up to ₹5000. By Priyanshu – an Official PW Campus Ambassador.",
  authors: [{ name: "Priyanshu Shekhar", url: "https://www.coupondaily.in/about" }],
  alternates: { canonical: "https://www.coupondaily.in/how-to-use-pw-coupon-code" },
  openGraph: {
    type: "article",
    locale: "en_IN",
    url: "https://www.coupondaily.in/how-to-use-pw-coupon-code",
    siteName: "CouponDaily – PW Coupon Code 2026",
    title: "How to Use PW Coupon Code – Step by Step Guide",
    description:
      "Learn exactly how to apply the current PW coupon code on pw.live and the PW app. Includes troubleshooting for common errors. By Priyanshu – an Official PW Campus Ambassador.",
    images: [{ url: "/priyanshu.jpg", width: 800, height: 800, alt: "Priyanshu – How to Use PW Coupon Code" }],
  },
};

function buildJsonLd(data) {
  const code = data.codes.universal;
  const lastVerified = data.couponCodes.primary.lastVerified;
  return {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.coupondaily.in/how-to-use-pw-coupon-code#webpage",
      url: "https://www.coupondaily.in/how-to-use-pw-coupon-code",
      name: "How to Use PW Coupon Code on pw.live – Step by Step Guide",
      description: `Step-by-step guide on how to apply the PW coupon code (${code}) on pw.live and the Physics Wallah app to save up to ₹5000.`,
      isPartOf: { "@id": "https://www.coupondaily.in/#website" },
      author: { "@id": "https://www.coupondaily.in/#person" },
      inLanguage: "en-IN",
      datePublished: "2026-01-15",
      dateModified: lastVerified,
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.coupondaily.in/how-to-use-pw-coupon-code#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.coupondaily.in" },
        { "@type": "ListItem", position: 2, name: "PW Coupon Code", item: "https://www.coupondaily.in/pw-coupon-code" },
        { "@type": "ListItem", position: 3, name: "How to Use PW Coupon Code", item: "https://www.coupondaily.in/how-to-use-pw-coupon-code" },
      ],
    },
    {
      "@type": "HowTo",
      "@id": "https://www.coupondaily.in/how-to-use-pw-coupon-code#howto",
      name: "How to Use PW Coupon Code on pw.live",
      description: `Step-by-step instructions to apply the PW coupon code (${code}) at checkout on pw.live and save up to ₹5000.`,
      totalTime: "PT2M",
      step: [
        { "@type": "HowToStep", position: 1, name: "Get the Coupon Code", text: `Visit coupondaily.in/pw-coupon-code and copy the current code (${code}). You can click the Copy Code button — the code is saved to your clipboard automatically.` },
        { "@type": "HowToStep", position: 2, name: "Open pw.live", text: "Go to pw.live in your browser or open the Physics Wallah app on your phone. Make sure you are logged in to your PW account before proceeding." },
        { "@type": "HowToStep", position: 3, name: "Select Your Batch", text: "Browse the course listing and click on the batch you want to enrol in — JEE, NEET, GATE, UPSC, SSC, or any other. Click the Enrol / Buy Now button." },
        { "@type": "HowToStep", position: 4, name: "Go to Checkout", text: "You will be taken to the order summary or checkout page. Review the batch name and price before proceeding." },
        { "@type": "HowToStep", position: 5, name: "Find the Coupon Code Field", text: "On the checkout page, look for a field labelled Coupon Code, Promo Code, or Have a Code? Tap or click on it to open the input box." },
        { "@type": "HowToStep", position: 6, name: "Enter the Code and Apply", text: `Paste or type ${code} into the coupon code field and click Apply or Redeem. The discount will be applied to your order total immediately.` },
        { "@type": "HowToStep", position: 7, name: "Confirm and Pay", text: "Verify the reduced price shown on screen. If the discount has been applied, proceed to complete the payment using UPI, card, or net banking." },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.coupondaily.in/how-to-use-pw-coupon-code#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "Where do I enter the PW coupon code?",
          acceptedAnswer: { "@type": "Answer", text: `You enter the PW coupon code on the checkout page on pw.live. After selecting your batch and clicking Enrol, look for the Coupon Code or Promo Code field on the payment screen. Type or paste ${code} and click Apply.` },
        },
        {
          "@type": "Question",
          name: "My PW coupon code is not working. What do I do?",
          acceptedAnswer: { "@type": "Answer", text: `If the code ${code} is not working, try these steps: (1) Make sure you are entering it on the correct page — it only applies at checkout, not on the course detail page. (2) Check if the code is entered correctly with no extra spaces. (3) The code may have hit its usage cap and been replaced — check this page for the current one, or message Priyanshu on WhatsApp.` },
        },
        {
          "@type": "Question",
          name: "Can I use the PW coupon code on the app?",
          acceptedAnswer: { "@type": "Answer", text: `Yes. The code ${code} works on both pw.live (website) and the Physics Wallah mobile app. Look for the coupon code field during checkout in the app the same way as on the website.` },
        },
        {
          "@type": "Question",
          name: "Can I use the PW coupon code after paying?",
          acceptedAnswer: { "@type": "Answer", text: "No. The coupon code must be applied before completing the payment. Once a transaction is complete, the discount cannot be applied retroactively. Always enter the code before clicking Pay." },
        },
        {
          "@type": "Question",
          name: "Does the PW coupon code work on all PW batches?",
          acceptedAnswer: { "@type": "Answer", text: `Yes. The code ${code} works on all batches on pw.live — JEE, NEET, GATE, UPSC, SSC, Banking, CA, MBA, UGC NET, IIT JAM, CLAT, Railway, Foundation, and Skill courses.` },
        },
        {
          "@type": "Question",
          name: "Is there a limit on how many times I can use the PW coupon code?",
          acceptedAnswer: { "@type": "Answer", text: "Typically each PW account can use the code once per batch purchase. If you are buying multiple batches, contact Priyanshu on WhatsApp to confirm usage limits for your account." },
        },
      ],
    },
  ],
  };
}

function getSteps(code) {
  return [
  { num: 1, title: "Get the Code", desc: `Visit coupondaily.in and copy ${code} using the Copy Code button.` },
  { num: 2, title: "Open pw.live", desc: "Go to pw.live in your browser or open the PW app. Log in to your account." },
  { num: 3, title: "Select Your Batch", desc: "Browse to your desired batch — JEE, NEET, GATE, UPSC, SSC or any other — and click Enrol." },
  { num: 4, title: "Go to Checkout", desc: "Review the order summary page. Confirm the batch name and price." },
  { num: 5, title: "Find the Coupon Field", desc: "Look for the Coupon Code or Have a Code? field on the checkout screen." },
  { num: 6, title: "Enter & Apply", desc: `Paste ${code} and click Apply. The discount applies instantly.` },
  { num: 7, title: "Confirm & Pay", desc: "Verify the discounted price. Complete payment via UPI, card, or net banking." },
  ];
}

function getTroubleshoot(code) {
  return [
  { issue: "Code shows as invalid", fix: `Check for extra spaces. The current code is ${code}. Try copying it directly from the copy button. It may also have been replaced with a new one if it hit its usage cap — check this page for the latest.` },
  { issue: "Discount not showing", fix: "Make sure you clicked the Apply button after entering the code. The discount only shows after you tap Apply." },
  { issue: "Code not working on app", fix: "Update the PW app to the latest version. Older versions may not show the coupon field. Then retry at checkout." },
  { issue: "Field not visible at checkout", fix: "Scroll down on the checkout page — the coupon field is sometimes below the payment options. On the app, look for a small text link labelled Have a coupon?" },
  { issue: "Still not working", fix: "Message Priyanshu on WhatsApp. He will personally confirm the latest working code for your specific batch." },
  ];
}

export default async function HowToUsePWCouponCodePage() {
  const data = await getSiteData();
  const { ambassador } = data;
  const code = data.codes.universal;
  const jsonLd = buildJsonLd(data);
  const STEPS = getSteps(code);
  const TROUBLESHOOT = getTroubleshoot(code);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div style={{ paddingBottom: 80 }}>

        {/* Breadcrumb */}
        <div style={{ padding: "12px 0 0", borderBottom: "1px solid var(--border)" }}>
          <div className="container">
            <nav aria-label="Breadcrumb" style={{ fontSize: 13, color: "var(--text-muted)" }}>
              <Link href="/" style={{ color: "var(--text-muted)", textDecoration: "none" }}>Home</Link>
              <span style={{ margin: "0 6px" }}>›</span>
              <Link href="/pw-coupon-code" style={{ color: "var(--text-muted)", textDecoration: "none" }}>PW Coupon Code</Link>
              <span style={{ margin: "0 6px" }}>›</span>
              <span style={{ color: "var(--text-secondary)" }}>How to Use PW Coupon Code</span>
            </nav>
          </div>
        </div>

        {/* Hero */}
        <section className="hero-section" aria-label="How to Use PW Coupon Code">
          <div className="container">
            <div className="hero-top">
              <div className="hero-badge-strip">
                <span className="hero-badge">✓ Step-by-Step Guide</span>
                <span className="hero-badge">✓ pw.live + App</span>
                <span className="hero-badge">✓ Troubleshooting</span>
              </div>
              <h1 className="hero-h1">How to Use PW Coupon Code on pw.live</h1>
              <p className="hero-subtext">
                A complete step-by-step guide to applying PW coupon code <strong>{data.codes.universal}</strong> on pw.live and the Physics Wallah app — by Priyanshu, Official PW Campus Ambassador | IIT Patna.
              </p>
              <p style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 8 }}>
                Code last verified: {formatDate(data.couponCodes.primary.lastVerified)} · Takes 2 minutes
              </p>
            </div>
          </div>
        </section>

        {/* Steps */}
        <section className="section section-border" aria-labelledby="howto-steps">
          <div className="container">
            <h2 id="howto-steps" className="section-heading">Step-by-Step: How to Apply PW Coupon Code</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
              {STEPS.map((step, i, arr) => (
                <div
                  key={step.num}
                  style={{
                    display: "flex",
                    gap: 20,
                    padding: "20px 0",
                    borderBottom: i < arr.length - 1 ? "1px solid var(--border)" : "none",
                    alignItems: "flex-start",
                  }}
                >
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: "50%",
                      background: "var(--pw-yellow)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 800,
                      fontSize: 15,
                      flexShrink: 0,
                      color: "var(--pw-black)",
                    }}
                    aria-label={`Step ${step.num}`}
                  >
                    {step.num}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 4 }}>{step.title}</div>
                    <div style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.6 }}>{step.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick coupon code reminder */}
            <div style={{ background: "var(--pw-yellow-light)", border: "1px solid var(--pw-yellow)", borderRadius: 12, padding: 20, marginTop: 24, textAlign: "center" }}>
              <div style={{ fontSize: 13, color: "var(--text-secondary)", marginBottom: 4 }}>Your PW Coupon Code</div>
              <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: 3, color: "var(--pw-black)", marginBottom: 8 }}>{data.codes.universal}</div>
              <Link href="/pw-coupon-code" className="btn-primary" style={{ fontSize: 14 }}>
                Get Code + Copy
              </Link>
            </div>
          </div>
        </section>

        {/* On App Guide */}
        <section className="section section-border" aria-labelledby="app-guide">
          <div className="container">
            <h2 id="app-guide" className="section-heading">How to Apply PW Coupon Code on the App</h2>
            <p style={{ fontSize: 15, color: "var(--text-secondary)", marginBottom: 16, lineHeight: 1.8 }}>
              The Physics Wallah app has the same checkout flow as the website. Here is what is different on the app:
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                "Open the PW app and tap on the batch you want to join.",
                "Tap the Enrol or Buy Now button on the batch detail screen.",
                "On the payment screen, scroll down to find the Have a coupon? link or the Coupon Code input.",
                `Tap on it, type ${code}, and tap Apply.`,
                "The discount appears on the order summary. Tap Pay to complete your purchase.",
              ].map((tip, i) => (
                <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                  <span style={{ color: "var(--success)", fontWeight: 700, fontSize: 16, flexShrink: 0 }}>✓</span>
                  <span style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.6 }}>{tip}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Troubleshooting */}
        <section className="section section-border" aria-labelledby="troubleshoot">
          <div className="container">
            <h2 id="troubleshoot" className="section-heading">PW Coupon Code Not Working? Troubleshooting Guide</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
              {TROUBLESHOOT.map((item, i, arr) => (
                <div
                  key={i}
                  style={{
                    padding: "16px 0",
                    borderBottom: i < arr.length - 1 ? "1px solid var(--border)" : "none",
                  }}
                >
                  <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4, color: "var(--text-primary)" }}>
                    ⚠ {item.issue}
                  </div>
                  <div style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.6 }}>
                    Fix: {item.fix}
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 20 }}>
              <a
                href={ambassador.social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
                id="howto-wa"
              >
                Still stuck? Message Priyanshu on WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section section-border" aria-labelledby="howto-faq">
          <div className="container">
            <h2 id="howto-faq" className="section-heading">Frequently Asked Questions</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
              {[
                { q: "Where do I enter the PW coupon code?", a: "On the checkout page of pw.live — look for the Coupon Code or Have a Code? field after selecting your batch." },
                { q: "Can I apply the coupon code after paying?", a: "No. The code must be applied before completing payment. Once paid, it cannot be applied retroactively." },
                { q: "Does it work on the PW app?", a: `Yes. The same code (${code}) works on the Physics Wallah mobile app during checkout.` },
                { q: "Is there a limit on how many times I can use it?", a: "Each account can typically use the code once per purchase. For multiple purchases, message Priyanshu on WhatsApp." },
                { q: "How do I know the discount was applied?", a: "After clicking Apply, the order total on screen will decrease. If the price does not change, the code did not apply — check for typos or contact Priyanshu." },
              ].map((item, i, arr) => (
                <div key={i} style={{ padding: "16px 0", borderBottom: i < arr.length - 1 ? "1px solid var(--border)" : "none" }}>
                  <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{item.q}</div>
                  <div style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.6 }}>{item.a}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="section-dark" style={{ padding: "48px 0" }}>
          <div className="container" style={{ textAlign: "center" }}>
            <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>Ready to Apply Your Coupon?</h2>
            <p style={{ fontSize: 15, opacity: 0.85, marginBottom: 24 }}>
              Code <strong>{data.codes.universal}</strong> — saves ₹150 to ₹5000 on all PW batches.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/pw-coupon-code" className="btn-primary" id="howto-final-coupon">
                Get the Code
              </Link>
              <a href="https://pw.live" target="_blank" rel="noopener noreferrer" className="btn-whatsapp" id="howto-final-pw">
                Enrol on pw.live
              </a>
            </div>
          </div>
        </section>

      </div>
    </>
  );
}
