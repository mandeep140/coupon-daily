import { Inter } from "next/font/google";
import "./globals.css";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import MobileNav from "./components/MobileNav";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://priyanshu-pw.vercel.app"),
  title: {
    default: "Priyanshu PW Coupon Code | Bihar's #1 PW Brand Ambassador",
    template: "%s | Priyanshu PW – Bihar's Top Ambassador",
  },
  description:
    "Get exclusive PW (Physics Wallah) coupon codes by Priyanshu – India's #1 PW Brand Ambassador from Bihar. Save up to ₹500 on JEE, NEET, Foundation & Skill batches. 100% verified codes, updated daily.",
  keywords: [
    "PW coupon code",
    "Physics Wallah coupon",
    "PW discount code",
    "Priyanshu PW",
    "PW Bihar ambassador",
    "JEE coupon code",
    "NEET coupon code",
    "PW batch discount",
    "Physics Wallah promo code",
    "PW coupon code 2025",
    "Lakshya JEE coupon",
    "Arjuna NEET coupon",
    "PW brand ambassador Bihar",
    "free PW coupon",
  ],
  authors: [{ name: "Priyanshu", url: "https://priyanshu-pw.vercel.app" }],
  creator: "Priyanshu",
  publisher: "Priyanshu PW",
  category: "Education",
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://priyanshu-pw.vercel.app",
    siteName: "Priyanshu PW Coupon Codes",
    title: "Priyanshu PW Coupon Code | Bihar's #1 PW Brand Ambassador",
    description:
      "Get exclusive PW coupon codes by Priyanshu – India's #1 PW Brand Ambassador. Save up to ₹500 on JEE, NEET & Foundation batches. 100% verified codes!",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "Priyanshu PW – India's #1 PW Brand Ambassador Coupon Codes",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Priyanshu PW Coupon Code | Bihar's #1 Ambassador",
    description:
      "Exclusive PW coupon codes by Priyanshu. Save up to ₹500 on JEE, NEET & Foundation batches. 100% verified!",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://priyanshu-pw.vercel.app",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <SiteHeader />
        <main id="main-content" role="main" style={{ minHeight: "calc(100vh - 60px)" }}>
          {children}
        </main>
        <SiteFooter />
        <MobileNav />
      </body>
    </html>
  );
}
