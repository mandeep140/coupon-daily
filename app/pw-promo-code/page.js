import PWCouponCodeContent from "../components/PWCouponCodeContent";

export const metadata = {
  title: "PW Promo Code 2026 – Save Upto ₹5000 on Physics Wallah Courses | Priyanshu",
  description:
    "Get PW promo code 9523XHAX by Priyanshu – an Official PW Campus Ambassador from IIT Patna. Save ₹150 to ₹5000 on all Physics Wallah courses including JEE, NEET, GATE, UPSC, SSC, Skill and more. 100% verified promo code.",
  keywords: [
    "PW promo code",
    "Physics Wallah promo code",
    "pw promo code 2026",
    "PW promotional code",
    "Physics Wallah promotional code",
    "pw promo code for JEE",
    "pw promo code for NEET",
    "pw app promo code",
    "pw.live promo code",
    "best pw promo code",
    "working pw promo code",
    "pw course promo code",
    "physics wallah discount promo",
  ],
  authors: [{ name: "Priyanshu Shekhar", url: "https://www.coupondaily.in/about" }],
  alternates: { canonical: "https://www.coupondaily.in/pw-promo-code" },
  openGraph: {
    type: "article",
    locale: "en_IN",
    url: "https://www.coupondaily.in/pw-promo-code",
    siteName: "CouponDaily – PW Coupon Code 2026",
    title: "PW Promo Code 2026 – Save Upto ₹5000 on Physics Wallah Courses",
    description:
      "Use PW promo code 9523XHAX by Priyanshu and save up to ₹5000 on all PW courses. an Official PW Campus Ambassador from IIT Patna.",
    images: [{ url: "/priyanshu.jpg", width: 800, height: 800, alt: "Priyanshu – PW Promo Code" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "PW Promo Code 2026 – Save Upto ₹5000 on All PW Courses",
    description:
      "Get PW promo code 9523XHAX by Priyanshu – an Official PW Campus Ambassador. Upto ₹5000 discount on all PW batches.",
    images: ["/priyanshu.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.coupondaily.in/pw-promo-code#webpage",
      url: "https://www.coupondaily.in/pw-promo-code",
      name: "PW Promo Code 2026 – Save Upto ₹5000 on Physics Wallah Courses",
      description:
        "PW promo code 9523XHAX by Priyanshu gives up to ₹5000 off on all Physics Wallah batches.",
      isPartOf: { "@id": "https://www.coupondaily.in/#website" },
      author: { "@id": "https://www.coupondaily.in/#person" },
      inLanguage: "en-IN",
      datePublished: "2026-07-25",
      dateModified: "2026-07-25T00:00:00.000Z",
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.coupondaily.in/pw-promo-code#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.coupondaily.in" },
        { "@type": "ListItem", position: 2, name: "PW Coupon Code", item: "https://www.coupondaily.in/pw-coupon-code" },
        { "@type": "ListItem", position: 3, name: "PW Promo Code", item: "https://www.coupondaily.in/pw-promo-code" },
      ],
    },
    {
      "@type": "Coupon",
      "@id": "https://www.coupondaily.in/pw-promo-code#coupon",
      name: "PW Promo Code 9523XHAX – Upto ₹5000 OFF on All PW Courses",
      description:
        "PW promo code 9523XHAX by Priyanshu Shekhar, an Official PW Campus Ambassador. Works on all Physics Wallah batches including JEE, NEET, GATE, UPSC, SSC, Foundation and Skill courses.",
      discountCode: "9523XHAX",
      url: "https://www.coupondaily.in/pw-promo-code",
      validThrough: "2026-12-31",
      offeredBy: { "@type": "Person", "@id": "https://www.coupondaily.in/#person" },
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.coupondaily.in/pw-promo-code#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is the best PW promo code for 2026?",
          acceptedAnswer: { "@type": "Answer", text: "The best PW promo code for 2026 is 9523XHAX by Priyanshu – an Official PW Campus Ambassador from IIT Patna. It gives ₹150 to ₹5000 off on all Physics Wallah courses." },
        },
        {
          "@type": "Question",
          name: "Is a PW promo code the same as a coupon code?",
          acceptedAnswer: { "@type": "Answer", text: "Yes. The terms PW promo code, PW coupon code, and PW discount code all refer to the same thing — a code entered at checkout on pw.live to reduce your course price. Priyanshu's code 9523XHAX works regardless of which term you use." },
        },
        {
          "@type": "Question",
          name: "Where do I enter the PW promo code?",
          acceptedAnswer: { "@type": "Answer", text: "Go to pw.live or open the PW app, select your batch, proceed to checkout, and paste 9523XHAX in the 'Apply Coupon' or 'Have a Promo Code?' field. Click Apply to get the instant discount." },
        },
      ],
    },
  ],
};

export default function PWPromoCodePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PWCouponCodeContent />
    </>
  );
}
