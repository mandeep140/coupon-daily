export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/_next/"],
      },
    ],
    sitemap: "https://www.coupondaily.in/sitemap.xml",
    host: "https://www.coupondaily.in/",
  };
}
