import HomeContent from "./components/HomeContent";
import { getSiteData } from "../lib/siteData";

export async function generateMetadata() {
  const data = await getSiteData();
  const code = data.codes.universal;
  return {
    title: "PW Coupon Code 2026–2027 – Verified Physics Wallah Codes Today | Save Up to ₹5000",
    description: `Get PW coupon code ${code} by Priyanshu – an Official PW Campus Ambassador from IIT Patna. Updated today. Save ₹100 to ₹5000 on JEE, NEET, GATE, UPSC, SSC, CA, Foundation & Skill batches. Works for new users and all batches.`,
    openGraph: {
      title: "PW Coupon Code 2026–2027 – Verified Physics Wallah Codes Today | Save Up to ₹5000",
      description: `Use PW coupon code ${code} by Priyanshu – an Official PW Campus Ambassador from IIT Patna – and save ₹100 to ₹5000 on JEE, NEET, GATE, UPSC, SSC, CA, Foundation & Skill batches. Works for new users.`,
      url: "https://www.coupondaily.in",
      siteName: "CouponDaily",
      images: [
        {
          url: "https://www.coupondaily.in/og-image.png",
          width: 1200,
          height: 630,
          alt: "CouponDaily – PW Coupon Code 2026 – Save Up To ₹5000",
        },
      ],
      locale: "en_IN",
      type: "website",
    },
    alternates: {
      canonical: "https://www.coupondaily.in",
    },
  };
}

function buildJsonLd(data) {
  return {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.coupondaily.in/#organization",
      name: "CouponDaily",
      alternateName: "PW with Priyanshu",
      url: "https://www.coupondaily.in",
      logo: {
        "@type": "ImageObject",
        "@id": "https://www.coupondaily.in/#logo",
        url: "https://www.coupondaily.in/og-image.png",
        width: 1200,
        height: 630,
      },
      image: "https://www.coupondaily.in/og-image.png",
      description:
        "Verified PW coupon code educational guide, maintained by Priyanshu Shekhar – an Official PW Campus Ambassador from IIT Patna. Assisting students with Physics Wallah course selections.",
      founder: { "@id": "https://www.coupondaily.in/#person" },
      foundingDate: "2026",
      sameAs: [
        "https://youtube.com/@priyanshushekharpw",
        "https://www.instagram.com/priyanshuiitp",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        availableLanguage: ["Hindi", "English"],
        url: "https://wa.me/message/MU75BTWC3XWUK1",
      },
    },
    {
      "@type": "Person",
      "@id": "https://www.coupondaily.in/#person",
      name: "Priyanshu Shekhar",
      givenName: "Priyanshu",
      familyName: "Shekhar",
      jobTitle: "Official PW Campus Ambassador",
      description:
        "Priyanshu Shekhar is an Official PW Campus Ambassador, appointed by Physics Wallah. He is a student at IIT Patna and helps students across India save on Physics Wallah courses using verified coupon codes.",
      url: "https://www.coupondaily.in/about",
      image: {
        "@type": "ImageObject",
        url: "https://www.coupondaily.in/priyanshu.jpg",
        width: 400,
        height: 400,
      },
      sameAs: [
        "https://youtube.com/@priyanshushekharpw",
        "https://www.instagram.com/priyanshuiitp",
        "https://www.coupondaily.in/about",
      ],
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "IIT Patna",
        url: "https://www.iitp.ac.in",
        sameAs: "https://en.wikipedia.org/wiki/IIT_Patna",
      },
      affiliation: {
        "@type": "Organization",
        name: "Physics Wallah",
        url: "https://pw.live",
        sameAs: "https://en.wikipedia.org/wiki/Physics_Wallah",
      },
      worksFor: {
        "@type": "Organization",
        name: "Physics Wallah Campus Ambassador Program",
        url: "https://pw.live",
      },
      knowsAbout: [
        "PW Coupon Code",
        "Physics Wallah Coupon",
        "JEE Preparation",
        "NEET Preparation",
        "GATE Exam",
        "UPSC Preparation",
        "PW Courses",
        "Education Discounts India",
        "IIT Entrance Exam",
        "Physics Wallah Batches",
      ],
      award: "Official PW Campus Ambassador",
      honorificSuffix: "IIT Patna",
      nationality: "Indian",
    },
    {
      "@type": "WebSite",
      "@id": "https://www.coupondaily.in/#website",
      url: "https://www.coupondaily.in",
      name: "CouponDaily – PW Coupon Code 2026",
      description:
        "Get exclusive PW coupon codes for JEE, NEET, GATE, UPSC, SSC, Foundation & Skill batches. Save ₹150 to ₹5000 using Priyanshu's verified Physics Wallah coupon codes. an Official PW Campus Ambassador from IIT Patna.",
      publisher: { "@id": "https://www.coupondaily.in/#organization" },
      author: { "@id": "https://www.coupondaily.in/#person" },
      inLanguage: "en-IN",
      copyrightYear: 2026,
      copyrightHolder: { "@id": "https://www.coupondaily.in/#organization" },
    },
    {
      "@type": "WebPage",
      "@id": "https://www.coupondaily.in/#webpage",
      url: "https://www.coupondaily.in",
      name: "PW Coupon Code 2026 – Verified Physics Wallah Codes | Save Up to ₹5000",
      description:
        "Regularly verified PW coupon codes by Priyanshu – an Official PW Campus Ambassador from IIT Patna. Save up to ₹5000 on JEE, NEET, GATE, UPSC, SSC, Foundation & Skill batches. Updated when codes change.",
      isPartOf: { "@id": "https://www.coupondaily.in/#website" },
      author: { "@id": "https://www.coupondaily.in/#person" },
      inLanguage: "en-IN",
      datePublished: "2026-01-01",
      dateModified: data.couponCodes.primary.lastVerified,
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.coupondaily.in/#breadcrumb",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.coupondaily.in",
        },
      ],
    },
    {
      "@type": "ItemList",
      "@id": "https://www.coupondaily.in/#couponlist",
      name: "PW Coupon Codes 2026 by Priyanshu – Verified & Working",
      description:
        "Active PW coupon codes for JEE, NEET, GATE, UPSC, SSC, Foundation and Skill batches – updated by an Official PW Campus Ambassador",
      url: "https://www.coupondaily.in/coupons",
      numberOfItems: 1,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          item: {
            "@type": "Offer",
            name: `verified ambassador code ${data.codes.universal}`,
            description: `Verified ambassador code ${data.codes.universal} gives up to ₹5000 off on PW batches.`,
            url: "https://www.coupondaily.in",
            priceSpecification: {
              "@type": "PriceSpecification",
              price: 0,
              priceCurrency: "INR",
              description: "Up to ₹5000 discount",
            },
            seller: { "@id": "https://www.coupondaily.in/#organization" },
          }
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.coupondaily.in/#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "How to use PW coupon code by Priyanshu?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `The current verified ambassador code is ${data.codes.universal}. Copy the code from this website, go to pw.live or open the PW app, select your desired batch, and paste the code in the coupon field at checkout. Click Apply and the discount will be applied instantly. The code works on JEE, NEET, GATE, UPSC, SSC, Banking, CA, MBA and all other PW batches.`,
          },
        },
        {
          "@type": "Question",
          name: "Are Priyanshu's PW coupon codes genuine?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Priyanshu Shekhar is an Official PW campus ambassador. All coupon codes on this website are regularly verified, working, and directly sourced from Physics Wallah's official ambassador program. Every code is tested before publishing. If any code stops working, it is updated immediately.",
          },
        },
        {
          "@type": "Question",
          name: "How much discount can I get with PW coupon code?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `You can save ₹150 to ₹5000 on PW batches using Priyanshu's exclusive coupon code ${data.codes.universal}. The discount scales with the course price: ₹150 off on orders below ₹1999, ₹200 off on orders above ₹1999, ₹300 off on orders above ₹2999, and ₹500 off on orders above ₹4999. Premium batches can get higher savings up to ₹5000.`,
          },
        },
        {
          "@type": "Question",
          name: "What PW coupon code is best for JEE 2026?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `The current verified PW coupon code for JEE 2026 is ${data.codes.universal} (verified ambassador code by Priyanshu, IIT Patna). It gives ₹150 to ₹500 off on Lakshya JEE 2026, Arjuna JEE 2027, Prayas JEE dropper batch, and all other JEE programs on pw.live. Since most JEE batches are priced above ₹4,999, you will save ₹500 instantly at checkout.`,
          },
        },
        {
          "@type": "Question",
          name: "What is the best PW coupon code for NEET 2026?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `For NEET 2026, use Priyanshu's current verified PW coupon code ${data.codes.universal}. It works on Arjuna NEET, Lakshya NEET, and all other NEET preparation batches on pw.live. The discount is ₹150 to ₹500 depending on your batch price. Message Priyanshu on WhatsApp if you need help choosing between Arjuna and Lakshya NEET.`,
          },
        },
        {
          "@type": "Question",
          name: "Do the PW coupon codes work on all batches?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `Yes. The current verified code (${data.codes.universal}) is a universal PW coupon code that works on every batch and course on pw.live and the PW app. This includes JEE (Lakshya JEE, Arjuna JEE), NEET (Lakshya NEET, Arjuna NEET, Yakeen NEET), GATE Wallah, PW OnlyIAS UPSC, SSC Wallah, Banking Wallah, MBA Wallah, CA Wallah, UGC NET/CSIR NET, IIT JAM, CLAT, Railway Wallah, Foundation (Class 6–10), and all PW Skills courses. Last checked ${data.couponCodes.primary.lastVerified.slice(0, 10)}.`,
          },
        },
        {
          "@type": "Question",
          name: "Is there any extra fee or charge to use Priyanshu's PW coupon code?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. Priyanshu's PW coupon code is completely free to use. It only reduces the course price — no hidden fees, no registration charges, no extra conditions. You simply apply the code at checkout and pay the reduced price. There is never any charge for accessing or using this code.",
          },
        },
        {
          "@type": "Question",
          name: "What is a PW campus ambassador code?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `A PW campus ambassador code is a unique discount code officially issued by Physics Wallah to its campus ambassadors. These ambassadors are real students appointed by PW through their official program. Priyanshu Shekhar is an Official PW Campus Ambassador and his current code (${data.codes.universal}) is issued directly by Physics Wallah. Unlike random coupon codes found online, an ambassador code is tied to a verified person you can contact directly on WhatsApp.`,
          },
        },
        {
          "@type": "Question",
          name: "What is the PW coupon code today?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `The current PW coupon code today is ${data.codes.universal}, verified by Priyanshu – an Official PW Campus Ambassador from IIT Patna (last checked ${data.couponCodes.primary.lastVerified.slice(0, 10)}). This is the latest active code — use it at checkout on pw.live or the PW app on any JEE, NEET, GATE, UPSC, SSC, CA, Foundation, or Skill batch.`,
          },
        },
        {
          "@type": "Question",
          name: "Is there any PW coupon code for new users?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `Yes. The current PW coupon code ${data.codes.universal} works for new users as well as existing users. There is no separate new-user-only code — the ambassador code applies on any account's first purchase on pw.live. New users get the same ₹150 to ₹5000 discount depending on the batch price.`,
          },
        },
        {
          "@type": "Question",
          name: "Is there a PW coupon code for ₹1000 off?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `The ambassador code ${data.codes.universal} gives up to ₹5000 off on eligible PW batches. For savings of ₹1000 or more, you typically need to be enrolling during a PW sale event (such as Diwali Sale or Independence Day Sale) where the sale discount stacks with the ambassador code. The ambassador code alone gives ₹150–₹500 depending on the batch price. Combine the code with an active PW sale for maximum savings.`,
          },
        },
        {
          "@type": "Question",
          name: "Does the PW coupon code work on Yakeen NEET 2.0 2027 and Arjuna JEE 2027?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `Yes. The current code (${data.codes.universal}) works on Yakeen NEET 2.0 2027, Arjuna NEET 2027, Lakshya NEET 2027, Arjuna JEE 2027, Lakshya JEE 2027, Prayas JEE dropper 2027, Parishram batch 2027, and all other 2027-session PW batches on pw.live. Also try SAY100 as an additional code specifically for JEE, NEET, and Foundation batches.`,
          },
        },
      ],
    },
  ],
  };
}

export default async function Home() {
  const data = await getSiteData();
  const jsonLd = buildJsonLd(data);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomeContent />
    </>
  );
}
