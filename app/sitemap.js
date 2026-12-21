export default function sitemap() {
  const baseUrl = "https://www.coupondaily.in";

  return [
    // Tier 1: Core pages — updated Aug 23 with expanded keyword targeting
    {
      url: baseUrl,
      lastModified: "2026-10-01",
      images: [`${baseUrl}/og-image.png`, `${baseUrl}/priyanshu.jpg`],
    },
    {
      url: `${baseUrl}/pw-coupon-code`,
      lastModified: "2026-10-01",
      images: [`${baseUrl}/og-image.png`],
    },
    {
      url: `${baseUrl}/coupons`,
      lastModified: "2026-10-01",
    },
    // Tier 2: Exam-specific pillar pages — updated Aug 23 for 2027 batch targeting
    {
      url: `${baseUrl}/pw-jee-coupon-code`,
      lastModified: "2026-10-01",
    },
    {
      url: `${baseUrl}/pw-neet-coupon-code`,
      lastModified: "2026-10-01",
    },
    {
      url: `${baseUrl}/pw-gate-coupon-code`,
      lastModified: "2026-10-01",
    },
    {
      url: `${baseUrl}/pw-upsc-coupon-code`,
      lastModified: "2026-10-01",
    },
    {
      url: `${baseUrl}/pw-ssc-coupon-code`,
      lastModified: "2026-10-01",
    },
    {
      url: `${baseUrl}/pw-skills-coupon-code`,
      lastModified: "2026-10-01",
    },
    {
      url: `${baseUrl}/pw-vidyapeeth-coupon-code`,
      lastModified: "2026-10-01",
    },
    {
      url: `${baseUrl}/pw-test-series-coupon-code`,
      lastModified: "2026-11-15",
    },
    {
      url: `${baseUrl}/pw-mba-coupon-code`,
      lastModified: "2026-12-01",
    },
    {
      url: `${baseUrl}/pw-iit-jam-coupon-code`,
      lastModified: "2026-12-01",
    },
    {
      url: `${baseUrl}/pw-clat-coupon-code`,
      lastModified: "2026-12-01",
    },
    {
      url: `${baseUrl}/pw-ca-coupon-code`,
      lastModified: "2026-12-22",
    },
    {
      url: `${baseUrl}/pw-cs-executive-coupon-code`,
      lastModified: "2026-12-01",
    },
    {
      url: `${baseUrl}/pw-acca-coupon-code`,
      lastModified: "2026-12-01",
    },
    {
      url: `${baseUrl}/pw-ugc-net-coupon-code`,
      lastModified: "2026-12-01",
    },
    {
      url: `${baseUrl}/pw-csir-net-coupon-code`,
      lastModified: "2026-12-01",
    },
    {
      url: `${baseUrl}/pw-banking-coupon-code`,
      lastModified: "2026-12-01",
    },
    {
      url: `${baseUrl}/pw-railway-coupon-code`,
      lastModified: "2026-12-01",
    },
    {
      url: `${baseUrl}/pw-bpsc-coupon-code`,
      lastModified: "2026-12-01",
    },
    {
      url: `${baseUrl}/pw-judiciary-coupon-code`,
      lastModified: "2026-12-01",
    },
    {
      url: `${baseUrl}/pw-vishwas-diwas-coupon-code`,
      lastModified: "2026-12-01",
    },
    // Tier 3: Store
    {
      url: `${baseUrl}/pw-store-coupon-code`,
      lastModified: "2026-10-01",
    },
    // Tier 4: Guides and informational
    {
      url: `${baseUrl}/how-to-use-pw-coupon-code`,
      lastModified: "2026-10-01",
    },
    {
      url: `${baseUrl}/how-we-verify`,
      lastModified: "2026-09-24",
    },
    {
      url: `${baseUrl}/courses`,
      lastModified: "2026-09-24",
    },
    {
      url: `${baseUrl}/resources`,
      lastModified: "2026-09-24",
    },
    // Tier 5: About and trust pages
    {
      url: `${baseUrl}/about`,
      lastModified: "2026-09-24",
      images: [
        `${baseUrl}/priyanshu.jpg`,
        ...Array.from({ length: 6 }, (_, i) => `${baseUrl}/photos/${i + 1}.png`),
      ],
    },
    {
      url: `${baseUrl}/editorial-policy`,
      lastModified: "2026-01-15",
    },
    {
      url: `${baseUrl}/affiliate-disclosure`,
      lastModified: "2026-01-15",
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: "2026-01-15",
    },
    // Tier 6: Blog pages
    {
      url: `${baseUrl}/blog`,
      lastModified: "2026-10-01",
    },
    // New UPSC batch blogs: November 2026
    {
      url: `${baseUrl}/blog/pw-onlyias-srijan-prelims-2027`,
      lastModified: "2026-11-08",
      images: [`${baseUrl}/og-image.png`],
    },
    {
      url: `${baseUrl}/blog/pw-onlyias-foundation-2028-pinnacle-sankalp`,
      lastModified: "2026-11-08",
      images: [`${baseUrl}/og-image.png`],
    },
    {
      url: `${baseUrl}/blog/pw-upsc-optional-sociology-psir-anthropology-2027`,
      lastModified: "2026-11-08",
      images: [`${baseUrl}/og-image.png`],
    },
    // Fresh festive & high-demand blog posts (October 2026)
    {
      url: `${baseUrl}/blog/pw-gyan-utsav-diwali-mela-2026-neet-offers`,
      lastModified: "2026-10-27",
      images: [`${baseUrl}/og-image.png`],
    },
    {
      url: `${baseUrl}/blog/pw-gandhi-jayanti-offer-2026-coupon-code`,
      lastModified: "2026-10-01",
      images: [`${baseUrl}/og-image.png`],
    },
    {
      url: `${baseUrl}/blog/pw-diwali-sale-2026-coupon-code-offers`,
      lastModified: "2026-10-01",
      images: [`${baseUrl}/og-image.png`],
    },
    {
      url: `${baseUrl}/blog/pw-prayas-batch-coupon-code-2027-dropper`,
      lastModified: "2026-10-01",
      images: [`${baseUrl}/og-image.png`],
    },
    {
      url: `${baseUrl}/blog/pw-coupon-code-1000-off-maximum-discount-guide`,
      lastModified: "2026-10-01",
      images: [`${baseUrl}/og-image.png`],
    },
    // SAY100 — category-specific code for JEE, NEET & Foundation
    {
      url: `${baseUrl}/blog/pw-say100-coupon-code-jee-neet-foundation`,
      lastModified: "2026-09-24",
    },
    {
      url: `${baseUrl}/blog/pw-coupon-code-expired-fix`,
      lastModified: "2026-09-24",
    },
    {
      url: `${baseUrl}/blog/pw-coupon-code-step-by-step-screenshots`,
      lastModified: "2026-09-24",
    },
    {
      url: `${baseUrl}/blog/physics-wallah-vs-unacademy-vedantu-pricing-comparison`,
      lastModified: "2026-09-24",
    },
    {
      url: `${baseUrl}/blog/pw-coupon-code-not-working-fix`,
      lastModified: "2026-09-24",
    },
    {
      url: `${baseUrl}/blog/lakshya-vs-arjuna-vs-yakeen-batch-comparison-2027`,
      lastModified: "2026-09-24",
    },
    {
      url: `${baseUrl}/blog/pwsat-scholarship-test-2026-complete-guide`,
      lastModified: "2026-09-24",
    },
    {
      url: `${baseUrl}/blog/pw-coupon-code-vs-promo-code-vs-referral-code`,
      lastModified: "2026-09-24",
    },
    {
      url: `${baseUrl}/blog/pw-foundation-coupon-code-class-6-to-10`,
      lastModified: "2026-09-24",
    },
    {
      url: `${baseUrl}/blog/pw-coupon-code-kaise-use-kare-2026`,
      lastModified: "2026-09-24",
    },
    {
      url: `${baseUrl}/blog/physics-wallah-goat-sale-july-2026`,
      lastModified: "2026-09-24",
    },
    {
      url: `${baseUrl}/blog/pw-guru-purnima-sale-july-2026`,
      lastModified: "2026-09-24",
    },
    {
      url: `${baseUrl}/blog/5-ways-to-save-money-on-pw-courses`,
      lastModified: "2026-09-24",
    },
    {
      url: `${baseUrl}/blog/pw-batch-wise-coupon-codes-list-2026`,
      lastModified: "2026-09-24",
    },
    {
      url: `${baseUrl}/blog/pw-vidyapeeth-offline-center-coupon-code-2026`,
      lastModified: "2026-09-24",
    },
    {
      url: `${baseUrl}/blog/how-to-find-genuine-pw-coupon-codes`,
      lastModified: "2026-09-24",
    },
    {
      url: `${baseUrl}/blog/best-time-to-buy-pw-courses-2026`,
      lastModified: "2026-09-24",
    },
    {
      url: `${baseUrl}/blog/pw-independence-day-sale-august-2026`,
      lastModified: "2026-09-24",
    },
    {
      url: `${baseUrl}/blog/pw-store-coupon-code-2026`,
      lastModified: "2026-09-24",
    },
    {
      url: `${baseUrl}/blog/pw-skillswallah-ai-engineer-program-coupon-code`,
      lastModified: "2026-11-28",
    },
    {
      url: `${baseUrl}/blog/pw-parakram-gate-2028-cs-it-batch-b-coupon-code`,
      lastModified: "2026-11-28",
    },
    {
      url: `${baseUrl}/blog/pw-shreshth-gate-2029-cs-it-batch-b-coupon-code`,
      lastModified: "2026-11-28",
    },
    {
      url: `${baseUrl}/blog/pw-parakram-shreshth-ese-gate-2028-2029-batch-b`,
      lastModified: "2026-11-25",
    },
    {
      url: `${baseUrl}/blog/pw-ssc-banking-railway-mahapack-coupon-code-comparison`,
      lastModified: "2026-12-01",
    },
    {
      url: `${baseUrl}/blog/pw-upcoming-sales-events-calendar-2027`,
      lastModified: "2026-12-07",
    },
    {
      url: `${baseUrl}/blog/pw-board-exam-crash-course-jee-neet-reality-check-2027`,
      lastModified: "2026-12-07",
    },
    {
      url: `${baseUrl}/blog/pw-ca-coupon-code-foundation-inter-final`,
      lastModified: "2026-12-22",
    },
  ];
}