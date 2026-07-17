import { Inter } from "next/font/google";
import "./globals.css";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import MobileNav from "./components/MobileNav";
import Script from "next/script";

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
    template: "%s | Priyanshu PW – India's #1 PW Campus Ambassador",
  },
  description:
    "PW Coupon Code 2026: Get Physics Wallah coupon codes upto ₹5000 OFF on all PW online batches – JEE, NEET, GATE, UPSC, SSC, Foundation & Skill. 100% verified codes by Priyanshu, India's #1 PW Campus Ambassador from IIT Patna. Updated daily!",
  keywords: [
    "pw coupon code",
    "pw coupon code 2026 batch",
    "physics wallah coupon code",
    "pw batch coupon code",
    "coupon code for pw",
    "pw coupon code 1000 off",
    "pw coupon code 500 off",
    "pw coupon code 2026",
    "pw discount coupon code",
    "pw code for discount",
    "pw coupon code 250 off",
    "pw gate coupon code",
    "coupon code for physics wallah",
    "pw course coupon code",
    "pw neet coupon code",
    "pw upsc coupon code",
    "pw skills coupon code",
    "physics wallah coupon",
    "gate wallah coupon code",
    "pw jee coupon code",
    "pw ka coupon code",
    "pw coupon code for discount",
    "pw udaan batch coupon code",
    "pw coupon code for gate",
    "pw vidyapeeth coupon code",
    "pw coupon code today",
    "physics wallah coupon code for neet",
    "coupon code of pw",
    "pw new coupon code",
    "pw 500 coupon code",
    "physics wallah discount coupon code",
    "PW campus ambassador",
    "PW campus ambassador IIT Patna",
    "Priyanshu PW",
    "Priyanshu Shekhar IIT Patna",
    "Physics Wallah ambassador coupon",
    "PW coupon code",
    "Physics Wallah coupon",
    "PW discount code",
    "PW promo code",
    "Physics Wallah promo code",
    "JEE coupon code",
    "NEET coupon code",
    "Lakshya JEE coupon",
    "Arjuna NEET coupon",
    "PW batch discount",
  ],
  authors: [{ name: "Priyanshu Shekhar", url: "https://www.coupondaily.in/about" }],
  creator: "Priyanshu Shekhar",
  publisher: "CouponDaily",
  category: "Education",
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.coupondaily.in",
    siteName: "CouponDaily – PW Coupon Code 2026",
    title: "PW Coupon Code 2026 – Physics Wallah Coupon | Priyanshu PW",
    description:
      "PW Coupon Code 2026: Get Physics Wallah coupon codes upto ₹5000 OFF on JEE, NEET, GATE, UPSC, SSC, Foundation & Skill batches. Verified by Priyanshu – India's #1 PW Campus Ambassador from IIT Patna.",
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
      "Get Physics Wallah coupon codes upto ₹5000 OFF. Verified by Priyanshu – India's #1 PW Campus Ambassador from IIT Patna. Updated daily!",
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
    canonical: "https://www.coupondaily.in",
    languages: {
      "en-IN": "https://www.coupondaily.in",
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={inter.variable}>
      <head>
        <meta name="google-site-verification" content="hNBkaQckF8aTXyFe45mLUIPi8Kpe4caz3og19JcGLxo" />
        <meta name="theme-color" content="#F8C400" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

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
