"use client";

import { useState } from "react";
import Link from "next/link";
import data from "../../public/data/coupons.json";
import CouponCard from "./CouponCard";

const { coupons, ambassador } = data;

const CATEGORY_TABS = [
  { key: "all", label: "All" },
  { key: "jee", label: "JEE" },
  { key: "neet", label: "NEET" },
  { key: "gate", label: "GATE" },
  { key: "upsc", label: "UPSC" },
  { key: "ssc", label: "SSC" },
  { key: "banking", label: "Banking" },
  { key: "mba", label: "MBA" },
  { key: "ca", label: "CA" },
  { key: "ugcnet", label: "UGC NET" },
  { key: "foundation", label: "Foundation" },
  { key: "skill", label: "Skill" },
  { key: "clat", label: "CLAT" },
  { key: "iitjam", label: "IIT JAM" },
  { key: "railway", label: "Railway" },
];


function Toast({ message, show }) {
  return (
    <div className={`toast ${show ? "show" : ""}`} role="alert" aria-live="polite">
      ✓ {message} copied!
    </div>
  );
}

export default function CouponsContent() {
  const [activeTab, setActiveTab] = useState("all");
  const [toastMsg, setToastMsg] = useState("");
  const [showToast, setShowToast] = useState(false);

  const filtered =
    activeTab === "all" ? coupons : coupons.filter((c) => c.category === activeTab);

  const handleCopy = (code) => {
    setToastMsg(code);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2500);
  };

  return (
    <div style={{ paddingBottom: 80 }}>
      <section style={{ padding: "24px 0 16px" }}>
        <div style={{ padding: "12px 0" }}>
          <div className="container">
            <nav aria-label="Breadcrumb" style={{ fontSize: 13, color: "var(--text-muted)" }}>
              <Link href="/" style={{ color: "var(--text-muted)", textDecoration: "none" }}>Home</Link>
              <span style={{ margin: "0 6px" }}>›</span>
              <span style={{ color: "var(--text-secondary)" }}>Coupon Code</span>
            </nav>
          </div>
        </div>

        <div className="container">
          <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 8 }}>
            Latest Working Coupons
          </h1>
          <p style={{ fontSize: 14, color: "var(--text-secondary)", marginBottom: 20 }}>
            All coupons are verified and updated daily.
          </p>

          <div style={{ padding: "16px 24px", textAlign: "center", gap: 10 }}>
            <p style={{ fontSize: 18, fontWeight: 600, color: "var(--text-primary)" }}>
              If you have any doubt, contact me on whatsapp for assistance
            </p>
            <div style={{ display: "flex", gap: 10, justifyContent: "center", alignItems: "center", margin: "16px 0" }}>
              <a
                href={ambassador.social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                id="hero-whatsapp"
                className="btn-whatsapp"
              >
                WhatsApp
              </a>
              <a
                href={ambassador.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                id="hero-instagram"
                className="btn-instagram"
              >
                Instagram
              </a>
            </div>
          </div>

          <div className="tabs-container" role="tablist" aria-label="Coupon categories">
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab.key}
                id={`tab-${tab.key}`}
                role="tab"
                aria-selected={activeTab === tab.key}
                className={`tab-item ${activeTab === tab.key ? "active" : ""}`}
                onClick={() => setActiveTab(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "8px 0 40px" }}>
        <div className="container">
          <div className="coupon-grid" role="tabpanel">
            {filtered.map((coupon) => (
              <CouponCard key={coupon.id} coupon={coupon} onCopy={handleCopy} />
            ))}
          </div>
        </div>
      </section>

      <Toast message={toastMsg} show={showToast} />
    </div>
  );
}
