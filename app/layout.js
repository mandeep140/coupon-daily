import { Inter } from "next/font/google";
import "./globals.css";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import MobileNav from "./components/MobileNav";
import Script from "next/script";

// Always render routes dynamically so coupon code updates from /admin reflect
// immediately across every page without waiting for a rebuild.
export const dynamic = "force-dynamic";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
});

export const metadata = {
  metadataBase: new URL("https://www.coupondaily.in"),
  title: {
    default: "PW Coupon Code 2026 – Physics Wallah Coupon | Priyanshu PW",
    template: "%s | Priyanshu PW – an Official PW Campus Ambassador",
  },
  description:
    "PW Coupon Code 2026: Get Physics Wallah coupon codes upto ₹5000 OFF on all PW online batches – JEE, NEET, GATE, UPSC, SSC, Foundation & Skill. Regularly verified codes by Priyanshu, an Official PW Campus Ambassador from IIT Patna.",
  authors: [{ name: "Priyanshu Shekhar", url: "https://www.coupondaily.in/about" }],
  creator: "Priyanshu Shekhar",
  publisher: "CouponDaily",
  category: "Education",
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.coupondaily.in",
    siteName: "CouponDaily – PW Coupon Code 2026",
    title: "PW Coupon Code 2026 – Physics Wallah Coupon | Priyanshu PW",
    description:
      "PW Coupon Code 2026: Get Physics Wallah coupon codes upto ₹5000 OFF on JEE, NEET, GATE, UPSC, SSC, Foundation & Skill batches. Verified by Priyanshu – an Official PW Campus Ambassador from IIT Patna.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "CouponDaily – PW Coupon Code 2026 – Save Up To ₹5000 on Physics Wallah",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PW Coupon Code 2026 – Physics Wallah Coupon",
    description:
      "Get Physics Wallah coupon codes upto ₹5000 OFF. Verified by Priyanshu – an Official PW Campus Ambassador from IIT Patna.",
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
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={inter.variable}>
      <head>
        <meta name="google-site-verification" content="hNBkaQckF8aTXyFe45mLUIPi8Kpe4caz3og19JcGLxo" />
        <meta name="theme-color" content="#F8C400" />

        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-EW9D96EB4P"
          strategy="afterInteractive"
        />
        <Script id="gtag" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-EW9D96EB4P');
          `}
        </Script>
      </head>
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
