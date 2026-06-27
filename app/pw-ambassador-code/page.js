import PWAmbassadorCodeContent from "../components/PWAmbassadorCodeContent";

export const metadata = {
  title: "PW Ambassador Code 2026 – Official PW Campus Ambassador Code | Priyanshu",
  description:
    "Get the official PW ambassador code 5233SHIK by Priyanshu – India's #1 PW campus ambassador from IIT Patna. Save ₹150 to ₹500 on all Physics Wallah courses. 100% verified, works on all batches.",
  keywords: [
    "PW ambassador code",
    "PW campus ambassador code",
    "Physics Wallah ambassador code",
    "PW ambassador coupon code",
    "pw campus ambassador coupon",
    "Priyanshu ambassador code",
    "PW ambassador discount code",
    "official PW ambassador code",
    "PW campus ambassador discount",
    "PW referral code",
  ],
  authors: [{ name: "Priyanshu Shekhar", url: "https://www.coupondaily.in/about" }],
  alternates: {
    canonical: "https://www.coupondaily.in/pw-ambassador-code",
  },
  openGraph: {
    type: "article",
    locale: "en_IN",
    url: "https://www.coupondaily.in/pw-ambassador-code",
    siteName: "CouponDaily – PW Coupon Code 2026",
    title: "PW Ambassador Code 2026 – Official Code by India's #1 PW Campus Ambassador",
    description:
      "Get PW ambassador code 5233SHIK by Priyanshu – India's #1 PW campus ambassador from IIT Patna. ₹150–₹500 off on all Physics Wallah batches.",
    images: [
      {
        url: "/priyanshu.jpg",
        width: 800,
        height: 800,
        alt: "Priyanshu Shekhar – India's #1 PW Campus Ambassador",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PW Ambassador Code 2026 – Official PW Campus Ambassador Code",
    description:
      "Get PW ambassador code 5233SHIK by Priyanshu – India's #1 PW campus ambassador. ₹150–₹500 off on all PW batches.",
    images: ["/priyanshu.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.coupondaily.in/pw-ambassador-code#webpage",
      url: "https://www.coupondaily.in/pw-ambassador-code",
      name: "PW Ambassador Code 2026 – Official PW Campus Ambassador Code",
      description:
        "Official PW campus ambassador code 5233SHIK by Priyanshu Shekhar, India's #1 PW campus ambassador from IIT Patna. Works on all Physics Wallah batches.",
      isPartOf: { "@id": "https://www.coupondaily.in/#website" },
      author: { "@id": "https://www.coupondaily.in/#person" },
      inLanguage: "en-IN",
      datePublished: "2026-01-15",
      dateModified: new Date().toISOString().split("T")[0],
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.coupondaily.in/pw-ambassador-code#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.coupondaily.in" },
        { "@type": "ListItem", position: 2, name: "PW Coupon Code", item: "https://www.coupondaily.in/pw-coupon-code" },
        { "@type": "ListItem", position: 3, name: "PW Ambassador Code", item: "https://www.coupondaily.in/pw-ambassador-code" },
      ],
    },
    {
      "@type": "Coupon",
      "@id": "https://www.coupondaily.in/pw-ambassador-code#coupon",
      name: "PW Ambassador Code 5233SHIK – Official Campus Ambassador Code",
      description:
        "Official PW campus ambassador code by Priyanshu Shekhar, India's #1 PW campus ambassador. Gives ₹150 to ₹500 off on all Physics Wallah courses on pw.live.",
      discountCode: "5233SHIK",
      url: "https://www.coupondaily.in/pw-ambassador-code",
      validThrough: "2026-12-31",
      offeredBy: {
        "@type": "Person",
        "@id": "https://www.coupondaily.in/#person",
        name: "Priyanshu Shekhar",
        url: "https://www.coupondaily.in/about",
      },
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.coupondaily.in/pw-ambassador-code#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is a PW campus ambassador code?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A PW campus ambassador code is a unique discount code given by Physics Wallah to its officially appointed campus ambassadors. When applied at checkout on pw.live, it gives an instant discount on any PW course.",
          },
        },
        {
          "@type": "Question",
          name: "What is Priyanshu's PW ambassador code?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Priyanshu's official PW ambassador code is 5233SHIK. He is India's #1 ranked PW campus ambassador, appointed directly by Physics Wallah.",
          },
        },
        {
          "@type": "Question",
          name: "Does the PW ambassador code work on all batches?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. The code 5233SHIK is a universal PW ambassador code that works on all batches on pw.live including JEE, NEET, GATE, UPSC, SSC, Banking, MBA, CA, UGC NET, IIT JAM, CLAT, Railway, Foundation and Skill courses.",
          },
        },
      ],
    },
  ],
};

export default function PWAmbassadorCodePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PWAmbassadorCodeContent />
    </>
  );
}
