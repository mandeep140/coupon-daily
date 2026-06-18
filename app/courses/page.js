import CoursesContent from "../components/CoursesContent";
import data from "../../public/data/coupons.json";

const { batches } = data;

export const metadata = {
  title: "Top PW Courses 2026 – JEE, NEET, Foundation & CUET",
  description:
    "Browse the best Physics Wallah (PW) courses for JEE, NEET, Foundation, and CUET preparation. Get exclusive discounts using Priyanshu's verified coupon codes.",
  keywords: [
    "PW courses 2026",
    "Physics Wallah JEE batch",
    "Lakshya JEE 2026",
    "Arjuna NEET 2026",
    "PW Foundation batch",
    "Physics Wallah CUET",
    "best PW batch",
    "PW course discount",
  ],
  alternates: {
    canonical: "https://priyanshu-pw.vercel.app/courses",
  },
  openGraph: {
    title: "Top PW Courses 2026 – JEE, NEET, Foundation | Priyanshu PW",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "Priyanshu – India's #1 PW Brand Ambassador",
      }
    ],
    description:
      "Browse the best Physics Wallah courses. Get exclusive discounts using Priyanshu's verified coupon codes. JEE, NEET, Foundation & CUET batches.",
    url: "https://priyanshu-pw.vercel.app/courses",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Top PW Courses by Priyanshu",
  description: "Best Physics Wallah courses for JEE, NEET, Foundation and CUET preparation",
  url: "https://priyanshu-pw.vercel.app/courses",
  numberOfItems: batches.length,
  itemListElement: batches.map((batch, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "Course",
      name: batch.name,
      description: `${batch.subtitle} – ${batch.features.join(", ")}`,
      url: batch.pwUrl,
      offers: {
        "@type": "Offer",
        price: batch.discountedPrice,
        priceCurrency: "INR",
        seller: { "@type": "Person", name: "Priyanshu" },
      },
    },
  })),
};

export default function CoursesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CoursesContent />
    </>
  );
}
