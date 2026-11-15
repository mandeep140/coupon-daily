"use client";

import { useState } from "react";

function SingleFaqItem({ question = "", answer = "" }) {
  const [open, setOpen] = useState(false);
  const safeQuestion = String(question || "");
  const id = safeQuestion.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 60);

  return (
    <div className="faq-item" itemScope itemType="https://schema.org/Question">
      <button
        className="faq-question"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls={`faq-answer-${id}`}
        id={`faq-btn-${id}`}
      >
        <span itemProp="name">{safeQuestion}</span>
        <span className={`faq-chevron ${open ? "open" : ""}`} aria-hidden="true">▾</span>
      </button>
      <div
        id={`faq-answer-${id}`}
        role="region"
        aria-labelledby={`faq-btn-${id}`}
        className="faq-answer"
        itemScope
        itemType="https://schema.org/Answer"
        style={{
          display: open ? "block" : "none",
        }}
      >
        <span itemProp="text">{answer}</span>
      </div>
    </div>
  );
}

export default function FaqAccordion({ question, answer, items, q, a }) {
  if (items && Array.isArray(items)) {
    return (
      <div className="faq-list">
        {items.map((item, i) => (
          <SingleFaqItem
            key={i}
            question={item.question || item.q || ""}
            answer={item.answer || item.a || ""}
          />
        ))}
      </div>
    );
  }

  return (
    <SingleFaqItem
      question={question || q || ""}
      answer={answer || a || ""}
    />
  );
}
