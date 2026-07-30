import CoursesContent from "../components/CoursesContent";
import data from "../../public/data/coupons.json";

const { batches } = data;

export const metadata = {
  title: "Verified Physics Wallah Courses & Batches 2026: Save up to ₹5000",
  description:
    "Explore the best Physics Wallah (PW) courses for 2026 including Lakshya JEE, Arjuna NEET, UPSC, and Foundation batches. Apply verified discount codes to save money today.",
  keywords: [
    "PW courses 2026",
    "Physics Wallah JEE batch",
    "Lakshya JEE 2026",
    "Arjuna NEET 2026",
    "PW Foundation batch",
    "Physics Wallah UPSC",
    "best PW batch",
    "PW course discount",
    "verified PW codes"
  ],
  alternates: {
    canonical: "https://www.coupondaily.in/courses",
  },
  openGraph: {
    title: "Verified Physics Wallah Courses & Batches 2026",
    images: [
      {
        url: "https://www.coupondaily.in/logo.png",
        width: 1200,
        height: 630,
        alt: "Physics Wallah Courses 2026",
      }
    ],
    description:
      "Explore the best Physics Wallah courses for 2026. Get exclusive discounts using verified coupon codes for JEE, NEET, and UPSC batches.",
    url: "https://www.coupondaily.in/courses",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.coupondaily.in/courses#webpage",
      url: "https://www.coupondaily.in/courses",
      name: "Verified Physics Wallah Courses & Batches 2026 – Save up to ₹5000",
      description: "Explore the best Physics Wallah courses for 2026 including Lakshya JEE, Arjuna NEET, UPSC, and Foundation batches. Apply verified discount codes to save money today.",
      isPartOf: { "@id": "https://www.coupondaily.in/#website" },
      inLanguage: "en-IN",
      datePublished: "2026-01-15",
      dateModified: "2026-07-10T00:00:00.000Z",
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.coupondaily.in/courses#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.coupondaily.in" },
        { "@type": "ListItem", position: 2, name: "PW Courses", item: "https://www.coupondaily.in/courses" },
      ],
    },
    {
      "@type": "ItemList",
      "@id": "https://www.coupondaily.in/courses#itemlist",
      name: "Top PW Courses by Priyanshu",
      description: "Best Physics Wallah courses for JEE, NEET, Foundation and CUET preparation",
      url: "https://www.coupondaily.in/courses",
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
    },
  ],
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
