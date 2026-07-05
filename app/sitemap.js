export default function sitemap() {
  const baseUrl = "https://www.coupondaily.in";
  const lastModified = new Date().toISOString();

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: "daily",
      priority: 1.0,
      images: [
        `${baseUrl}/priyanshu.jpg`,
        `${baseUrl}/logo.png`,
      ],
    },
    {
      url: `${baseUrl}/pw-coupon-code`,
      lastModified,
      changeFrequency: "daily",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/coupons`,
      lastModified,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/pw-ambassador-code`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/pw-discount-code`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.88,
    },
    {
      url: `${baseUrl}/physics-wallah-coupon-code`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.87,
    },
    {
      url: `${baseUrl}/pw-jee-coupon-code`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/pw-neet-coupon-code`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/pw-gate-coupon-code`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.82,
    },
    {
      url: `${baseUrl}/pw-upsc-coupon-code`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.82,
    },
    {
      url: `${baseUrl}/pw-ssc-coupon-code`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.78,
    },
    {
      url: `${baseUrl}/pw-skills-coupon-code`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.78,
    },
    {
      url: `${baseUrl}/pw-vidyapeeth-coupon-code`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.82,
    },
    {
      url: `${baseUrl}/how-to-use-pw-coupon-code`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/courses`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/resources`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.65,
    },
    {
      url: `${baseUrl}/about`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
      images: [
        `${baseUrl}/priyanshu.jpg`,
        ...Array.from({ length: 6 }, (_, i) => `${baseUrl}/photos/${i + 1}.png`),
      ],
    },
  ];
}