import Link from "next/link";
import CopyCouponButton from "../../components/CopyCouponButton";
import { getSiteData } from "../../../lib/siteData";

export const metadata = {
  title: "SkillsWallah AI Engineer Program 2026: Fees, Curriculum and Coupon Code",
  description:
    "Complete guide to the SkillsWallah AI Engineer Program on Physics Wallah (PW Skills). Starts November 30, 2026 at Rs. 8,999 in Hinglish. Covers Python, SQL, Machine Learning, Generative AI curriculum, and how to apply the PW coupon code.",
  openGraph: {
    title: "SkillsWallah AI Engineer Program 2026: Fees, Curriculum and Coupon Code",
    description:
      "SkillsWallah AI Engineer Program starts November 30, 2026 at Rs. 8,999 (50% off). Full curriculum breakdown from Excel and Python to LLMs and GenAI, plus ambassador coupon stacking.",
    url: "https://www.coupondaily.in/blog/pw-skillswallah-ai-engineer-program-coupon-code",
    siteName: "CouponDaily",
    type: "article",
    images: [
      {
        url: "https://www.coupondaily.in/og-image.png",
        width: 1200,
        height: 630,
        alt: "SkillsWallah AI Engineer Program Coupon Code",
      },
    ],
    locale: "en_IN",
  },
  alternates: {
    canonical: "https://www.coupondaily.in/blog/pw-skillswallah-ai-engineer-program-coupon-code",
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting",
      "@id": "https://www.coupondaily.in/blog/pw-skillswallah-ai-engineer-program-coupon-code#article",
      headline: "SkillsWallah AI Engineer Program 2026: Fees, Curriculum and Coupon Code",
      image: "https://www.coupondaily.in/og-image.png",
      url: "https://www.coupondaily.in/blog/pw-skillswallah-ai-engineer-program-coupon-code",
      datePublished: "2026-11-25",
      dateModified: "2026-11-25T16:00:00.000Z",
      author: {
        "@type": "Person",
        name: "Priyanshu Shekhar",
        url: "https://www.coupondaily.in/about",
        jobTitle: "an Official PW Campus Ambassador",
        affiliation: {
          "@type": "Organization",
          name: "Physics Wallah",
          url: "https://pw.live",
        },
      },
      publisher: {
        "@type": "Organization",
        name: "CouponDaily",
        url: "https://www.coupondaily.in",
        logo: {
          "@type": "ImageObject",
          url: "https://www.coupondaily.in/og-image.png",
        },
      },
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.coupondaily.in/blog/pw-skillswallah-ai-engineer-program-coupon-code",
      },
      isPartOf: { "@id": "https://www.coupondaily.in/#website" },
      inLanguage: "en-IN",
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.coupondaily.in/blog/pw-skillswallah-ai-engineer-program-coupon-code#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.coupondaily.in" },
        { "@type": "ListItem", position: 2, name: "Blog", item: "https://www.coupondaily.in/blog" },
        {
          "@type": "ListItem",
          position: 3,
          name: "SkillsWallah AI Engineer Program",
          item: "https://www.coupondaily.in/blog/pw-skillswallah-ai-engineer-program-coupon-code",
        },
      ],
    },
  ],
};

export default async function SkillsWallahAiEngineerPage() {
  const data = await getSiteData();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <div className="blog-article-page">
        <header className="blog-article-header">
          <div className="container">
            <div className="blog-article-tag">PW Skills &amp; AI</div>
            <h1 className="blog-article-h1">
              SkillsWallah AI Engineer Program: Fees, Curriculum, and Coupon Code
            </h1>
            <div className="blog-article-meta">
              <span>By Priyanshu Shekhar</span>
              <span>November 25, 2026</span>
              <span>6 min read</span>
            </div>
          </div>
        </header>

        <div className="container">
          <nav aria-label="Breadcrumb" style={{ marginBottom: 16, fontSize: 13, color: "var(--text-secondary)" }}>
            <Link href="/" style={{ color: "var(--text-secondary)", textDecoration: "none" }}>Home</Link>
            <span style={{ margin: "0 6px" }}>/</span>
            <Link href="/blog" style={{ color: "var(--text-secondary)", textDecoration: "none" }}>Blog</Link>
            <span style={{ margin: "0 6px" }}>/</span>
            <span style={{ color: "var(--text-primary)", fontWeight: 600 }}>SkillsWallah AI Engineer Program</span>
          </nav>

          <article className="blog-article-body">
            <div className="blog-coupon-box">
              <div className="blog-coupon-box-code">{data.codes.universal}</div>
              <div className="blog-coupon-box-label">
                Apply this PW coupon code at checkout on pw.live or the PW app for extra savings on the SkillsWallah AI Engineer Program
              </div>
              <div style={{ marginTop: 12 }}>
                <CopyCouponButton
                  couponCode={data.codes.universal}
                  id="blog-skillswallah-ai-copy"
                  className="btn-primary"
                />
              </div>
            </div>

            <p>
              Physics Wallah has opened enrollments for the <strong>SkillsWallah AI Engineer Program</strong>, starting on <strong>30th November 2026</strong>. Listed under the SkillsWallah vertical, the program is taught in Hinglish and is currently priced at <strong>Rs. 8,999</strong> (down from Rs. 17,999, a 50% limited-time reduction). Here is a practical breakdown of what the course covers, how the curriculum progresses, who should join it, and how you can apply the ambassador code at checkout.
            </p>

            <h2>SkillsWallah AI Engineer Program: Batch Snapshot</h2>
            <div style={{ overflowX: "auto", marginBottom: 16 }}>
              <table
                style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}
                aria-label="SkillsWallah AI Engineer Program details"
              >
                <thead>
                  <tr style={{ background: "var(--pw-yellow-light)", borderBottom: "2px solid var(--pw-yellow)" }}>
                    <th style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: "var(--text-primary)" }}>Detail</th>
                    <th style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: "var(--text-primary)" }}>Information</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { label: "Program Name", value: "SkillsWallah AI Engineer Program" },
                    { label: "Category", value: "Skills / AI & Data Engineering" },
                    { label: "Start Date", value: "30th November 2026" },
                    { label: "Medium", value: "Hinglish" },
                    { label: "Current Offer Price", value: "Rs. 8,999 (Original Rs. 17,999 - 50% OFF)" },
                    { label: "Duration", value: "12-month structured roadmap" },
                    { label: "Format", value: "Live online classes + recorded backups + hands-on labs" },
                    { label: "PW Coupon Code", value: `${data.codes.universal} (extra discount at checkout)` },
                  ].map((row, i) => (
                    <tr
                      key={i}
                      style={{
                        borderBottom: "1px solid var(--border)",
                        background: i % 2 === 0 ? "var(--bg-white)" : "var(--bg-light)",
                      }}
                    >
                      <td style={{ padding: "10px 14px", color: "var(--text-primary)", fontWeight: 600 }}>{row.label}</td>
                      <td style={{ padding: "10px 14px", color: "var(--text-secondary)" }}>{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2>Curriculum Breakdown: What You Actually Learn</h2>
            <p>
              Unlike short two-week AI tool workshops, the SkillsWallah AI Engineer Program is built as a multi-level roadmap that runs over roughly 12 months. It starts from basic data handling and moves step by step into Python, SQL, Machine Learning, and Generative AI. Each level ends with module assessments and an exit certification so you have tangible proof of progress along the way.
            </p>
            <ul>
              <li>
                <strong>Level 1 - Productivity &amp; Analytics Foundation:</strong> Starts with Microsoft Excel, spreadsheet data organization, and core analytical workflows. Useful if you are starting from a non-technical or beginner background.
              </li>
              <li>
                <strong>Level 2 - Python Programming Fundamentals:</strong> Covers Python syntax, logic building, functions, and data structures needed for data manipulation and scripting.
              </li>
              <li>
                <strong>Level 3 - SQL &amp; Business Intelligence:</strong> Focuses on writing SQL queries, joins, aggregations, and building dashboards and reports. Includes an exit certification as a Certified SQL &amp; BI Professional.
              </li>
              <li>
                <strong>Level 4 - Data Analytics with Python:</strong> Hands-on work with NumPy, Pandas, and data visualization libraries to clean, analyze, and present real datasets.
              </li>
              <li>
                <strong>Level 5 - Machine Learning:</strong> Classical supervised and unsupervised ML algorithms, model evaluation, and predictive modeling projects.
              </li>
              <li>
                <strong>Level 6 - Generative AI &amp; LLMs:</strong> Covers Prompt Engineering, Large Language Models (LLMs), Retrieval-Augmented Generation (RAG), and building practical GenAI applications.
              </li>
            </ul>
            <p>
              Along with technical modules, the program includes end-to-end capstone projects where you build and deploy real AI and data pipelines for your portfolio, plus placement readiness support such as resume and LinkedIn profile building, aptitude preparation, and mock technical and HR interviews. Live doubt-clearing sessions and community Q&amp;A support are included to help debug code.
            </p>

            <h2>Frequently Asked Questions</h2>
            <h3>What is the PW coupon code for the SkillsWallah AI Engineer Program?</h3>
            <p>
              Apply the verified PW Campus Ambassador code <strong>{data.codes.universal}</strong> in the Apply Coupon box at checkout on pw.live to claim an extra discount on top of the Rs. 8,999 offer price.
            </p>
            <h3>Do I need prior coding experience to join SkillsWallah AI Engineer Program?</h3>
            <p>
              No. Level 1 begins with Microsoft Excel and Level 2 teaches Python from syntax and logic fundamentals before moving into SQL, Machine Learning, and Generative AI.
            </p>

            <h2>Who Should Enroll in This Program?</h2>
            <p>
              Because the curriculum begins with Excel and basic Python before moving into ML and GenAI, it works well for three groups:
            </p>
            <ul>
              <li>
                <strong>College students (B.Tech, BCA, B.Sc, MCA):</strong> Who want structured, project-backed AI and data skills alongside semester classes without paying Rs. 50,000+ at bootcamp platforms.
              </li>
              <li>
                <strong>Fresh graduates preparing for tech roles:</strong> Who need portfolio projects in SQL, ML, and RAG-based AI apps rather than just theoretical coursework.
              </li>
              <li>
                <strong>Working professionals switching careers:</strong> Who prefer Hinglish instruction with recorded backup lectures so they can study after office hours.
              </li>
            </ul>
            <p>
              If you already have years of production Machine Learning experience and only want deep research papers, this beginner-to-intermediate roadmap will move too slowly for you. For most students and early-career engineers, however, having all six levels under one Rs. 8,999 enrollment is practical.
            </p>

            <h2>How to Apply the PW Coupon Code on SkillsWallah</h2>
            <p>
              The current Rs. 8,999 tag already reflects the 50% seasonal discount on pw.live. You can still enter the ambassador coupon code at checkout for additional savings:
            </p>
            <ol>
              <li>Open pw.live or the Physics Wallah app and navigate to the SkillsWallah / PW Skills section.</li>
              <li>Select <strong>SkillsWallah AI Engineer Program</strong> (starting 30th Nov 2026) and click Buy Now.</li>
              <li>On the checkout summary page, locate the Apply Coupon field.</li>
              <li>Enter <strong>{data.codes.universal}</strong> and click Apply.</li>
              <li>Verify the updated payable amount and complete your payment.</li>
            </ol>

            <div style={{ marginTop: 24, padding: "16px 20px", background: "var(--bg-light)", borderRadius: 8, borderLeft: "4px solid var(--pw-yellow)" }}>
              <p style={{ margin: 0, fontSize: 14, color: "var(--text-secondary)" }}>
                Looking for discounts on other PW Skills courses like Web Development, Data Science, or Java? Check our{" "}
                <Link href="/pw-skills-coupon-code" style={{ color: "var(--link)", fontWeight: 600 }}>
                  PW Skills Coupon Code
                </Link>{" "}
                page for active codes and batch details.
              </p>
            </div>

            <div style={{ marginTop: 32, display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link href="/coupons" className="btn-primary">
                View All Coupon Codes
              </Link>
              <a
                href="https://wa.me/message/MU75BTWC3XWUK1"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                Ask on WhatsApp
              </a>
            </div>

            <div style={{ marginTop: 32, paddingTop: 24, borderTop: "1px solid var(--border)" }}>
              <p style={{ fontSize: 13, color: "var(--text-muted)" }}>
                Last updated: November 25, 2026. Written by Priyanshu Shekhar, Official PW Campus Ambassador, IIT Patna.
              </p>
            </div>
          </article>
        </div>
      </div>
    </>
  );
}
