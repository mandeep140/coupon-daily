import PWCouponCodeContent from "../components/PWCouponCodeContent";

export const metadata = {
  title: "PW Discount Code 2026 – Save Upto ₹5000 on Physics Wallah Courses | Priyanshu",
  description:
    "Get PW discount code 5233SHIK by Priyanshu – India's #1 PW campus ambassador from IIT Patna. Save ₹150 to ₹5000 on all Physics Wallah courses including JEE, NEET, GATE, UPSC, SSC, Skill and more.",
  keywords: [
    "PW discount code",
    "Physics Wallah discount code",
    "pw discount code 2026",
    "PW promo code",
    "Physics Wallah promo code",
    "pw discount coupon",
    "pw discount on courses",
    "physics wallah discount",
    "pw course discount code",
    "pw ambassador discount code",
  ],
  authors: [{ name: "Priyanshu Shekhar", url: "https://www.coupondaily.in/about" }],
  alternates: { canonical: "https://www.coupondaily.in/pw-discount-code" },
  openGraph: {
    type: "article",
    locale: "en_IN",
    url: "https://www.coupondaily.in/pw-discount-code",
    siteName: "CouponDaily – PW Coupon Code 2026",
    title: "PW Discount Code 2026 – Save Upto ₹5000 on Physics Wallah Courses",
    description:
      "Use PW discount code 5233SHIK by Priyanshu and save up to ₹5000 on all PW courses. India's #1 PW campus ambassador from IIT Patna.",
    images: [{ url: "/priyanshu.jpg", width: 800, height: 800, alt: "Priyanshu – PW Discount Code" }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.coupondaily.in/pw-discount-code#webpage",
      url: "https://www.coupondaily.in/pw-discount-code",
      name: "PW Discount Code 2026 – Save Upto ₹5000 on Physics Wallah Courses",
      description:
        "PW discount code 5233SHIK by Priyanshu gives up to ₹5000 off on all Physics Wallah batches.",
      isPartOf: { "@id": "https://www.coupondaily.in/#website" },
      author: { "@id": "https://www.coupondaily.in/#person" },
      inLanguage: "en-IN",
      datePublished: "2026-01-15",
      dateModified: new Date().toISOString().split("T")[0],
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.coupondaily.in/pw-discount-code#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.coupondaily.in" },
        { "@type": "ListItem", position: 2, name: "PW Coupon Code", item: "https://www.coupondaily.in/pw-coupon-code" },
        { "@type": "ListItem", position: 3, name: "PW Discount Code", item: "https://www.coupondaily.in/pw-discount-code" },
      ],
    },
    {
      "@type": "Coupon",
      "@id": "https://www.coupondaily.in/pw-discount-code#coupon",
      name: "PW Discount Code 5233SHIK – Upto ₹5000 OFF on All PW Courses",
      discountCode: "5233SHIK",
      url: "https://www.coupondaily.in/pw-discount-code",
      validThrough: "2026-12-31",
      offeredBy: { "@type": "Person", "@id": "https://www.coupondaily.in/#person" },
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.coupondaily.in/pw-discount-code#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is the best PW discount code for 2026?",
          acceptedAnswer: { "@type": "Answer", text: "The best PW discount code for 2026 is 5233SHIK by Priyanshu – India's #1 PW campus ambassador from IIT Patna. It gives ₹150 to ₹5000 off on all Physics Wallah courses." },
        },
        {
          "@type": "Question",
          name: "How is a PW discount code different from a coupon code?",
          acceptedAnswer: { "@type": "Answer", text: "The terms are used interchangeably. Whether called a PW discount code, PW coupon code, or PW promo code — they all refer to the same thing: a code entered at checkout on pw.live to reduce your course price. Priyanshu's code 5233SHIK works for all of them." },
        },
      ],
    },
  ],
};

export default function PWDiscountCodePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PWCouponCodeContent />
    </>
  );
}
