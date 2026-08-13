export default function sitemap() {
  const baseUrl = "https://www.coupondaily.in";

  return [
    // Tier 1: Highest priority
    {
      url: baseUrl,
      lastModified: "2026-08-13",
      changeFrequency: "daily",
      priority: 1.0,
      images: [
        `${baseUrl}/og-image.png`,
        `${baseUrl}/priyanshu.jpg`,
      ],
    },
    {
      url: `${baseUrl}/pw-coupon-code`,
      lastModified: "2026-08-13",
      changeFrequency: "daily",
      priority: 0.95,
      images: [`${baseUrl}/og-image.png`],
    },
    {
      url: `${baseUrl}/coupons`,
      lastModified: "2026-08-13",
      changeFrequency: "daily",
      priority: 0.90,
    },
    // Tier 2: Exam-specific pages
    {
      url: `${baseUrl}/pw-jee-coupon-code`,
      lastModified: "2026-08-13",
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/pw-neet-coupon-code`,
      lastModified: "2026-08-13",
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/pw-gate-coupon-code`,
      lastModified: "2026-08-13",
      changeFrequency: "weekly",
      priority: 0.82,
    },
    {
      url: `${baseUrl}/pw-upsc-coupon-code`,
      lastModified: "2026-08-13",
      changeFrequency: "weekly",
      priority: 0.82,
    },
    {
      url: `${baseUrl}/pw-ssc-coupon-code`,
      lastModified: "2026-08-13",
      changeFrequency: "weekly",
      priority: 0.78,
    },
    {
      url: `${baseUrl}/pw-skills-coupon-code`,
      lastModified: "2026-08-08",
      changeFrequency: "weekly",
      priority: 0.78,
    },
    {
      url: `${baseUrl}/pw-vidyapeeth-coupon-code`,
      lastModified: "2026-08-08",
      changeFrequency: "weekly",
      priority: 0.82,
    },
    // Tier 3: Physics Wallah brand pages
    {
      url: `${baseUrl}/pw-store-coupon-code`,
      lastModified: "2026-08-12",
      changeFrequency: "weekly",
      priority: 0.82,
    },
    // Tier 4: Guides and informational
    {
      url: `${baseUrl}/how-to-use-pw-coupon-code`,
      lastModified: "2026-01-15",
      changeFrequency: "monthly",
      priority: 0.80,
    },
    {
      url: `${baseUrl}/how-we-verify`,
      lastModified: "2026-08-08",
      changeFrequency: "monthly",
      priority: 0.72,
    },
    {
      url: `${baseUrl}/courses`,
      lastModified: "2026-08-08",
      changeFrequency: "weekly",
      priority: 0.70,
    },
    {
      url: `${baseUrl}/resources`,
      lastModified: "2026-08-08",
      changeFrequency: "weekly",
      priority: 0.65,
    },
    // Tier 5: About and trust pages
    {
      url: `${baseUrl}/about`,
      lastModified: "2026-08-08",
      changeFrequency: "monthly",
      priority: 0.65,
      images: [
        `${baseUrl}/priyanshu.jpg`,
        ...Array.from({ length: 6 }, (_, i) => `${baseUrl}/photos/${i + 1}.png`),
      ],
    },
    {
      url: `${baseUrl}/editorial-policy`,
      lastModified: "2026-01-15",
      changeFrequency: "yearly",
      priority: 0.50,
    },
    {
      url: `${baseUrl}/affiliate-disclosure`,
      lastModified: "2026-01-15",
      changeFrequency: "yearly",
      priority: 0.45,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: "2026-01-15",
      changeFrequency: "yearly",
      priority: 0.40,
    },
    // Tier 6: Blog pages
    {
      url: `${baseUrl}/blog`,
      lastModified: "2026-08-12",
      changeFrequency: "weekly",
      priority: 0.80,
    },
    {
      url: `${baseUrl}/blog/pw-coupon-code-expired-fix`,
      lastModified: "2026-08-12",
      changeFrequency: "monthly",
      priority: 0.78,
    },
    {
      url: `${baseUrl}/blog/pw-coupon-code-step-by-step-screenshots`,
      lastModified: "2026-08-12",
      changeFrequency: "monthly",
      priority: 0.78,
    },
    {
      url: `${baseUrl}/blog/physics-wallah-vs-unacademy-vedantu-pricing-comparison`,
      lastModified: "2026-08-12",
      changeFrequency: "monthly",
      priority: 0.78,
    },
    {
      url: `${baseUrl}/blog/pw-coupon-code-not-working-fix`,
      lastModified: "2026-08-08",
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/blog/lakshya-vs-arjuna-vs-yakeen-batch-comparison-2027`,
      lastModified: "2026-08-08",
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/blog/pwsat-scholarship-test-2026-complete-guide`,
      lastModified: "2026-08-08",
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/blog/pw-coupon-code-vs-promo-code-vs-referral-code`,
      lastModified: "2026-08-08",
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/blog/pw-foundation-coupon-code-class-6-to-10`,
      lastModified: "2026-08-08",
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/blog/pw-coupon-code-kaise-use-kare-2026`,
      lastModified: "2026-08-08",
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/blog/physics-wallah-goat-sale-july-2026`,
      lastModified: "2026-08-08",
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/blog/pw-guru-purnima-sale-july-2026`,
      lastModified: "2026-08-08",
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/blog/5-ways-to-save-money-on-pw-courses`,
      lastModified: "2026-08-08",
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/blog/pw-batch-wise-coupon-codes-list-2026`,
      lastModified: "2026-08-08",
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/blog/pw-vidyapeeth-offline-center-coupon-code-2026`,
      lastModified: "2026-08-08",
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/blog/how-to-find-genuine-pw-coupon-codes`,
      lastModified: "2026-08-08",
      changeFrequency: "monthly",
      priority: 0.78,
    },
    {
      url: `${baseUrl}/blog/best-time-to-buy-pw-courses-2026`,
      lastModified: "2026-08-08",
      changeFrequency: "monthly",
      priority: 0.78,
    },
    {
      url: `${baseUrl}/blog/pw-independence-day-sale-august-2026`,
      lastModified: "2026-08-08",
      changeFrequency: "monthly",
      priority: 0.78,
    },
    {
      url: `${baseUrl}/blog/pw-store-coupon-code-2026`,
      lastModified: "2026-08-11",
      changeFrequency: "monthly",
      priority: 0.78,
    },
  ];
}