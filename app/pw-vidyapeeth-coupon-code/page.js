import ExamCouponContent from "../components/ExamCouponContent";
import { getSiteData } from "../../lib/siteData";

export const metadata = {
  title: "PW Vidyapeeth Coupon Code 2026–2027 – Offline Center Seat Booking & Registration Discount | Priyanshu",
  description:
    "Get the verified PW Vidyapeeth coupon code for offline center seat booking and registration by Priyanshu – Official PW Campus Ambassador, IIT Patna. Discount on JEE, NEET offline admissions at PW Vidyapeeth Kota, Patna, Delhi & Lucknow centers.",
  authors: [{ name: "Priyanshu Shekhar", url: "https://www.coupondaily.in/about" }],
  alternates: { canonical: "https://www.coupondaily.in/pw-vidyapeeth-coupon-code" },
  openGraph: {
    type: "article",
    locale: "en_IN",
    url: "https://www.coupondaily.in/pw-vidyapeeth-coupon-code",
    siteName: "CouponDaily – PW Coupon Code 2026–2027",
    title: "PW Vidyapeeth Coupon Code 2026–2027 – Discount on Physics Wallah Offline Centers",
    description: "Use the verified PW Vidyapeeth coupon code by Priyanshu and get a discount on all PW Vidyapeeth offline center admissions.",
    images: [{ url: "/priyanshu.jpg", width: 800, height: 800, alt: "Priyanshu – PW Vidyapeeth Coupon Code" }],
  },
};

function buildJsonLd(data) {
  return {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.coupondaily.in/pw-vidyapeeth-coupon-code#webpage",
      url: "https://www.coupondaily.in/pw-vidyapeeth-coupon-code",
      name: "PW Vidyapeeth Coupon Code 2026–2027 – Discount on Physics Wallah Offline Centers",
      isPartOf: { "@id": "https://www.coupondaily.in/#website" },
      author: { "@id": "https://www.coupondaily.in/#person" },
      inLanguage: "en-IN",
      datePublished: "2026-07-05",
      dateModified: data.couponCodes.primary.lastVerified,
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.coupondaily.in/pw-vidyapeeth-coupon-code#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.coupondaily.in" },
        { "@type": "ListItem", position: 2, name: "PW Coupon Code", item: "https://www.coupondaily.in/pw-coupon-code" },
        { "@type": "ListItem", position: 3, name: "PW Vidyapeeth Coupon Code", item: "https://www.coupondaily.in/pw-vidyapeeth-coupon-code" },
      ],
    },
    {
      "@type": "Course",
      "@id": "https://www.coupondaily.in/pw-vidyapeeth-coupon-code#course-offer",
      name: "PW Vidyapeeth Offline Classroom Programs 2026–2027",
      description: `Physics Wallah Vidyapeeth offline classroom coaching for JEE and NEET with verified seat booking discount code ${data.codes.universal}.`,
      provider: {
        "@type": "Organization",
        name: "Physics Wallah Vidyapeeth",
        sameAs: "https://pw.live",
      },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "INR",
        category: "Educational Discount",
        name: `PW Vidyapeeth Coupon Code ${data.codes.universal}`,
        description: `Verified ambassador discount code for PW Vidyapeeth offline center admission and seat booking`,
        url: "https://www.coupondaily.in/pw-vidyapeeth-coupon-code",
        offeredBy: { "@type": "Person", "@id": "https://www.coupondaily.in/#person" },
      },
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.coupondaily.in/pw-vidyapeeth-coupon-code#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is the current PW Vidyapeeth coupon code?",
          acceptedAnswer: { "@type": "Answer", text: `The current verified PW Vidyapeeth coupon code is ${data.codes.universal}, provided by Priyanshu, an Official PW Campus Ambassador. It gives a discount on Physics Wallah offline center admissions.` },
        },
        {
          "@type": "Question",
          name: `Does the code ${data.codes.universal} work on all PW Vidyapeeth centers?`,
          acceptedAnswer: { "@type": "Answer", text: `Yes. The code ${data.codes.universal} works across PW Vidyapeeth offline and hybrid centers for admissions. Apply it at the time of fee payment to get the discount.` },
        },
        {
          "@type": "Question",
          name: "Is there a PW Vidyapeeth coupon code for seat booking?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `For PW Vidyapeeth offline center seat booking, contact Priyanshu directly on WhatsApp — he is an Official PW Campus Ambassador and can help you secure the best available discount on seat booking fees at PW Vidyapeeth centers in Kota, Patna, Delhi, and Lucknow. The ambassador code ${data.codes.universal} may be applicable at the time of fee payment depending on the center and batch.`,
          },
        },
        {
          "@type": "Question",
          name: "Is there a PW Vidyapeeth coupon code for registration?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `For PW Vidyapeeth registration discounts, the ambassador code ${data.codes.universal} by Priyanshu can be applied at the fee payment stage. Message Priyanshu on WhatsApp with your chosen center and batch — he will confirm whether the code applies to your specific registration and guide you through the process.`,
          },
        },
        {
          "@type": "Question",
          name: "Which PW Vidyapeeth offline centers are available?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "PW Vidyapeeth offline centers are available in Kota, Patna, Delhi (NCR), Lucknow, and other cities across India. Each center offers JEE and NEET preparation batches with live classroom teaching. Contact Priyanshu on WhatsApp to confirm availability at your nearest center and to apply the ambassador discount.",
          },
        },
      ],
    },
  ],
  };
}

export default async function PWVidyapeethCouponCodePage() {
  const data = await getSiteData();
  const jsonLd = buildJsonLd(data);

  const VIDYAPEETH_PAGE_DATA = {
    examName: "Vidyapeeth",
    h1: "PW Vidyapeeth Coupon Code 2026 – Discount on Physics Wallah Offline Centers",
    subtitle: `Use the verified PW Vidyapeeth coupon code (${data.codes.universal}) by Priyanshu – an Official PW Campus Ambassador from IIT Patna – and save on Physics Wallah Vidyapeeth (offline) and Vidyapeeth Pathshala (hybrid) center admissions.`,
    heroBadge: "Offline Centers",
    pwUrl: "https://pw.live/vidyapeeth-centers",
    discountText: "Discount on PW Vidyapeeth Admissions",
    introText: `Physics Wallah Vidyapeeth brings the high-quality, affordable education of PW to offline classrooms. With centers across India, PW Vidyapeeth provides state-of-the-art infrastructure, offline doubt solving, personalized mentoring, and printed study material for IIT JEE and NEET UG aspirants.

Use the PW Vidyapeeth coupon code (${data.codes.universal}) by Priyanshu during your admission process to get a discount on your batch fees. This code is applicable for both purely offline (Vidyapeeth) and hybrid (Vidyapeeth Pathshala) programs.

Priyanshu helps aspirants get the best deals and guidance for PW Vidyapeeth admissions. Message him on WhatsApp to get personalized assistance before enrolling at your nearest center.`,
    batches: [
      { name: "PW Vidyapeeth IIT JEE", category: "Offline Center" },
      { name: "PW Vidyapeeth NEET", category: "Offline Center" },
      { name: "Vidyapeeth Pathshala (Hybrid)", category: "Hybrid Center" },
      { name: "Foundation (Class 8-10)", category: "Offline Center" },
    ],
    faq: [
      {
        q: "What is the current PW Vidyapeeth coupon code?",
        a: `The current verified PW Vidyapeeth coupon code is ${data.codes.universal}, provided by Priyanshu. It gives you a discount on offline center admissions at Physics Wallah.`,
      },
      {
        q: `Does the code ${data.codes.universal} work for both JEE and NEET Vidyapeeth batches?`,
        a: `Yes. The code ${data.codes.universal} works on all PW Vidyapeeth admissions, regardless of whether you are enrolling for IIT JEE, NEET, or Foundation batches.`,
      },
      {
        q: "Can I use the coupon code for Vidyapeeth Pathshala (Hybrid) centers?",
        a: `Yes, the coupon code ${data.codes.universal} is applicable for admissions in Vidyapeeth Pathshala (hybrid) centers as well.`,
      },
      {
        q: "How do I apply the PW Vidyapeeth coupon code?",
        a: `You can apply the code ${data.codes.universal} during the online fee payment for your offline center admission via the PW app or pw.live website.`,
      },
    ],
    relatedLinks: [
      { href: "/pw-jee-coupon-code", label: "PW JEE Coupon Code", desc: "Discount on Lakshya JEE & Arjuna JEE" },
      { href: "/pw-neet-coupon-code", label: "PW NEET Coupon Code", desc: "Discount on Lakshya NEET & Arjuna NEET" },
      { href: "/pw-coupon-code", label: "PW Coupon Code", desc: "About Priyanshu's official ambassador code" },
      { href: "/coupons", label: "All PW Coupon Codes", desc: "Browse all active PW discount codes" },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ExamCouponContent
        codes={[data.codes.universal]} {...VIDYAPEETH_PAGE_DATA} />
    </>
  );
}
