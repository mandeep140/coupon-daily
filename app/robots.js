export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/_next/"],
      },
    ],
    sitemap: "https://priyanshu-pw.vercel.app/sitemap.xml",
    host: "https://priyanshu-pw.vercel.app",
  };
}
