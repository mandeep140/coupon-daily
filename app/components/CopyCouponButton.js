"use client";

import { useState } from "react";

export default function CopyCouponButton({ couponCode, id, style, className = "btn-primary", label = "Copy Code", successLabel = "✓ Copied!" }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(couponCode).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <button
      id={id}
      onClick={handleCopy}
      className={`${className} ${copied ? "copy-success" : ""}`}
      style={style}
      aria-label={`Copy coupon code ${couponCode}`}
    >
      {copied ? successLabel : label}
    </button>
  );
}
