export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/admin"],
      },
    ],
    sitemap: "https://www.coupondaily.in/sitemap.xml",
    host: "https://www.coupondaily.in",
  };
}
