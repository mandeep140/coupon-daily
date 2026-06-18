"use client";

import { useState } from "react";
import data from "../../public/data/coupons.json";
import BatchCard from "./BatchCard";

const { batches } = data;

const CATEGORY_TABS = [
  { key: "all", label: "All" },
  { key: "jee", label: "JEE" },
  { key: "neet", label: "NEET" },
  { key: "foundation", label: "Foundation" },
  { key: "skill", label: "Skill" },
];

export default function CoursesContent() {
  const [activeTab, setActiveTab] = useState("all");

  const filtered =
    activeTab === "all" ? batches : batches.filter((b) => b.category === activeTab);

  return (
    <div style={{ paddingBottom: 80 }}>
      <section style={{ padding: "24px 0 16px" }}>
        <div className="container">
          <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 8 }}>Top PW Courses</h1>
          <p style={{ fontSize: 14, color: "var(--text-secondary)", marginBottom: 20 }}>
            Explore the best PW courses with exclusive discounts.
          </p>

          <div className="tabs-container" role="tablist" aria-label="Course categories">
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab.key}
                id={`course-tab-${tab.key}`}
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
          <div className="batch-grid" role="tabpanel">
            {filtered.map((batch) => (
              <BatchCard key={batch.id} batch={batch} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
