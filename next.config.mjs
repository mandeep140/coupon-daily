/** @type {import('next').NextConfig} */

const isDev = process.env.NODE_ENV !== "production";

const securityHeaders = [
  {
    key: "X-DNS-Prefetch-Control",
    value: "on",
  },
  {
    key: "X-Frame-Options",
    value: "SAMEORIGIN",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://www.googletagmanager.com`,
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com",
      "img-src 'self' data: https:",
      `connect-src 'self'${isDev ? " ws: wss:" : ""} https://www.google-analytics.com https://analytics.google.com https://www.googletagmanager.com https://stats.g.doubleclick.net`,
      "frame-ancestors 'none'",
    ].join("; "),
  },
];

const nextConfig = {
  experimental: {
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
  async redirects() {
    return [
      // 301 redirect: /pw-discount-code → /pw-coupon-code (duplicate content fix)
      {
        source: "/pw-discount-code",
        destination: "/pw-coupon-code",
        permanent: true,
      },
      // Normalise trailing slash variants
      {
        source: "/pw-coupon-code/",
        destination: "/pw-coupon-code",
        permanent: true,
      },
      // Merged pages → consolidated into /pw-coupon-code
      {
        source: "/pw-promo-code",
        destination: "/pw-coupon-code",
        permanent: true,
      },
      {
        source: "/pw-ambassador-code",
        destination: "/pw-coupon-code",
        permanent: true,
      },
      {
        source: "/physics-wallah-coupon-code",
        destination: "/pw-coupon-code",
        permanent: true,
      },
      {
        source: "/blog/pw-parakram-shreshth-gate-cs-it-2028-2029",
        destination: "/blog/pw-parakram-gate-2028-cs-it-batch-b-coupon-code",
        permanent: true,
      },
      {
        source: "/pw-law-coupon-code",
        destination: "/pw-clat-coupon-code",
        permanent: true,
      },
      {
        source: "/pw-vishwas-diwas",
        destination: "/pw-vishwas-diwas-coupon-code",
        permanent: true,
      },
      {
        source: "/pw-viswaas-diwas",
        destination: "/pw-vishwas-diwas-coupon-code",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
      // Cache static assets aggressively
      {
        source: "/og-image.png",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [390, 640, 768, 1024, 1200],
    imageSizes: [32, 64, 96, 128, 256],
  },
};

export default nextConfig;
