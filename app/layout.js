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
    default: "PW Coupon Code 2026 – Physics Wallah Coupon | Priyanshu PW",
    template: "%s | Priyanshu PW – India's #1 PW Ambassador",
  },
  description:
    "PW Coupon Code 2026: Get Physics Wallah coupon codes upto ₹5000 OFF on all PW online batches – JEE, NEET, Foundation & Skill. 100% verified codes by Priyanshu, India's #1 PW Brand Ambassador from Bihar. Updated daily!",
  keywords: [
    "PW coupon code",
    "PW coupon code 2026",
    "Physics Wallah coupon code",
    "Physics Wallah coupon",
    "PW coupon",
    "PW discount code",
    "PW promo code",
    "Physics Wallah promo code",
    "JEE coupon code",
    "NEET coupon code",
    "Lakshya JEE coupon",
    "Arjuna NEET coupon",
    "PW batch discount",
    "PW coupon code for JEE",
    "PW coupon code for NEET",
    "Priyanshu PW",
    "PW brand ambassador Bihar",
    "Physics Wallah ambassador coupon",
  ],
  authors: [{ name: "Priyanshu", url: "https://priyanshu-pw.vercel.app/about" }],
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
    siteName: "Priyanshu PW – PW Coupon Codes 2026",
    title: "PW Coupon Code 2026 – Physics Wallah Coupon | Priyanshu PW",
    description:
      "PW Coupon Code 2026: Get Physics Wallah coupon codes upto ₹5000 OFF on JEE, NEET, Foundation & Skill batches. Verified by Priyanshu – India's #1 PW Brand Ambassador.",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "PW Coupon Code 2026 – Priyanshu PW Brand Ambassador",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PW Coupon Code 2026 – Physics Wallah Coupon",
    description:
      "Get Physics Wallah coupon codes upto ₹5000 OFF. Verified by Priyanshu – India's #1 PW Brand Ambassador from Bihar. Updated daily!",
    images: ["/logo.png"],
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
