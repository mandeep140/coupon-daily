import HomeContent from "./components/HomeContent";
import data from "../public/data/coupons.json";

const { coupons } = data;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://www.coupondaily.in/#person",
      name: "Priyanshu Shekhar",
      jobTitle: "PW Campus Ambassador",
      description:
        "India's #1 PW Campus Ambassador from IIT Patna. Ranked #1 among all PW campus ambassadors. Helping 50,000+ students save ₹2.5 Cr+ on PW courses with verified coupon codes.",
      url: "https://www.coupondaily.in/about",
      image: "https://www.coupondaily.in/priyanshu.jpg",
      sameAs: ["https://youtube.com/@priyanshushekharpw", "https://www.instagram.com/priyanshuiitp"],
      knowsAbout: [
        "PW Coupon Code",
        "Physics Wallah Coupon",
        "JEE Preparation",
        "NEET Preparation",
        "PW Courses",
        "Education Discounts",
      ],
      award: "#1 PW Brand Ambassador India",
    },
    {
      "@type": "WebSite",
      "@id": "https://www.coupondaily.in/#website",
      url: "https://www.coupondaily.in/",
      name: "Priyanshu PW – PW Coupon Code 2026",
      description:
        "Get exclusive PW coupon codes for JEE, NEET, GATE, UPSC, SSC, Foundation & Skill batches. Save ₹150 to ₹5000 using Priyanshu's verified Physics Wallah coupon codes. India's #1 PW Campus Ambassador from IIT Patna.",
      publisher: { "@id": "https://www.coupondaily.in/#person" },
      inLanguage: "en-IN",
      potentialAction: {
        "@type": "SearchAction",
        target: "https://www.coupondaily.in/coupons?q={search_term_string}",
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "WebPage",
      "@id": "https://www.coupondaily.in/#webpage",
      url: "https://www.coupondaily.in/",
      name: "PW Coupon Code 2026 – Physics Wallah Coupon | Priyanshu",
      description:
        "Exclusive PW coupon codes by Priyanshu – India's #1 PW Campus Ambassador from IIT Patna. Save up to ₹5000 on JEE, NEET, GATE, UPSC, SSC, Foundation & Skill batches. 100% verified, updated daily.",
      isPartOf: { "@id": "https://www.coupondaily.in/#website" },
      author: { "@id": "https://www.coupondaily.in/#person" },
      inLanguage: "en-IN",
      dateModified: new Date().toISOString().split("T")[0],
    },
    {
      "@type": "ItemList",
      "@id": "https://www.coupondaily.in/#couponlist",
      name: "PW Coupon Codes 2026 by Priyanshu – Verified & Working",
      description:
        "Complete list of active PW coupon codes for JEE, NEET, Foundation and Skill batches – updated daily by India's #1 PW Ambassador",
      url: "https://www.coupondaily.in/coupons",
      numberOfItems: coupons.length,
      itemListElement: coupons.map((coupon, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Offer",
          name: `PW Coupon Code ${coupon.code} – ${coupon.discount}`,
          description: `Physics Wallah coupon code ${coupon.code} gives ${coupon.discount} ${coupon.description} by Priyanshu`,
          url: "https://www.coupondaily.in/coupons",
          priceSpecification: { "@type": "PriceSpecification", priceCurrency: "INR" },
          seller: {
            "@type": "Person",
            name: "Priyanshu",
            url: "https://www.coupondaily.in/about",
          },
          validThrough: coupon.expiresAt,
          availability: coupon.isActive
            ? "https://schema.org/InStock"
            : "https://schema.org/OutOfStock",
        },
      })),
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.coupondaily.in/#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "How to use PW coupon code by Priyanshu?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Copy the coupon code from this website, go to pw.live, select your batch, and apply the code at checkout to get the discount instantly.",
          },
        },
        {
          "@type": "Question",
          name: "Are Priyanshu's PW coupon codes genuine?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes! Priyanshu is India's #1 Official PW Brand Ambassador. All coupon codes are 100% verified, working, and directly from Physics Wallah's official ambassador program.",
          },
        },
        {
          "@type": "Question",
          name: "How much discount can I get with PW coupon code?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can save ₹150 to ₹50000 on PW batches using Priyanshu's exclusive coupon codes for JEE, NEET, Foundation, and Skill courses.",
          },
        },
        {
          "@type": "Question",
          name: "What is the best PW coupon code for JEE 2026?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The best PW coupon code for JEE 2026 is 9523XHAX by Priyanshu which gives ₹150 to ₹500 off on Lakshya JEE, Arjuna JEE batches and other batches.",
          },
        },
        {
          "@type": "Question",
          name: "What is the best PW coupon code for NEET 2026?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "For NEET 2026, use Priyanshu's verified PW coupon codes for Arjuna NEET and other NEET preparation batches to save ₹150 to ₹50000 on Physics Wallah courses.",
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
