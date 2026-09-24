import CouponsContent from "../components/CouponsContent";
import { getSiteData } from "../../lib/siteData";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "PW Coupon Codes 2026 – Verified & Working | Priyanshu",
  description:
    "All active PW (Physics Wallah) coupon codes by Priyanshu – an Official PW Campus Ambassador from IIT Patna. Save ₹150 to ₹5000 on JEE, NEET, GATE, UPSC, SSC, Foundation & Skill batches. Checked regularly and updated when Physics Wallah issues a new code.",
  authors: [{ name: "Priyanshu Shekhar", url: "https://www.coupondaily.in/about" }],
  alternates: {
    canonical: "https://www.coupondaily.in/coupons",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: "PW Coupon Codes 2026 – Verified & Working | Priyanshu",
    images: [
      {
        url: "/priyanshu.jpg",
        width: 800,
        height: 800,
        alt: "Priyanshu – an Official PW Campus Ambassador, IIT Patna",
      },
    ],
    description:
      "All active Physics Wallah coupon codes by Priyanshu. Save ₹150 to ₹5000 on JEE, NEET, GATE, UPSC, SSC, Foundation & Skill batches. Checked regularly by an Official PW Ambassador.",
    url: "https://www.coupondaily.in/coupons",
  },
};

function buildJsonLd(data) {
  const { coupons } = data;
  return {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.coupondaily.in/coupons#webpage",
      url: "https://www.coupondaily.in/coupons",
      name: "PW Coupon Codes 2026 – All Verified & Working",
      description:
        "Complete list of active PW coupon codes by Priyanshu for JEE, NEET, GATE, UPSC, SSC, Foundation and Skill batches – checked regularly and updated when codes change.",
      isPartOf: { "@id": "https://www.coupondaily.in/#website" },
      author: { "@id": "https://www.coupondaily.in/#person" },
      inLanguage: "en-IN",
      datePublished: "2026-01-15",
      dateModified: data.couponCodes.primary.lastVerified,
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
        "Complete list of active PW coupon codes for JEE, NEET, GATE, UPSC, SSC, Foundation and Skill batches – checked regularly by an Official PW Ambassador",
      url: "https://www.coupondaily.in/coupons",
      numberOfItems: coupons.length,
      itemListElement: coupons.map((coupon, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Offer",
          name: `${coupon.code} – ${coupon.discount} on PW ${coupon.category.toUpperCase()} Courses`,
          description: `PW discount code ${coupon.code} gives ${coupon.discount} ${coupon.description}`,
          price: 0,
          priceCurrency: "INR",
          category: "Educational Discount",
          url: "https://www.coupondaily.in/coupons",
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
}

export default async function CouponsPage() {
  const data = await getSiteData();
  const jsonLd = buildJsonLd(data);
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
