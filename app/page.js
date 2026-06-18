import HomeContent from "./components/HomeContent";
import data from "../public/data/coupons.json";

const { coupons } = data;


const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://priyanshu-pw.vercel.app/#person",
      name: "Priyanshu",
      jobTitle: "PW Brand Ambassador",
      description:
        "India's #1 PW Brand Ambassador from Bihar. Helping 50,000+ students save on PW courses with verified coupon codes.",
      url: "https://priyanshu-pw.vercel.app",
      sameAs: ["https://t.me/priyanshu_pw", "https://www.pw.live"],
      knowsAbout: ["JEE Preparation", "NEET Preparation", "PW Courses", "Education Discounts"],
    },
    {
      "@type": "WebSite",
      "@id": "https://priyanshu-pw.vercel.app/#website",
      url: "https://priyanshu-pw.vercel.app",
      name: "Priyanshu PW Coupon Codes",
      description:
        "Exclusive PW coupon codes by Priyanshu – India's #1 PW Brand Ambassador. Save up to ₹500 on JEE, NEET & Foundation batches.",
      publisher: { "@id": "https://priyanshu-pw.vercel.app/#person" },
      inLanguage: "en-IN",
    },
    {
      "@type": "ItemList",
      name: "PW Coupon Codes by Priyanshu",
      description: "Active PW coupon codes for discounts on JEE, NEET, Foundation and Skill batches",
      numberOfItems: coupons.length,
      itemListElement: coupons.map((coupon, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Offer",
          name: `${coupon.code} – ${coupon.discount} on PW Courses`,
          description: `PW coupon code ${coupon.code} gives ${coupon.discount} ${coupon.description}`,
          url: "https://priyanshu-pw.vercel.app/coupons",
          priceSpecification: { "@type": "PriceSpecification", priceCurrency: "INR" },
          seller: { "@type": "Person", name: "Priyanshu" },
          validThrough: coupon.expiresAt,
          availability: coupon.isActive
            ? "https://schema.org/InStock"
            : "https://schema.org/OutOfStock",
        },
      })),
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "How to use PW coupon code by Priyanshu?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Copy the coupon code from this website, go to pw.live, select your batch, and apply the code at checkout to get the discount.",
          },
        },
        {
          "@type": "Question",
          name: "Are Priyanshu's PW coupon codes genuine?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes! Priyanshu is India's #1 Official PW Brand Ambassador. All coupon codes are 100% verified, working, and directly from Physics Wallah.",
          },
        },
        {
          "@type": "Question",
          name: "How much discount can I get with PW coupon code?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can save ₹150 to ₹500 on PW batches using Priyanshu's exclusive coupon codes for JEE, NEET, Foundation, and Skill courses.",
          },
        },
      ],
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomeContent />
    </>
  );
}
