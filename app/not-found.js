import Link from "next/link";
import data from "../public/data/coupons.json";

export const metadata = {
  title: "Page Not Found – CouponDaily",
  description: "The page you are looking for does not exist. Find PW coupon codes, Physics Wallah discounts, and course guides on CouponDaily.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div style={{ minHeight: "80vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 20px" }}>
      <div style={{ textAlign: "center", maxWidth: 480 }}>
        <div style={{ fontSize: 72, fontWeight: 800, color: "var(--pw-yellow)", lineHeight: 1, marginBottom: 16 }}>
          404
        </div>
        <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 12, color: "var(--text-primary)" }}>
          Page Not Found
        </h1>
        <p style={{ fontSize: 15, color: "var(--text-secondary)", lineHeight: 1.7, marginBottom: 32 }}>
          This page does not exist or may have been moved. Use the links below to find PW coupon codes and discounts.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/" className="btn-primary" style={{ fontSize: 14 }}>
            Go to Homepage
          </Link>
          <Link href="/pw-coupon-code" className="btn-secondary" style={{ fontSize: 14 }}>
            PW Coupon Code
          </Link>
          <Link href="/coupons" className="btn-secondary" style={{ fontSize: 14 }}>
            All Coupons
          </Link>
        </div>
        <p style={{ marginTop: 32, fontSize: 13, color: "var(--text-muted)" }}>
          Looking for a PW coupon code?{" "}
          <Link href="/pw-coupon-code" style={{ color: "var(--text-primary)", fontWeight: 600 }}>
            Use code {data.codes.universal}
          </Link>{" "}
          for up to ₹5000 off.
        </p>
      </div>
    </div>
  );
}
