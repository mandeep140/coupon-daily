export default function manifest() {
  return {
    name: "CouponDaily – PW Coupon Code 2026",
    short_name: "CouponDaily",
    description:
      "Get verified PW coupon codes by Priyanshu – an Official PW Campus Ambassador from IIT Patna. Save up to ₹5000 on all Physics Wallah courses.",
    start_url: "/",
    display: "standalone",
    background_color: "#FFFFFF",
    theme_color: "#F8C400",
    icons: [
      {
        src: "/logo.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/logo.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
    categories: ["education", "shopping"],
    lang: "en-IN",
  };
}
