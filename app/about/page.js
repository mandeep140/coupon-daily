import Image from "next/image";
import data from "../../public/data/coupons.json";

const { ambassador } = data;

export const metadata = {
  title: "About Priyanshu – Bihar's #1 PW Brand Ambassador",
  description:
    "Meet Priyanshu, India's #1 PW (Physics Wallah) Brand Ambassador from Bihar. Helping 50,000+ students save on PW courses. Read his story, achievements, and mission.",
  keywords: [
    "Priyanshu PW Ambassador",
    "PW brand ambassador Bihar",
    "India number 1 PW ambassador",
    "Priyanshu Physics Wallah",
    "PW ambassador story",
    "Priyanshu Bihar",
  ],
  alternates: {
    canonical: "https://priyanshu-pw.vercel.app/about",
  },
  openGraph: {
    title: "About Priyanshu – Bihar's #1 PW Brand Ambassador",
    description:
      "Meet Priyanshu, India's #1 PW Ambassador. Helped 50,000+ students save ₹2.5 Cr+ on PW courses. Read his story and mission.",
    url: "https://priyanshu-pw.vercel.app/about",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Priyanshu – India's #1 PW Brand Ambassador",
      },
    ],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Priyanshu",
  jobTitle: "PW Brand Ambassador",
  description: ambassador.bio,
  url: "https://priyanshu-pw.vercel.app/about",
  image: "https://priyanshu-pw.vercel.app/priyanshu.png",
  sameAs: [
    ambassador.social.telegram,
    ambassador.social.instagram,
  ],
  knowsAbout: ["JEE Preparation", "NEET Preparation", "PW Courses", "Education Discounts"],
  award: "#1 PW Brand Ambassador in India",
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div style={{ paddingBottom: 80 }}>
        <section style={{ padding: "24px 0 40px" }}>
          <div className="container">
            <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 24 }}>About Me</h1>


            <div style={{ marginBottom: 24 }}>
              <div
                style={{
                  width: "100%",
                  maxWidth: 300,
                  aspectRatio: "3 / 4",
                  borderRadius: 16,
                  overflow: "hidden",
                }}
              >
                <Image
                  src="/priyanshu.png"
                  alt="Priyanshu – PW Brand Ambassador Bihar"
                  width={300}
                  height={400}
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
              </div>
            </div>


            <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 4 }}>{ambassador.name}</h2>
            <p style={{ fontSize: 15, color: "var(--text-secondary)", marginBottom: 8 }}>
              {ambassador.title}
            </p>
            <span
              className="verified-badge"
              style={{ marginBottom: 20, display: "inline-flex" }}
            >
              ✓ Official PW Verified
            </span>


            <p style={{ fontSize: 15, color: "var(--text-secondary)", lineHeight: 1.7, marginBottom: 16, marginTop: 20 }}>
              {ambassador.bio}
            </p>

            <p style={{ fontSize: 15, color: "var(--text-secondary)", lineHeight: 1.7, marginBottom: 32 }}>
              I started my journey with PW as a student and today, I&apos;m proud to be recognized
              as the No.1 PW Ambassador in India. My goal is simple — to make quality education
              affordable for every student.
            </p>


            <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 16 }}>Achievements</h3>
            <div style={{ display: "flex", flexDirection: "column", marginBottom: 32 }}>
              {[
                "#1 Rank in PW Ambassador Program",
                "Helped 50,000+ students across India",
                "₹2.5 Cr+ total savings for students",
                "100% verified coupon codes",
                "Operating from Bihar, serving India",
              ].map((text, i, arr) => (
                <div
                  key={i}
                  style={{
                    padding: "14px 0",
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    borderBottom: i < arr.length - 1 ? "1px solid var(--border)" : "none",
                    fontSize: 15,
                  }}
                >
                  <span style={{ color: "var(--success)", fontWeight: 700 }}>✓</span>
                  <span>{text}</span>
                </div>
              ))}
            </div>


            <div className="card" style={{ padding: 24, textAlign: "center" }}>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 4 }}>Need Help?</h3>
              <p style={{ fontSize: 14, color: "var(--text-secondary)", marginBottom: 20 }}>
                Reach out anytime for course guidance or coupon queries.
              </p>
              <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
                <a
                  href={ambassador.social.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="about-whatsapp"
                  className="btn-secondary"
                  style={{ flex: "0 1 160px", fontSize: 14 }}
                >
                  WhatsApp
                </a>
                <a
                  href={ambassador.social.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="about-telegram"
                  className="btn-primary"
                  style={{ flex: "0 1 160px", fontSize: 14 }}
                >
                  Telegram
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
