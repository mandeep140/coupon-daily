import CouponsContent from "../components/CouponsContent";
import data from "../../public/data/coupons.json";

const { coupons } = data;

export const metadata = {
  title: "PW Coupon Codes 2026 – Verified & Working",
  description:
    "Get all active PW (Physics Wallah) coupon codes by Priyanshu. Save ₹150 to ₹5000 on JEE, NEET, Foundation & Skill batches. 100% verified, updated daily.",
  keywords: [
    "PW coupon code 2026",
    "Physics Wallah coupon",
    "PW discount code",
    "JEE coupon code",
    "NEET coupon code",
    "PW batch discount",
    "Priyanshu coupon code",
    "working PW coupon",
  ],
  alternates: {
    canonical: "https://priyanshu-pw.vercel.app/coupons",
  },
  openGraph: {
    title: "PW Coupon Codes 2026 – Verified & Working | Priyanshu PW",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "Priyanshu – India's #1 PW Brand Ambassador",
      }
    ],
    description:
      "All active Physics Wallah coupon codes. Save ₹150 to ₹5000 on JEE, NEET, Foundation & Skill batches. 100% verified by India's #1 PW Ambassador.",
    url: "https://priyanshu-pw.vercel.app/coupons",
  },
};


const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "PW Coupon Codes by Priyanshu – All Active Coupons",
  description: "Complete list of active PW coupon codes for JEE, NEET, Foundation and Skill batches",
  url: "https://priyanshu-pw.vercel.app/coupons",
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
