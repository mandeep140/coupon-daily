"use client";

import { useState } from "react";

export default function CopyCouponButton({
  couponCode,
  code,
  id,
  section,
  style,
  className = "btn-primary",
  label = "Copy Code",
  successLabel = "✓ Copied!",
}) {
  const [copied, setCopied] = useState(false);
  const actualCode = couponCode || code || "";

  const handleCopy = () => {
    if (!actualCode) return;

    const performCopy = () => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);

      // Send background tracking beacon
      try {
        const payload = JSON.stringify({
          code: actualCode,
          page: typeof window !== "undefined" ? window.location.pathname : "/",
          section: section || id || "coupon-button",
        });

        if (typeof navigator !== "undefined" && navigator.sendBeacon) {
          navigator.sendBeacon("/api/track/copy", new Blob([payload], { type: "application/json" }));
        } else {
          fetch("/api/track/copy", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: payload,
            keepalive: true,
          }).catch(() => {});
        }
      } catch {
        // Silently swallow analytics errors so UX is never impacted
      }
    };

    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(actualCode).then(performCopy).catch(() => {
        // Fallback for older browsers
        try {
          const textArea = document.createElement("textarea");
          textArea.value = actualCode;
          document.body.appendChild(textArea);
          textArea.select();
          document.execCommand("copy");
          document.body.removeChild(textArea);
          performCopy();
        } catch {}
      });
    } else {
      performCopy();
    }
  };

  return (
    <button
      id={id}
      onClick={handleCopy}
      className={`${className} ${copied ? "copy-success" : ""}`}
      style={style}
      aria-label={`Copy coupon code ${actualCode}`}
    >
      {copied ? successLabel : label}
    </button>
  );
}
