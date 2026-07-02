"use client";

import { useState } from "react";
import BatchCard from "./BatchCard";

const CATEGORY_TABS = [
  { key: "all", label: "All" },
  { key: "jee", label: "JEE" },
  { key: "neet", label: "NEET" },
  { key: "foundation", label: "Foundation" },
  { key: "skill", label: "Skill" },
];

export default function CourseTabsGrid({ batches }) {
  const [activeTab, setActiveTab] = useState("all");

  const filtered =
    activeTab === "all" ? batches : batches.filter((b) => b.category === activeTab);

  return (
    <>
      <div className="container">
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
      <section style={{ padding: "8px 0 40px" }}>
        <div className="container">
          <div className="batch-grid" role="tabpanel">
            {filtered.map((batch) => (
              <BatchCard key={batch.id} batch={batch} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
