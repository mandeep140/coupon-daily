import HomeContent from "./components/HomeContent";
import data from "../public/data/coupons.json";

const { coupons } = data;

export const metadata = {
  title: "Verified Physics Wallah Coupon Codes: Save Up to ₹5000 | 2026",
  description: "Looking for a working Physics Wallah discount code for 2026? Get 100% verified coupons for NEET, JEE, and UPSC batches. Save money on your PW subscription today!",
  keywords: ["Physics Wallah coupon code", "PW promo code 2026", "PW discount code", "Lakshya JEE coupon", "Arjuna NEET discount", "Physics Wallah offers", "pw coupon code", "physics wallah coupon code"],
  openGraph: {
    title: "Verified Physics Wallah Coupon Codes: Save Up to ₹5000 | 2026",
    description: "Get 100% verified coupons for NEET, JEE, and UPSC batches. Save money on your PW subscription today!",
    url: "https://www.coupondaily.in",
    siteName: "CouponDaily",
    images: [
      {
        url: "https://www.coupondaily.in/logo.png",
        width: 1200,
        height: 630,
        alt: "Physics Wallah Verified Coupons",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  alternates: {
    canonical: "https://www.coupondaily.in",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.coupondaily.in/#organization",
      name: "CouponDaily",
      url: "https://www.coupondaily.in",
      logo: {
        "@type": "ImageObject",
        url: "https://www.coupondaily.in/logo.png",
        width: 192,
        height: 192,
      },
      description:
        "India's most trusted PW coupon code website, run by Priyanshu Shekhar – India's #1 PW Campus Ambassador from IIT Patna.",
      founder: { "@id": "https://www.coupondaily.in/#person" },
      sameAs: [
        "https://youtube.com/@priyanshushekharpw",
        "https://www.instagram.com/priyanshuiitp",
      ],
    },
    {
      "@type": "Person",
      "@id": "https://www.coupondaily.in/#person",
      name: "Priyanshu Shekhar",
      jobTitle: "PW Campus Ambassador",
      description:
        "India's #1 PW Campus Ambassador from IIT Patna. Ranked #1 among all PW campus ambassadors. Helping 50,000+ students save ₹2.5 Cr+ on PW courses with verified coupon codes.",
      url: "https://www.coupondaily.in/about",
      image: "https://www.coupondaily.in/priyanshu.jpg",
      sameAs: [
        "https://youtube.com/@priyanshushekharpw",
        "https://www.instagram.com/priyanshuiitp",
        "https://www.coupondaily.in/about",
      ],
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "IIT Patna",
        url: "https://www.iitp.ac.in",
      },
      memberOf: {
        "@type": "Organization",
        name: "Physics Wallah Campus Ambassador Program",
        url: "https://pw.live",
      },
      knowsAbout: [
        "PW Coupon Code",
        "Physics Wallah Coupon",
        "JEE Preparation",
        "NEET Preparation",
        "PW Courses",
        "Education Discounts",
      ],
      award: "#1 PW Campus Ambassador India",
    },
    {
      "@type": "WebSite",
      "@id": "https://www.coupondaily.in/#website",
      url: "https://www.coupondaily.in",
      name: "CouponDaily – PW Coupon Code 2026",
      description:
        "Get exclusive PW coupon codes for JEE, NEET, GATE, UPSC, SSC, Foundation & Skill batches. Save ₹150 to ₹5000 using Priyanshu's verified Physics Wallah coupon codes. India's #1 PW Campus Ambassador from IIT Patna.",
      publisher: { "@id": "https://www.coupondaily.in/#organization" },
      author: { "@id": "https://www.coupondaily.in/#person" },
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
      url: "https://www.coupondaily.in",
      name: "PW Coupon Code 2026 – Physics Wallah Coupon | Priyanshu",
      description:
        "Exclusive PW coupon codes by Priyanshu – India's #1 PW Campus Ambassador from IIT Patna. Save up to ₹5000 on JEE, NEET, GATE, UPSC, SSC, Foundation & Skill batches. 100% verified, updated daily.",
      isPartOf: { "@id": "https://www.coupondaily.in/#website" },
      author: { "@id": "https://www.coupondaily.in/#person" },
      inLanguage: "en-IN",
      dateModified: new Date().toISOString().split("T")[0],
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.coupondaily.in/#breadcrumb",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.coupondaily.in",
        },
      ],
    },
    {
      "@type": "ItemList",
      "@id": "https://www.coupondaily.in/#couponlist",
      name: "PW Coupon Codes 2026 by Priyanshu – Verified & Working",
      description:
        "Complete list of active PW coupon codes for JEE, NEET, GATE, UPSC, SSC, Foundation and Skill batches – updated daily by India's #1 PW Ambassador",
      url: "https://www.coupondaily.in/coupons",
      numberOfItems: coupons.length,
      itemListElement: coupons.map((coupon, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Coupon",
          name: `PW Coupon Code ${coupon.code} – ${coupon.discount}`,
          description: `Physics Wallah coupon code ${coupon.code} gives ${coupon.discount} ${coupon.description}`,
          url: "https://www.coupondaily.in/coupons",
          discountCode: coupon.code,
          category: coupon.category,
          validThrough: coupon.expiresAt,
          offeredBy: {
            "@type": "Person",
            name: "Priyanshu Shekhar",
            url: "https://www.coupondaily.in/about",
          },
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
            text: "Yes. Priyanshu is India's #1 official PW campus ambassador. All coupon codes are 100% verified, working, and directly from Physics Wallah's official ambassador program.",
          },
        },
        {
          "@type": "Question",
          name: "How much discount can I get with PW coupon code?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can save ₹150 to ₹5000 on PW batches using Priyanshu's exclusive coupon codes. The discount scales with the course price — ₹150 on smaller orders up to ₹500 on orders above ₹4999.",
          },
        },
        {
          "@type": "Question",
          name: "What is the best PW coupon code for JEE 2026?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The best PW coupon code for JEE 2026 is 5233SHIK by Priyanshu, which gives ₹150 to ₹500 off on Lakshya JEE, Arjuna JEE and all other JEE batches on pw.live.",
          },
        },
        {
          "@type": "Question",
          name: "What is the best PW coupon code for NEET 2026?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "For NEET 2026, use Priyanshu's verified PW coupon code 5233SHIK for Arjuna NEET, Lakshya NEET and other NEET preparation batches to save ₹150 to ₹500 on Physics Wallah courses.",
          },
        },
        {
          "@type": "Question",
          name: "Does the PW coupon code work on all batches?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. The code 5233SHIK is a universal PW coupon code that works on every batch on pw.live including JEE, NEET, GATE, UPSC, SSC, Banking, MBA, CA, UGC NET, IIT JAM, CLAT, Railway and Skill courses.",
          },
        },
        {
          "@type": "Question",
          name: "Is there any extra charge to use a PW coupon code?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. Priyanshu's PW coupon codes are completely free to use. They only reduce the course price — no hidden fees, no registration charges, no conditions.",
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
