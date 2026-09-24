import ExamCouponContent from "../components/ExamCouponContent";
import { getSiteData } from "../../lib/siteData";

export const metadata = {
  title: "PW Skills Coupon Code 2026–2027 – Data Analytics, DSA, Video Editing & PW Talk | Priyanshu",
  description: "Verified PW Skills coupon code by Priyanshu – Official PW Campus Ambassador, IIT Patna. Save ₹250–₹1000 on PW Skills courses: Data Analytics, Full Stack, DSA, Video Editing, English Speaking (PW Talk). Verified for 2026–2027.",
  authors: [{ name: "Priyanshu Shekhar", url: "https://www.coupondaily.in/about" }],
  alternates: { canonical: "https://www.coupondaily.in/pw-skills-coupon-code" },
  openGraph: {
    type: "article", locale: "en_IN", url: "https://www.coupondaily.in/pw-skills-coupon-code",
    title: "PW Skills Coupon Code 2026–2027 – Discount on PW Skills Courses",
    description: "Use the verified PW Skills coupon code by Priyanshu and save ₹250–₹1000 on all PW Skills courses.",
    images: [{ url: "/priyanshu.jpg", width: 800, height: 800, alt: "Priyanshu – PW Skills Coupon Code" }],
  },
};

function buildJsonLd(data) {
  return {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage", "@id": "https://www.coupondaily.in/pw-skills-coupon-code#webpage",
      url: "https://www.coupondaily.in/pw-skills-coupon-code",
      name: "PW Skills Coupon Code 2026–2027 – Discount on Coding & Data Science Courses",
      isPartOf: { "@id": "https://www.coupondaily.in/#website" },
      author: { "@id": "https://www.coupondaily.in/#person" },
      inLanguage: "en-IN",
      datePublished: "2026-01-15",
      dateModified: data.couponCodes.primary.lastVerified,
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
      "@type": "Course",
      "@id": "https://www.coupondaily.in/pw-skills-coupon-code#course-offer",
      name: "PW Skills Tech & Professional Programs 2026–2027",
      description: `Physics Wallah PW Skills development courses in Data Analytics, Full Stack Web Development, Java DSA, and Video Editing with verified coupon code ${data.codes.universal} providing ₹250–₹1000 off.`,
      provider: {
        "@type": "Organization",
        name: "PW Skills",
        sameAs: "https://pwskills.com",
      },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "INR",
        category: "Educational Discount",
        name: `PW Skills Coupon Code ${data.codes.universal}`,
        description: `Verified ambassador discount code giving ₹250–₹1000 off on all PW Skills courses on pwskills.com`,
        url: "https://www.coupondaily.in/pw-skills-coupon-code",
        offeredBy: { "@type": "Person", "@id": "https://www.coupondaily.in/#person" },
      },
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.coupondaily.in/pw-skills-coupon-code#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "Is there a PW Skills coupon code for Data Analytics course?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `Yes. The ambassador code ${data.codes.universal} works on the PW Skills Data Analytics course on pwskills.com. The course covers SQL, Excel, Power BI, and Python for data analysis. Apply the code at checkout to save ₹250–₹1000 depending on the course price.`,
          },
        },
        {
          "@type": "Question",
          name: "Is there a PW coupon code for DSA course?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `Yes. The code ${data.codes.universal} works on PW Skills DSA (Data Structures and Algorithms) courses on pwskills.com. Apply it at checkout for ₹250–₹1000 off.`,
          },
        },
        {
          "@type": "Question",
          name: "Is there a PW coupon code for Video Editing course?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `Yes. The ambassador code ${data.codes.universal} is valid for PW Skills Video Editing courses on pwskills.com. Apply the code at checkout to save on the course fee.`,
          },
        },
        {
          "@type": "Question",
          name: "What is the PW Talk coupon code?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `PW Talk is Physics Wallah's English speaking and communication skills app. Use the ambassador code ${data.codes.universal} on PW Talk subscription plans on the PW Talk app or pw.live. The code gives you a discount on paid English communication courses.`,
          },
        },
      ],
    },
  ],
  };
}

export default async function PWSkillsCouponCodePage() {
  const data = await getSiteData();
  const jsonLd = buildJsonLd(data);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ExamCouponContent
        codes={[data.codes.universal]}
        examName="Skills"
        h1="PW Skills Coupon Code 2026 – Discount on Coding, Data Science & Finance Courses"
        subtitle={`Use the verified PW Skills coupon code (${data.codes.universal}) by Priyanshu – an Official PW Campus Ambassador – and save ₹250 to ₹1000 on all PW Skills courses including Full Stack Development, Data Science, Finance and more.`}
        heroBadge="Skills Special"
        pwUrl="https://pwskills.com"
        discountText="₹250–₹1000 OFF on All PW Skills Courses"
        introText={`PW Skills (pwskills.com) is Physics Wallah's professional skills and career platform, offering industry-ready courses in Full Stack Web Development, Data Science, Data Analytics, Finance, and more. All courses come with live mentoring, projects, and placement support.\n\nApply the PW Skills coupon code (${data.codes.universal}) at checkout to save ₹250 to ₹1000 on any PW Skills course. Since Skills courses are typically priced higher (₹5000–₹30,000+), the savings from this code are among the most substantial across any PW product.\n\nPriyanshu can help you evaluate which PW Skills course is the best fit for your career goals. Message him on WhatsApp before enrolling.`}
        batches={[
          { name: "Full Stack Web Development", category: "MERN Stack | 6–12 months" },
          { name: "Data Science & Machine Learning", category: "Python + AI/ML | 6 months" },
          { name: "Data Analytics", category: "SQL + Excel + Power BI | 3 months" },
          { name: "Finance & Accounting", category: "Tally + GST + Finance | 3 months" },
          { name: "Blockchain Development", category: "Web3 | 4 months" },
          { name: "DevOps & Cloud", category: "AWS + DevOps | 4 months" },
        ]}
        faq={[
          { q: "What is the current PW Skills coupon code?", a: `The current verified PW Skills coupon code is ${data.codes.universal}, provided by Priyanshu. It gives ₹250–₹1000 off on all PW Skills courses on pwskills.com.` },
          { q: `Does ${data.codes.universal} work on pwskills.com?`, a: `Yes. The code ${data.codes.universal} works on all courses on pwskills.com including Full Stack, Data Science, Finance, and all other PW Skills programs.` },
          { q: "Is PW Skills the same as Physics Wallah?", a: `PW Skills (pwskills.com) is Physics Wallah's professional skills and career platform — separate from pw.live which focuses on school/competitive exams. The same ambassador code (${data.codes.universal}) works on both platforms.` },
          { q: "How much discount does the PW Skills coupon give?", a: `PW Skills courses are typically priced ₹5000 and above, so the code ${data.codes.universal} saves ₹500 to ₹1000 on most courses — a meaningful reduction.` },
        ]}
        relatedLinks={[
          { href: "/pw-jee-coupon-code", label: "PW JEE Coupon Code", desc: "JEE batch discounts" },
          { href: "/pw-neet-coupon-code", label: "PW NEET Coupon Code", desc: "NEET batch discounts" },
          { href: "/pw-store-coupon-code", label: "PW Store Coupon Code", desc: "₹200 off on printed books & study kits at store.pw.live" },
          { href: "/pw-coupon-code", label: "PW Coupon Code", desc: "About Priyanshu's official code" },
          { href: "/coupons", label: "All PW Coupon Codes", desc: "Browse all active codes" },
          { href: "/blog/pw-store-coupon-code-2026", label: "PW Store Guide 2026", desc: "Complete guide to saving on books, kits & stationery" },
        ]}
      />
    </>
  );
}
