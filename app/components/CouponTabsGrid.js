"use client";

import { useState } from "react";
import CouponCard from "./CouponCard";

const CATEGORY_TABS = [
  { key: "all", label: "All" },
  { key: "test-series", label: "Test Series" },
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

export default function CouponTabsGrid({ coupons }) {
  const [activeTab, setActiveTab] = useState("all");

  const filtered =
    activeTab === "all"
      ? coupons
      : coupons.filter(
          (c) =>
            c.category === "all" ||
            c.category === activeTab ||
            (Array.isArray(c.categories) && c.categories.includes(activeTab))
        );

  return (
    <>
      <div className="container">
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
      <section style={{ padding: "8px 0 40px" }}>
        <div className="container">
          <div className="coupon-grid" role="tabpanel">
            {filtered.map((coupon) => (
              <CouponCard key={coupon.id} coupon={coupon} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
