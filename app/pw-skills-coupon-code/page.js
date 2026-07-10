import ExamCouponContent from "../components/ExamCouponContent";

export const metadata = {
  title: "PW Skills Coupon Code 2026 – PW Skills Discount | Priyanshu",
  description: "Get PW Skills coupon code 5233SHIK by Priyanshu – India's #1 PW campus ambassador. Save ₹250–₹1000 on PW Skills coding, data science & finance courses. 100% verified.",
  keywords: ["PW Skills coupon code", "PW Skills discount code", "pwskills promo code", "pw skills coding coupon", "physics wallah skills coupon", "pw skills data science coupon"],
  authors: [{ name: "Priyanshu Shekhar", url: "https://www.coupondaily.in/about" }],
  alternates: { canonical: "https://www.coupondaily.in/pw-skills-coupon-code" },
  openGraph: {
    type: "article", locale: "en_IN", url: "https://www.coupondaily.in/pw-skills-coupon-code",
    title: "PW Skills Coupon Code 2026 – Discount on PW Skills Courses",
    description: "Use PW Skills coupon code 5233SHIK by Priyanshu and save ₹250–₹1000 on all PW Skills courses.",
    images: [{ url: "/priyanshu.jpg", width: 800, height: 800, alt: "Priyanshu – PW Skills Coupon Code" }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage", "@id": "https://www.coupondaily.in/pw-skills-coupon-code#webpage",
      url: "https://www.coupondaily.in/pw-skills-coupon-code",
      name: "PW Skills Coupon Code 2026 – Discount on Coding & Data Science Courses",
      isPartOf: { "@id": "https://www.coupondaily.in/#website" },
      author: { "@id": "https://www.coupondaily.in/#person" },
      inLanguage: "en-IN",
      datePublished: "2026-01-15",
      dateModified: new Date().toISOString().split("T")[0],
    },
    {
      "@type": "BreadcrumbList", "@id": "https://www.coupondaily.in/pw-skills-coupon-code#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.coupondaily.in" },
        { "@type": "ListItem", position: 2, name: "PW Coupon Code", item: "https://www.coupondaily.in/pw-coupon-code" },
        { "@type": "ListItem", position: 3, name: "PW Skills Coupon Code", item: "https://www.coupondaily.in/pw-skills-coupon-code" },
      ],
    },
    {
      "@type": "Coupon", "@id": "https://www.coupondaily.in/pw-skills-coupon-code#coupon",
      name: "PW Skills Coupon Code 5233SHIK – Discount on Coding & Data Science",
      discountCode: "5233SHIK", url: "https://www.coupondaily.in/pw-skills-coupon-code",
      validThrough: "2026-12-31",
      offeredBy: { "@type": "Person", "@id": "https://www.coupondaily.in/#person" },
    },
  ],
};

export default function PWSkillsCouponCodePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ExamCouponContent
        examName="Skills"
        h1="PW Skills Coupon Code 2026 – Discount on Coding, Data Science & Finance Courses"
        subtitle="Use PW Skills coupon code 5233SHIK by Priyanshu – India's #1 PW campus ambassador – and save ₹250 to ₹1000 on all PW Skills courses including Full Stack Development, Data Science, Finance and more."
        heroBadge="Skills Special"
        pwUrl="https://pwskills.com"
        discountText="₹250–₹1000 OFF on All PW Skills Courses"
        introText={`PW Skills (pwskills.com) is Physics Wallah's professional skills and career platform, offering industry-ready courses in Full Stack Web Development, Data Science, Data Analytics, Finance, and more. All courses come with live mentoring, projects, and placement support.\n\nApply PW Skills coupon code 5233SHIK at checkout to save ₹250 to ₹1000 on any PW Skills course. Since Skills courses are typically priced higher (₹5000–₹30,000+), the savings from this code are among the most substantial across any PW product.\n\nPriyanshu can help you evaluate which PW Skills course is the best fit for your career goals. Message him on WhatsApp before enrolling.`}
        batches={[
          { name: "Full Stack Web Development", category: "MERN Stack | 6–12 months" },
          { name: "Data Science & Machine Learning", category: "Python + AI/ML | 6 months" },
          { name: "Data Analytics", category: "SQL + Excel + Power BI | 3 months" },
          { name: "Finance & Accounting", category: "Tally + GST + Finance | 3 months" },
          { name: "Blockchain Development", category: "Web3 | 4 months" },
          { name: "DevOps & Cloud", category: "AWS + DevOps | 4 months" },
        ]}
        faq={[
          { q: "What is the PW Skills coupon code for 2026?", a: "The PW Skills coupon code for 2026 is 5233SHIK by Priyanshu. It gives ₹250–₹1000 off on all PW Skills courses on pwskills.com." },
          { q: "Does 5233SHIK work on pwskills.com?", a: "Yes. The code 5233SHIK works on all courses on pwskills.com including Full Stack, Data Science, Finance, and all other PW Skills programs." },
          { q: "Is PW Skills the same as Physics Wallah?", a: "PW Skills (pwskills.com) is Physics Wallah's professional skills and career platform — separate from pw.live which focuses on school/competitive exams. The same ambassador code 5233SHIK works on both platforms." },
          { q: "How much discount does the PW Skills coupon give?", a: "PW Skills courses are typically priced ₹5000 and above, so code 5233SHIK saves ₹500 to ₹1000 on most courses — a meaningful reduction." },
        ]}
        relatedLinks={[
          { href: "/pw-jee-coupon-code", label: "PW JEE Coupon Code", desc: "JEE batch discounts" },
          { href: "/pw-neet-coupon-code", label: "PW NEET Coupon Code", desc: "NEET batch discounts" },
          { href: "/pw-ambassador-code", label: "PW Ambassador Code", desc: "About Priyanshu's official code" },
          { href: "/coupons", label: "All PW Coupon Codes", desc: "Browse all active codes" },
        ]}
      />
    </>
  );
}
