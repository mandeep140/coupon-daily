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
    "pw coupon code",
    "pw coupon code 2026 batch",
    "physics wallah coupon code",
    "pw batch coupon code",
    "coupon code for pw",
    "pw coupon code 1000 off",
    "pw coupon code 500 off",
    "pw coupon code 2026",
    "pw discount coupon code",
    "pw code for discount",
    "pw coupon code 250 off",
    "pw gate coupon code",
    "coupon code for physics wallah",
    "pw course coupon code",
    "pw neet coupon code",
    "pw upsc coupon code",
    "pw skills coupon code",
    "physics wallah coupon",
    "gate wallah coupon code",
    "pw jee coupon code",
    "pw ka coupon code",
    "pw coupon code for discount",
    "pw udaan batch coupon code",
    "pw coupon code for gate",
    "pw vidyapeeth coupon code",
    "pw coupon code today",
    "physics wallah coupon code for neet",
    "coupon code of pw",
    "pw new coupon code",
    "pw 500 coupon code",
    "physics wallah discount coupon code",
    "pw ca coupon code",
    "pw onlyias coupon code",
    "pw jee batch coupon code",
    "pw uday batch coupon code",
    "pw iit jam coupon code",
    "pw csir net coupon code",
    "pw bpsc coupon code",
    "pw ugc net coupon code",
    "ssc wallah coupon code",
    "mba wallah coupon code",
    "pw mba coupon code",
    "pw coupon code neet",
    "pw gate batch coupon code",
    "coupon for physics wallah",
    "banking wallah coupon code",
    "physics wallah batch coupon code",
    "physics wallah promo code",
    "pw wallah coupon code",
    "discount code for pw",
    "pw ssc coupon code",
    "pw coupon code 300 off",
    "latest pw coupon code",
    "pw coupon code jee",
    "pw banking coupon code",
    "pw clat coupon code",
    "pw power batch coupon code",
    "pw coupon code for jee",
    "pw coupon code gate",
    "pw gate course coupon code",
    "pw ca wallah coupon code",
    "pw coupon code upsc",
    "pw gate wallah coupon code",
    "pw coupon code 1500 off",
    "pw mba wallah coupon code",
    "pw coupon code for upsc",
    "pw coupon code new",
    "pw coupon code ssc",
    "pw railway coupon code",
    "pw iit jee coupon code",
    "PW brand ambassador",
    "PW campus ambassador IIT Patna",
    "Priyanshu PW",
    "Priyanshu Shekhar IIT Patna",
    "Physics Wallah ambassador coupon",
    "PW coupon code",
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
