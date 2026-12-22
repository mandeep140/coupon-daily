import Link from "next/link";
import CopyCouponButton from "../../components/CopyCouponButton";
import { getSiteData } from "../../../lib/siteData";

export const metadata = {
  title: "PW Foundation Coupon Code 2026 – Discount for Class 6, 7, 8, 9 & 10 Batches",
  description:
    "Get the current PW Foundation coupon code for Class 6–10 batches. Save ₹150–₹500 on Physics Wallah school Foundation courses for CBSE, ICSE, and State Board students. Verified by Priyanshu, an Official PW Campus Ambassador.",
  openGraph: {
    title: "PW Foundation Coupon Code 2026 – Discount for Class 6–10 Batches",
    description:
      "Save ₹150–₹500 on PW Foundation batches for Class 6, 7, 8, 9, and 10. Use the current verified ambassador code.",
    url: "https://www.coupondaily.in/blog/pw-foundation-coupon-code-class-6-to-10",
  },
  alternates: {
    canonical: "https://www.coupondaily.in/blog/pw-foundation-coupon-code-class-6-to-10",
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting",
      "@id": "https://www.coupondaily.in/blog/pw-foundation-coupon-code-class-6-to-10#article",
      headline: "PW Foundation Coupon Code 2026 – Discount for Class 6, 7, 8, 9 &amp; 10 Batches",
      image: "https://www.coupondaily.in/og-image.png",
      url: "https://www.coupondaily.in/blog/pw-foundation-coupon-code-class-6-to-10",
      datePublished: "2026-07-25",
      dateModified: "2026-09-24T12:00:00.000Z",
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
        "@id": "https://www.coupondaily.in/blog/pw-foundation-coupon-code-class-6-to-10",
      },
      isPartOf: { "@id": "https://www.coupondaily.in/#website" },
      inLanguage: "en-IN",
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.coupondaily.in/blog/pw-foundation-coupon-code-class-6-to-10#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.coupondaily.in" },
        { "@type": "ListItem", position: 2, name: "Blog", item: "https://www.coupondaily.in/blog" },
        { "@type": "ListItem", position: 3, name: "PW Foundation Coupon Code Class 6-10", item: "https://www.coupondaily.in/blog/pw-foundation-coupon-code-class-6-to-10" },
      ],
    },
  ],
};

export default async function PWFoundationCouponPage() {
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
            <div className="blog-article-tag">Foundation</div>
            <h1 className="blog-article-h1">
              PW Foundation Coupon Code 2026 – Discount for Class 6, 7, 8, 9 &amp; 10 Batches
            </h1>
            <div className="blog-article-meta">
              <span>By Priyanshu Shekhar</span>
              <span>July 25, 2026</span>
              <span>5 min read</span>
            </div>
          </div>
        </header>

        <div className="container">

          <nav aria-label="Breadcrumb" style={{ marginBottom: 16, fontSize: 13, color: "var(--text-secondary)" }}>
            <Link href="/" style={{ color: "var(--text-secondary)", textDecoration: "none" }}>Home</Link>
            <span style={{ margin: "0 6px" }}>›</span>
            <Link href="/blog" style={{ color: "var(--text-secondary)", textDecoration: "none" }}>Blog</Link>
            <span style={{ margin: "0 6px" }}>›</span>
            <span style={{ color: "var(--text-primary)", fontWeight: 500 }}>PW Foundation Coupon Code</span>
          </nav>
          <article className="blog-article-body">

            <p>
              Most people think PW is only for JEE and NEET students, but Physics Wallah has been running Foundation batches for school students in Class 6 through Class 10 for a while now. These batches cover CBSE, ICSE, and State Board syllabi with the same quality of teaching that PW is known for — live classes, recorded sessions, practice problems, and doubt support.
            </p>
            <p>
              Two verified coupon codes work on PW Foundation batches: <strong>{data.codes.universal}</strong> (the universal ambassador code — works on all PW batches) and <strong>{data.codes.jee}</strong> (a category-specific code valid for Foundation, JEE, and NEET batches). Try both at checkout and apply whichever gives the higher discount.
            </p>

            <div className="blog-coupon-box">
              <div className="blog-coupon-box-code">{data.codes.universal}</div>
              <div className="blog-coupon-box-label">
                Universal code — works on all PW batches including Foundation (Class 6–10)
              </div>
              <div style={{ marginTop: 12 }}>
                <CopyCouponButton
                  couponCode={data.codes.universal}
                  id="blog-foundation-copy-universal"
                  className="btn-primary"
                />
              </div>
            </div>

            <div className="blog-coupon-box" style={{ marginTop: 12 }}>
              <div className="blog-coupon-box-code">{data.codes.jee}</div>
              <div className="blog-coupon-box-label">
                Foundation-specific code — also valid for JEE &amp; NEET batches
              </div>
              <div style={{ marginTop: 12 }}>
                <CopyCouponButton
                  couponCode={data.codes.jee}
                  id="blog-foundation-copy-say100"
                  className="btn-outline"
                />
              </div>
            </div>

            <h2>What Are PW Foundation Batches?</h2>
            <p>
              PW Foundation batches are structured online courses designed for students in Class 6, 7, 8, 9, and 10. Unlike the JEE and NEET batches that focus on competitive exam preparation, Foundation batches focus on:
            </p>
            <ul>
              <li><strong>School board exam preparation</strong> — covering the full CBSE, ICSE, or State Board syllabus</li>
              <li><strong>Conceptual foundation building</strong> — strengthening core concepts in Science and Mathematics that will be critical for competitive exams later</li>
              <li><strong>Olympiad preparation</strong> — some batches include content for Science and Math Olympiads</li>
              <li><strong>Early competitive exposure</strong> — introducing students to JEE/NEET-level thinking patterns while they are still in school</li>
            </ul>
            <p>
              The idea is straightforward: students who build a strong foundation in Class 6–10 have a massive advantage when they enter Class 11 and begin serious competitive exam preparation. Physics Wallah&apos;s Foundation batches bridge that gap between school-level understanding and competition-level problem-solving.
            </p>

            <h2>Available Foundation Batches</h2>
            <p>
              PW offers Foundation batches organized by class level. The exact batch names and configurations can change between academic years, but the typical structure as of 2026 includes:
            </p>
            <ul>
              <li><strong>Class 6 Foundation:</strong> Science + Mathematics — CBSE/ICSE aligned</li>
              <li><strong>Class 7 Foundation:</strong> Science + Mathematics — CBSE/ICSE aligned</li>
              <li><strong>Class 8 Foundation:</strong> Science + Mathematics — school board + Olympiad</li>
              <li><strong>Class 9 Foundation:</strong> Science + Mathematics — board exam + early JEE/NEET concepts</li>
              <li><strong>Class 10 Foundation:</strong> Science + Mathematics — board exam focus + JEE/NEET readiness</li>
            </ul>
            <p>
              Class 9 and 10 batches tend to be the most popular because students at this level are close to making the JEE/NEET decision and parents want them to be prepared. But starting in Class 6 or 7 gives an even longer runway for concept building.
            </p>

            <h2>How the Coupon Code Works on Foundation Batches</h2>
            <p>
              The process is exactly the same as for any other PW batch:
            </p>
            <ol>
              <li>Go to <strong>pw.live</strong> or open the PW app.</li>
              <li>Navigate to the Foundation section and select the batch for your child&apos;s class.</li>
              <li>Click <strong>Buy Now</strong> or <strong>Enroll Now</strong> to go to checkout.</li>
              <li>In the coupon code field, paste <strong>{data.codes.universal}</strong> (or try <strong>{data.codes.jee}</strong>) and click Apply.</li>
              <li>The discount is applied instantly. Complete the payment at the reduced price.</li>
            </ol>
            <p>
              Both <strong>{data.codes.universal}</strong> and <strong>{data.codes.jee}</strong> are valid for Foundation batches. The universal code works on all PW categories; {data.codes.jee} is specifically scoped to Foundation, JEE, and NEET. Try both — whichever applies will give you a discount at checkout.
            </p>

            <h2>How Much Can You Save?</h2>
            <p>
              Foundation batches are typically priced lower than JEE/NEET batches, which means the discount tier is usually in the Rs. 150–Rs. 300 range. Here is the breakdown:
            </p>
            <ul>
              <li>Batches under Rs. 1,999 — <strong>Rs. 150 off</strong></li>
              <li>Batches Rs. 1,999 to Rs. 2,999 — <strong>Rs. 200 off</strong></li>
              <li>Batches Rs. 2,999 to Rs. 4,999 — <strong>Rs. 300 off</strong></li>
              <li>Batches above Rs. 4,999 — <strong>Rs. 500 off</strong></li>
            </ul>
            <p>
              While Rs. 150–300 might seem small compared to the JEE/NEET savings, Foundation batches are already very affordably priced. A Rs. 150 discount on a Rs. 1,500 course is a 10% saving — which is actually a better percentage than many JEE batch discounts.
            </p>

            <h2>A Note for Parents</h2>
            <p>
              Since Foundation batch purchases are usually made by parents on behalf of their children, I want to address a few common questions I get from parents:
            </p>
            <ul>
              <li><strong>&quot;Is this coupon code legitimate?&quot;</strong> — Yes. I am an officially appointed PW Campus Ambassador. The code {data.codes.universal} is directly issued through PW&apos;s official ambassador program. It is not a hack, a trick, or a third-party workaround.</li>
              <li><strong>&quot;Will the course quality be the same with a discount?&quot;</strong> — Absolutely. The coupon code only reduces the price. The course content, live class access, recorded lectures, practice problems, and doubt support are all identical regardless of whether you used a code or paid full price.</li>
              <li><strong>&quot;Can I use this for multiple children?&quot;</strong> — Yes. You can use the code {data.codes.universal} on separate purchases for different children. Each purchase gets its own discount. There is no limit on the number of times the code can be used across different accounts.</li>
              <li><strong>&quot;What if my child needs help choosing the right batch?&quot;</strong> — Message me on WhatsApp. I help parents and students select the appropriate Foundation batch based on the child&apos;s class, board, and preparation goals. This guidance is free.</li>
            </ul>

            <h2>Why Start with Foundation?</h2>
            <p>
              I have seen thousands of students struggle in Class 11 and 12 because their basics from Class 9 and 10 were weak. The jump from school-level to competition-level is massive if your foundation is not solid. PW&apos;s Foundation batches address this gap proactively — they teach you to think beyond rote memorization and develop the problem-solving mindset that JEE and NEET demand.
            </p>
            <p>
              If your child is in Class 8, 9, or 10 and you are already thinking about JEE or NEET preparation, enrolling in a Foundation batch now is one of the highest-return educational investments you can make. And with the coupon code, you are making that investment at a lower cost.
            </p>

            <div style={{ marginTop: 32, display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link href="/coupons" className="btn-primary">
                View All Coupon Codes
              </Link>
              <Link href="/blog/pw-say100-coupon-code-jee-neet-foundation" className="btn-outline">
                SAY100 Code Guide
              </Link>
              <a
                href="https://wa.me/message/MU75BTWC3XWUK1"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                WhatsApp for Foundation Help
              </a>
            </div>

            <div style={{ marginTop: 32, paddingTop: 24, borderTop: "1px solid var(--border)" }}>
              <p style={{ fontSize: 13, color: "var(--text-muted)" }}>
                Last updated: August 23, 2026 — Written by Priyanshu Shekhar, Official PW Campus Ambassador, IIT Patna
              </p>
            </div>
          </article>
        </div>
      </div>
    </>
  );
}
