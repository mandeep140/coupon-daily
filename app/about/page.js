import Image from "next/image";
import Link from "next/link";
import data from "../../public/data/coupons.json";

const { ambassador } = data;

export const metadata = {
  title: "About Priyanshu Shekhar – an Official PW Campus Ambassador | IIT Patna",
  description:
    "Meet Priyanshu Shekhar, an Official PW Campus Ambassador and proud student of IIT Patna. Helping 50,000+ students save on PW courses with verified coupon codes. Read his story, achievements, and mission.",
  keywords: [
    "Priyanshu Shekhar PW Ambassador",
    "PW campus ambassador IIT Patna",
    "Official PW ambassador",
    "Priyanshu Physics Wallah",
    "Priyanshu IIT Patna",
    "PW campus ambassador story",
    "Priyanshu Shekhar coupon code",
  ],
  authors: [{ name: "Priyanshu Shekhar", url: "https://www.coupondaily.in/about" }],
  alternates: {
    canonical: "https://www.coupondaily.in/about",
  },
  openGraph: {
    type: "profile",
    title: "About Priyanshu Shekhar – an Official PW Campus Ambassador | IIT Patna",
    description:
      "Meet Priyanshu Shekhar, an Official PW Campus Ambassador & IIT Patna student. Helped 50,000+ students save ₹2.5 Cr+ on PW courses. Read his story and mission.",
    url: "https://www.coupondaily.in/about",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Priyanshu Shekhar – an Official PW Campus Ambassador, IIT Patna",
      },
    ],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": "https://www.coupondaily.in/about#profilepage",
      url: "https://www.coupondaily.in/about",
      name: "About Priyanshu Shekhar – an Official PW Campus Ambassador, IIT Patna",
      description: "Official profile of Priyanshu Shekhar, an Official PW Campus Ambassador from IIT Patna. Helping 50,000+ students save on Physics Wallah courses.",
      mainEntity: { "@id": "https://www.coupondaily.in/#person" },
      inLanguage: "en-IN",
      isPartOf: { "@id": "https://www.coupondaily.in/#website" },
      datePublished: "2024-01-01",
      dateModified: "2026-07-10T00:00:00.000Z",
    },
    {
      "@type": "Person",
      "@id": "https://www.coupondaily.in/#person",
      name: "Priyanshu Shekhar",
      givenName: "Priyanshu",
      familyName: "Shekhar",
      jobTitle: "PW Campus Ambassador – an Official Ranked",
      description: ambassador.bio,
      url: "https://www.coupondaily.in/about",
      image: {
        "@type": "ImageObject",
        url: "https://www.coupondaily.in/priyanshu.jpg",
        width: 400,
        height: 400,
      },
      sameAs: [
        ambassador.social.youtube,
        ambassador.social.instagram,
        "https://www.coupondaily.in/about",
      ],
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "IIT Patna",
        url: "https://www.iitp.ac.in",
        sameAs: "https://en.wikipedia.org/wiki/IIT_Patna",
      },
      affiliation: {
        "@type": "Organization",
        name: "Physics Wallah",
        url: "https://pw.live",
        sameAs: "https://en.wikipedia.org/wiki/Physics_Wallah",
      },
      worksFor: {
        "@type": "Organization",
        name: "Physics Wallah Campus Ambassador Program",
        url: "https://pw.live",
      },
      knowsAbout: [
        "PW Coupon Code",
        "JEE Preparation",
        "NEET Preparation",
        "GATE Preparation",
        "PW Courses",
        "Education Discounts India",
        "IIT Patna",
        "Physics Wallah Batches",
      ],
      award: "Official PW Campus Ambassador in India – officially ranked by Physics Wallah",
      nationality: "Indian",
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.coupondaily.in/about#breadcrumb",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.coupondaily.in",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "About Priyanshu Shekhar",
          item: "https://www.coupondaily.in/about",
        },
      ],
    },
  ],
};

const galleryPhotos = [
  { src: "/photos/1.png", alt: "Priyanshu Shekhar at PW Campus Ambassador Event" },
  { src: "/photos/2.png", alt: "Priyanshu with PW students at IIT Patna" },
  { src: "/photos/3.png", alt: "Priyanshu Shekhar – Official PW Campus Ambassador India" },
  { src: "/photos/4.png", alt: "Priyanshu at Physics Wallah student interaction" },
  { src: "/photos/5.png", alt: "Priyanshu Shekhar guiding students on PW courses" },
  { src: "/photos/6.png", alt: "Priyanshu at PW Ambassador recognition ceremony" },
];

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div style={{ paddingBottom: 80 }}>
        <div style={{ padding: "10px 0", borderBottom: "1px solid var(--border)" }}>
          <div className="container">
            <nav aria-label="Breadcrumb" style={{ fontSize: 13, color: "var(--text-muted)" }}>
              <Link href="/" style={{ color: "var(--text-muted)", textDecoration: "none" }}>Home</Link>
              <span style={{ margin: "0 6px" }}>›</span>
              <span style={{ color: "var(--text-secondary)" }}>About Priyanshu</span>
            </nav>
          </div>
        </div>

        <section style={{ padding: "32px 0 0" }}>
          <div className="container">
            <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 24 }}>About Priyanshu Shekhar – India&apos;s Official PW Campus Ambassador</h1>

            <div className="about-profile-card">
              <div className="about-avatar-wrap">
                <Image
                  src="/priyanshu.jpg"
                  alt="Priyanshu Shekhar – PW Campus Ambassador, IIT Patna"
                  width={300}
                  height={400}
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
              </div>
              <div className="about-profile-body">
                <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", marginBottom: 6 }}>
                  <h2 style={{ fontSize: 22, fontWeight: 700 }}>{ambassador.name}</h2>
                  <span className="verified-badge">✓ Official PW Verified</span>
                </div>
                <p style={{ fontSize: 15, color: "var(--text-secondary)", marginBottom: 4 }}>
                  {ambassador.title}
                </p>
                <p style={{ fontSize: 14, color: "var(--success)", fontWeight: 600, marginBottom: 16 }}>
                  🎓 Student of IIT Patna
                </p>
                <p style={{ fontSize: 15, color: "var(--text-secondary)", lineHeight: 1.7, marginBottom: 16 }}>
                  {ambassador.bio}
                </p>
                <p style={{ fontSize: 15, color: "var(--text-secondary)", lineHeight: 1.7, marginBottom: 24 }}>
                  As a student at IIT Patna, I understand the importance of quality education. I&apos;ve made it my mission to ensure every student across India can access Physics Wallah&apos;s world-class courses at the best possible price using my exclusive PW coupon codes.
                </p>

                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  <a
                    href={ambassador.social.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    id="about-whatsapp"
                    className="btn-whatsapp"
                    style={{ fontSize: 14 }}
                  >
                    WhatsApp
                  </a>
                  <a
                    href={ambassador.social.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    id="about-youtube"
                    className="btn-youtube"
                    style={{ fontSize: 14 }}
                  >
                    ▶ YouTube
                  </a>
                  <a
                    href={ambassador.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    id="about-instagram"
                    className="btn-instagram"
                    style={{ fontSize: 14 }}
                  >
                    Instagram
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section section-border">
          <div className="container">
            <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 16 }}>Achievements &amp; Recognition</h2>
            <div style={{ display: "flex", flexDirection: "column", marginBottom: 0 }}>
              {[
                "Official Rank in PW Campus Ambassador Program",
                "Student of IIT Patna",
                "Helped 50,000+ students across India",
                "₹2.5 Cr+ total savings for students",
                "100% verified PW coupon codes",
                "Covering JEE, NEET, GATE, UPSC, SSC & more batches",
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
          </div>
        </section>

        <section className="section section-border" id="gallery" aria-labelledby="gallery-heading">
          <div className="container">
            <h2 id="gallery-heading" style={{ fontSize: 20, fontWeight: 700, marginBottom: 4 }}>
              PW Journey – Events, Students &amp; Milestones
            </h2>
            <p style={{ fontSize: 14, color: "var(--text-secondary)", marginBottom: 20 }}>
              Moments from PW events, campus activities and student interactions
            </p>
            <div className="gallery-grid">
              {galleryPhotos.map((photo, i) => (
                <div key={i} className="gallery-item">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={400}
                    height={300}
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                  <div className="gallery-overlay">
                    <span className="gallery-caption">{photo.alt}</span>
                  </div>
                </div>
              ))}
            </div>
            <p style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 16 }}>
              More photos coming soon. Follow on{" "}
              <a
                href={ambassador.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "var(--text-secondary)", fontWeight: 600 }}
              >
                Instagram
              </a>{" "}
              for live updates.
            </p>
          </div>
        </section>

        <section className="section section-border">
          <div className="container">
            <div className="card" style={{ padding: 24, textAlign: "center" }}>
              <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 4 }}>Need Help?</h2>
              <p style={{ fontSize: 14, color: "var(--text-secondary)", marginBottom: 20 }}>
                Reach out anytime for course guidance, PW coupon codes, or study queries.
              </p>
              <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
                <a
                  href={ambassador.social.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="contact-whatsapp"
                  className="btn-whatsapp"
                  style={{ flex: "0 1 160px", fontSize: 14 }}
                >
                  WhatsApp
                </a>
                <a
                  href={ambassador.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="contact-youtube"
                  className="btn-youtube"
                  style={{ flex: "0 1 160px", fontSize: 14 }}
                >
                  ▶ YouTube
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
