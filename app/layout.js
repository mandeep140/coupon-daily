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
  metadataBase: new URL("https://www.coupondaily.in/"),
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
    "pw ca coupon code",
    "pw onlyias coupon code",
    "pw jee batch coupon code",
    "pw uday batch coupon code",
    "pw iit jam coupon code",
    "pw csir net coupon code",
    "pw bpsc coupon code",
    "pw ugc net coupon code",
    "ssc wallah coupon code",
    "mba wallah coupon code",
    "pw mba coupon code",
    "pw coupon code neet",
    "pw gate batch coupon code",
    "coupon for physics wallah",
    "banking wallah coupon code",
    "physics wallah batch coupon code",
    "physics wallah promo code",
    "pw wallah coupon code",
    "discount code for pw",
    "pw ssc coupon code",
    "pw coupon code 300 off",
    "latest pw coupon code",
    "pw coupon code jee",
    "pw banking coupon code",
    "pw clat coupon code",
    "pw power batch coupon code",
    "pw coupon code for jee",
    "pw coupon code gate",
    "pw gate course coupon code",
    "pw ca wallah coupon code",
    "pw coupon code upsc",
    "pw gate wallah coupon code",
    "pw coupon code 1500 off",
    "pw mba wallah coupon code",
    "pw coupon code for upsc",
    "pw coupon code new",
    "pw coupon code ssc",
    "pw railway coupon code",
    "pw iit jee coupon code",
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
    url: "https://www.coupondaily.in/",
    siteName: "Priyanshu PW – PW Coupon Codes 2026",
    title: "PW Coupon Code 2026 – Physics Wallah Coupon | Priyanshu PW",
    description:
      "PW Coupon Code 2026: Get Physics Wallah coupon codes upto ₹5000 OFF on JEE, NEET, GATE, UPSC, SSC, Foundation & Skill batches. Verified by Priyanshu – India's #1 PW Campus Ambassador from IIT Patna.",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "PW Coupon Code 2026 – Priyanshu PW Campus Ambassador IIT Patna",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PW Coupon Code 2026 – Physics Wallah Coupon",
    description:
      "Get Physics Wallah coupon codes upto ₹5000 OFF. Verified by Priyanshu – India's #1 PW Campus Ambassador from IIT Patna. Updated daily!",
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
    canonical: "https://www.coupondaily.in/",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <meta name="google-site-verification" content="hNBkaQckF8aTXyFe45mLUIPi8Kpe4caz3og19JcGLxo" />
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
