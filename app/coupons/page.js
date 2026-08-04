import CouponsContent from "../components/CouponsContent";
import data from "../../public/data/coupons.json";

const { coupons } = data;

export const metadata = {
  title: "PW Coupon Codes 2026 – All Verified & Working | Priyanshu",
  description:
    "All active PW (Physics Wallah) coupon codes by Priyanshu – an Official PW Campus Ambassador from IIT Patna. Save ₹150 to ₹5000 on JEE, NEET, GATE, UPSC, SSC, Foundation & Skill batches. 100% verified, updated daily.",
  keywords: [
    "PW coupon codes 2026",
    "Physics Wallah coupon codes",
    "all PW coupon codes",
    "PW discount codes list",
    "JEE coupon code",
    "NEET coupon code",
    "GATE coupon code",
    "UPSC coupon code",
    "SSC coupon code",
    "PW batch discount",
    "working PW coupon code",
    "verified PW coupon",
    "Priyanshu coupon code",
    "PW ambassador coupon code",
    "latest PW coupon code",
  ],
  authors: [{ name: "Priyanshu Shekhar", url: "https://www.coupondaily.in/about" }],
  alternates: {
    canonical: "https://www.coupondaily.in/coupons",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: "PW Coupon Codes 2026 – All Verified & Working | Priyanshu",
    images: [
      {
        url: "/priyanshu.jpg",
        width: 800,
        height: 800,
        alt: "Priyanshu – an Official PW Campus Ambassador, IIT Patna",
      },
    ],
    description:
      "All active Physics Wallah coupon codes by Priyanshu. Save ₹150 to ₹5000 on JEE, NEET, GATE, UPSC, SSC, Foundation & Skill batches. 100% verified by an Official PW Ambassador.",
    url: "https://www.coupondaily.in/coupons",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.coupondaily.in/coupons#webpage",
      url: "https://www.coupondaily.in/coupons",
      name: "PW Coupon Codes 2026 – All Verified & Working",
      description:
        "Complete list of active PW coupon codes by Priyanshu for JEE, NEET, GATE, UPSC, SSC, Foundation and Skill batches – updated daily.",
      isPartOf: { "@id": "https://www.coupondaily.in/#website" },
      author: { "@id": "https://www.coupondaily.in/#person" },
      inLanguage: "en-IN",
      datePublished: "2026-01-15",
      dateModified: "2026-07-29T17:46:23.173Z",
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.coupondaily.in/coupons#breadcrumb",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.coupondaily.in",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "PW Coupon Codes",
          item: "https://www.coupondaily.in/coupons",
        },
      ],
    },
    {
      "@type": "ItemList",
      "@id": "https://www.coupondaily.in/coupons#couponlist",
      name: "PW Coupon Codes by Priyanshu – All Active Codes 2026",
      description:
        "Complete list of active PW coupon codes for JEE, NEET, GATE, UPSC, SSC, Foundation and Skill batches – updated daily by an Official PW Ambassador",
      url: "https://www.coupondaily.in/coupons",
      numberOfItems: coupons.length,
      itemListElement: coupons.map((coupon, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Coupon",
          name: `${coupon.code} – ${coupon.discount} on PW ${coupon.category.toUpperCase()} Courses`,
          description: `PW coupon code ${coupon.code} gives ${coupon.discount} ${coupon.description}`,
          discountCode: coupon.code,
          url: "https://www.coupondaily.in/coupons",
          validThrough: coupon.expiresAt,
          offeredBy: {
            "@type": "Person",
            name: "Priyanshu Shekhar",
            url: "https://www.coupondaily.in/about",
          },
        },
      })),
    },
  ],
};

export default function CouponsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CouponsContent />
    </>
  );
}
