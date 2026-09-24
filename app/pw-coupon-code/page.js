import PWCouponCodeContent from "../components/PWCouponCodeContent";
import { getSiteData } from "../../lib/siteData";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "PW Coupon Code Today (2026–2027) – Verified Physics Wallah Promo Codes | Save ₹150 to ₹5000",
  description:
    "Get active PW coupon code today verified by Priyanshu – an Official PW Campus Ambassador from IIT Patna. Save ₹150 to ₹5000 on all Physics Wallah batches: JEE 2027, NEET 2027, Prayas Dropper, GATE, UPSC, SSC, Foundation & Skill. Use SAY100 for JEE/NEET/Foundation.",
  authors: [{ name: "Priyanshu Shekhar", url: "https://www.coupondaily.in/about" }],
  alternates: {
    canonical: "https://www.coupondaily.in/pw-coupon-code",
  },
  openGraph: {
    type: "article",
    locale: "en_IN",
    url: "https://www.coupondaily.in/pw-coupon-code",
    siteName: "CouponDaily – PW Coupon Code 2026–2027",
    title: "PW Coupon Code Today (2026–2027) – Verified Physics Wallah Promo Codes",
    description:
      "Use PW coupon code today by Priyanshu – Official PW Campus Ambassador – and save ₹150 to ₹5000 on all Physics Wallah batches. JEE 2027, NEET 2027, GATE, UPSC, SSC, Foundation & Skill.",
    images: [
      {
        url: "/priyanshu.jpg",
        width: 800,
        height: 800,
        alt: "Priyanshu Shekhar – an Official PW Campus Ambassador, IIT Patna",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PW Coupon Code Today (2026–2027) – ₹150 to ₹5000 Off All PW Batches",
    description:
      "Get the current PW coupon code today by Priyanshu – an Official PW Campus Ambassador. Save ₹150 to ₹5000 on all PW batches.",
    images: ["/priyanshu.jpg"],
  },
};

function buildJsonLd(data) {
  return {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.coupondaily.in/pw-coupon-code#webpage",
      url: "https://www.coupondaily.in/pw-coupon-code",
      name: "PW Coupon Code 2026–2027 – Upto ₹5000 Discount on All Physics Wallah Courses",
      description: `Complete guide to PW coupon codes by Priyanshu – an Official PW Campus Ambassador. Use code ${data.codes.universal} for up to ₹5000 off on all PW batches.`,
      isPartOf: { "@id": "https://www.coupondaily.in/#website" },
      author: { "@id": "https://www.coupondaily.in/#person" },
      inLanguage: "en-IN",
      datePublished: "2026-01-15",
      dateModified: data.couponCodes.primary.lastVerified,
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.coupondaily.in/pw-coupon-code#breadcrumb",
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
          name: "PW Coupon Code",
          item: "https://www.coupondaily.in/pw-coupon-code",
        },
      ],
    },
    {
      "@type": "Course",
      "@id": "https://www.coupondaily.in/pw-coupon-code#course-offer",
      name: "Physics Wallah Online Batches 2026–2027",
      description: `Universal PW coupon code discount: use code ${data.codes.universal} by Priyanshu Shekhar (Official PW Campus Ambassador, IIT Patna) for up to ₹5000 off on all PW batches including JEE, NEET, GATE, UPSC, SSC, Foundation and Skill courses.`,
      provider: {
        "@type": "Organization",
        name: "Physics Wallah",
        sameAs: "https://pw.live",
      },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "INR",
        category: "Educational Discount",
        description: `Verified ambassador discount code ${data.codes.universal} providing ₹150 to ₹5000 instant discount on pw.live`,
        url: "https://www.coupondaily.in/pw-coupon-code",
        offeredBy: {
          "@type": "Person",
          "@id": "https://www.coupondaily.in/#person",
          name: "Priyanshu Shekhar",
          url: "https://www.coupondaily.in/about",
        },
      },
    },
    {
      "@type": "HowTo",
      "@id": "https://www.coupondaily.in/pw-coupon-code#howto",
      name: `How to Use PW Coupon Code ${data.codes.universal} on pw.live`,
      description:
        "Step-by-step guide to apply Priyanshu's PW coupon code on pw.live and save up to ₹5000 on your course.",
      totalTime: "PT2M",
      step: [
        {
          "@type": "HowToStep",
          position: 1,
          name: "Copy the Coupon Code",
          text: `Click the Copy Code button on this page to copy the code ${data.codes.universal} to your clipboard.`,
        },
        {
          "@type": "HowToStep",
          position: 2,
          name: "Visit pw.live",
          text: "Open pw.live in your browser or launch the Physics Wallah app on your phone.",
        },
        {
          "@type": "HowToStep",
          position: 3,
          name: "Select Your Batch",
          text: "Browse the available courses and click on the batch you want to enrol in — JEE, NEET, GATE, UPSC, or any other.",
        },
        {
          "@type": "HowToStep",
          position: 4,
          name: "Apply the Code at Checkout",
          text: `On the checkout screen, find the coupon or promo code field. Paste ${data.codes.universal} and click Apply.`,
        },
        {
          "@type": "HowToStep",
          position: 5,
          name: "Get Your Discount",
          text: "Your discount of up to ₹5000 will be applied immediately. Confirm the reduced price and complete payment.",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.coupondaily.in/pw-coupon-code#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is the current PW coupon code?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `The current verified PW coupon code is ${data.codes.universal}, provided by Priyanshu, an Official PW Campus Ambassador (last checked ${data.couponCodes.primary.lastVerified.slice(0, 10)}). It gives upto ₹5000 off on all PW courses and batches on pw.live.`,
          },
        },
        {
          "@type": "Question",
          name: `Is ${data.codes.universal} applicable on all PW courses?`,
          acceptedAnswer: {
            "@type": "Answer",
            text: `Yes. ${data.codes.universal} is a universal PW coupon code that works on all Physics Wallah batches including JEE, NEET, GATE, UPSC, SSC, Foundation, Skill, Banking, CA, MBA, UGC NET, IIT JAM, CLAT, Railway and more.`,
          },
        },
        {
          "@type": "Question",
          name: "How do I apply a PW coupon code on pw.live?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `Go to pw.live and select the batch you want. Proceed to the checkout page, enter the coupon code ${data.codes.universal} in the promo code field, and click Apply. The discount gets applied immediately.`,
          },
        },
        {
          "@type": "Question",
          name: "Is Priyanshu's PW coupon code genuine?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Priyanshu is an Official PW Campus Ambassador. His coupon code comes directly from PW's official ambassador program, and this site's editorial policy explains exactly how each code is verified.",
          },
        },
        {
          "@type": "Question",
          name: "How much discount can I get with the current PW coupon code?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The discount is tiered: ₹150 off on orders below ₹1999, ₹200 off on orders above ₹1999, ₹300 off on orders above ₹2999, and ₹500 off on orders above ₹4999. For premium long-term batches the savings can go up to ₹5000.",
          },
        },
        {
          "@type": "Question",
          name: "Is there any extra charge to use a PW coupon code?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. Priyanshu's PW coupon codes are completely free. They only bring the course price down. There are no hidden fees or conditions.",
          },
        },
        {
          "@type": "Question",
          name: "What if my PW coupon code is not working?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Ambassador codes are usage-capped, so an old code you saw elsewhere may have already been retired. Check this page for the current code, or message Priyanshu directly on WhatsApp to confirm.",
          },
        },
        {
          "@type": "Question",
          name: `Can I use the PW coupon code for JEE and NEET both?`,
          acceptedAnswer: {
            "@type": "Answer",
            text: `Yes. The code ${data.codes.universal} works on both JEE batches (Lakshya JEE 2027, Arjuna JEE 2027) and NEET batches (Lakshya NEET 2027, Arjuna NEET 2027, Yakeen NEET 2.0 2027). The same universal code applies to all exam categories. Additionally, SAY100 is a category-specific code also valid for JEE, NEET, and Foundation batches.`,
          },
        },
        {
          "@type": "Question",
          name: "What is the PW coupon code for new users?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `New users can use ${data.codes.universal} at checkout on pw.live — it works for first-time purchases as well as returning users. There is no separate new-user code. Simply create your account, select a batch, and apply ${data.codes.universal} at the payment screen.`,
          },
        },
        {
          "@type": "Question",
          name: "What PW coupon code gives ₹500 off?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `The code ${data.codes.universal} gives ₹500 off on PW batches priced above ₹4,999. Most full JEE and NEET batches (Arjuna JEE 2027, Lakshya JEE 2027, Yakeen NEET 2.0 2027, Lakshya NEET 2027) are priced above this threshold, so you will save ₹500 at checkout. For batches priced ₹1,999–₹2,999 the saving is ₹200, and for batches above ₹2,999 it is ₹300.`,
          },
        },
        {
          "@type": "Question",
          name: "What is the PW coupon code for ₹250 off or ₹100 off?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `The code ${data.codes.universal} automatically gives ₹150 off on batches below ₹1,999, ₹200 off on batches between ₹1,999–₹2,999, and ₹300 off on batches between ₹2,999–₹4,999. There is no separate code for a fixed ₹250 or ₹100 discount — the saving is tiered automatically based on the batch price at checkout.`,
          },
        },
      ],
    },
  ],
  };
}

export default async function PWCouponCodePage() {
  const data = await getSiteData();
  const jsonLd = buildJsonLd(data);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PWCouponCodeContent />
    </>
  );
}
