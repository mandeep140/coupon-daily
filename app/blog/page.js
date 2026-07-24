import BlogCard from "../components/BlogCard";

export const metadata = {
  title: "Blog – PW Coupon Code Tips, Guides & Latest Offers",
  description:
    "Read the latest guides on how to use PW coupon codes, batch-wise discount lists, PW Vidyapeeth fee breakdowns, and proven tips to save money on Physics Wallah courses. Written by Priyanshu Shekhar, India's #1 PW Campus Ambassador from IIT Patna.",
  keywords: [
    "PW coupon code blog",
    "Physics Wallah coupon tips",
    "PW discount guide",
    "PW batch wise coupon code",
    "PW Vidyapeeth offline center coupon code",
    "PW GOAT Sale 2026",
    "how to use PW coupon code",
    "Physics Wallah savings tips",
    "PW course discount blog",
  ],
  openGraph: {
    title: "Blog – PW Coupon Code Tips, Guides & Latest Offers",
    description:
      "Fresh guides and tips on saving money with Physics Wallah coupon codes. Updated by Priyanshu Shekhar, India's #1 PW Campus Ambassador from IIT Patna.",
    url: "https://www.coupondaily.in/blog",
  },
  alternates: {
    canonical: "https://www.coupondaily.in/blog",
  },
};

const BLOG_POSTS = [
  {
    slug: "pw-coupon-code-kaise-use-kare-2026",
    href: "/blog/pw-coupon-code-kaise-use-kare-2026",
    tag: "Guide",
    title: "How to Use a PW Coupon Code – Step-by-Step Guide (July 2026)",
    excerpt:
      "Complete walkthrough of applying Physics Wallah coupon codes on pw.live and the PW app with common mistakes to avoid and the latest checkout flow explained.",
    date: "July 19, 2026",
    readTime: "5 min read",
  },
  {
    slug: "pw-batch-wise-coupon-codes-list-2026",
    href: "/blog/pw-batch-wise-coupon-codes-list-2026",
    tag: "Batch Breakdown",
    title: "PW Batch Wise Coupon Codes & Discount List (2026)",
    excerpt:
      "Complete batch-wise Physics Wallah coupon code list for 2026 covering JEE, NEET, GATE, UPSC, SSC, and School Foundation courses with exact fee savings.",
    date: "July 22, 2026",
    readTime: "6 min read",
  },
  {
    slug: "pw-vidyapeeth-offline-center-coupon-code-2026",
    href: "/blog/pw-vidyapeeth-offline-center-coupon-code-2026",
    tag: "Offline Centers",
    title: "PW Vidyapeeth Offline Center Fees & Discount Guide (2026)",
    excerpt:
      "Comprehensive breakdown of PW Vidyapeeth offline center fees across Kota, Patna, Delhi, and Lucknow, featuring PWSAT scholarship details and ambassador concessions.",
    date: "July 22, 2026",
    readTime: "5 min read",
  },
  {
    slug: "physics-wallah-goat-sale-july-2026",
    href: "/blog/physics-wallah-goat-sale-july-2026",
    tag: "Sale Alert",
    title: "Physics Wallah GOAT Sale July 2026 – Complete Discount Breakdown",
    excerpt:
      "Everything about the ongoing PW GOAT Sale — which batches are discounted, sale dates, and how to combine sale prices with coupon code 8291TDGZ for maximum savings.",
    date: "July 19, 2026",
    readTime: "4 min read",
  },
  {
    slug: "5-ways-to-save-money-on-pw-courses",
    href: "/blog/5-ways-to-save-money-on-pw-courses",
    tag: "Tips",
    title: "5 Proven Ways to Save Money on Physics Wallah Courses in 2026",
    excerpt:
      "From scholarship tests to referral programs — real strategies that students are using right now to cut down their PW course fees by up to 90%.",
    date: "July 19, 2026",
    readTime: "4 min read",
  },
];

const blogJsonLd = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "CouponDaily Blog – PW Coupon Code Tips & Guides",
  description:
    "Latest guides, sale alerts, and money-saving tips for Physics Wallah students. Authored by Priyanshu Shekhar – India's #1 PW Campus Ambassador from IIT Patna.",
  url: "https://www.coupondaily.in/blog",
  author: {
    "@type": "Person",
    name: "Priyanshu Shekhar",
    url: "https://www.coupondaily.in/about",
  },
  publisher: {
    "@type": "Organization",
    name: "CouponDaily",
    url: "https://www.coupondaily.in",
  },
  blogPost: BLOG_POSTS.map((post) => ({
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    url: `https://www.coupondaily.in${post.href}`,
    datePublished: "2026-07-19",
    dateModified: new Date().toISOString(),
    author: {
      "@type": "Person",
      name: "Priyanshu Shekhar",
    },
  })),
};

export default function BlogPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }}
      />

      <div className="blog-listing">
        <section className="blog-listing-hero">
          <div className="container">
            <h1 className="blog-listing-h1">
              PW Coupon Code Blog – Guides, Tips & Latest Offers
            </h1>
            <p className="blog-listing-sub">
              Fresh, regularly updated articles on how to save money on Physics
              Wallah courses. Authored by Priyanshu Shekhar, India&apos;s #1 PW Campus
              Ambassador from IIT Patna.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="blog-cards-grid">
              {BLOG_POSTS.map((post) => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
