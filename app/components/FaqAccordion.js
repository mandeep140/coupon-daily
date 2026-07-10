"use client";

import { useState } from "react";

export default function FaqAccordion({ question, answer }) {
  const [open, setOpen] = useState(false);
  const id = question.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 60);

  return (
    <div className="faq-item" itemScope itemType="https://schema.org/Question">
      <button
        className="faq-question"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls={`faq-answer-${id}`}
        id={`faq-btn-${id}`}
      >
        <span itemProp="name">{question}</span>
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
