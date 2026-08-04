"use client";

import { useState } from "react";

const TIERS = [
  { min: 0, max: 1999, discount: 150 },
  { min: 1999, max: 2999, discount: 200 },
  { min: 2999, max: 4999, discount: 300 },
  { min: 4999, max: Infinity, discount: 500 },
];

function getDiscount(price) {
  const tier = TIERS.findLast((t) => price >= t.min) || TIERS[0];
  return tier.discount;
}

export default function SavingsCalculator({ examName = "" }) {
  const [price, setPrice] = useState("");
  const [hasSale, setHasSale] = useState(false);
  const [salePercent, setSalePercent] = useState(10);

  const numPrice = parseFloat(price) || 0;
  const codeDiscount = numPrice > 0 ? getDiscount(numPrice) : 0;
  const saleDiscount = hasSale ? Math.round(numPrice * (salePercent / 100)) : 0;
  const totalSavings = codeDiscount + saleDiscount;
  const finalPrice = Math.max(0, numPrice - totalSavings);

  const tier = TIERS.findLast((t) => numPrice >= t.min);

  return (
    <div className="savings-calc">
      <div className="savings-calc-header">
        <div>
          <div className="savings-calc-title">
            {examName ? `PW ${examName} ` : "PW "}Savings Calculator
          </div>
          <div className="savings-calc-subtitle">
            Enter the course price to see your exact discount with either verified code
          </div>
        </div>
      </div>

      <div className="savings-calc-body">
        <div className="savings-calc-field">
          <label className="savings-calc-label" htmlFor="course-price-input">
            Course Price (Rs.)
          </label>
          <div className="savings-calc-input-wrap">
            <span className="savings-calc-prefix">Rs.</span>
            <input
              id="course-price-input"
              type="number"
              min="0"
              placeholder="e.g. 5999"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="savings-calc-input"
              aria-label="Enter course price in rupees"
            />
          </div>
        </div>

        <div className="savings-calc-field" style={{ marginTop: 14 }}>
          <label className="savings-calc-toggle-label">
            <input
              type="checkbox"
              checked={hasSale}
              onChange={(e) => setHasSale(e.target.checked)}
              className="savings-calc-checkbox"
              aria-label="Include sale discount"
            />
            <span>Include active sale discount (e.g. Independence Day Sale)</span>
          </label>
          {hasSale && (
            <div className="savings-calc-sale-wrap">
              <label className="savings-calc-label" style={{ marginTop: 10 }}>
                Sale discount %: <strong>{salePercent}%</strong>
              </label>
              <input
                type="range"
                min="5"
                max="50"
                step="5"
                value={salePercent}
                onChange={(e) => setSalePercent(Number(e.target.value))}
                className="savings-calc-range"
                aria-label="Sale discount percentage"
              />
              <div className="savings-calc-range-labels">
                <span>5%</span><span>25%</span><span>50%</span>
              </div>
            </div>
          )}
        </div>

        {numPrice > 0 && (
          <div className="savings-calc-result">
            <div className="savings-calc-result-grid">
              <div className="savings-calc-result-row">
                <span>Original Price</span>
                <span className="savings-calc-original">Rs. {numPrice.toLocaleString("en-IN")}</span>
              </div>
              <div className="savings-calc-result-row">
                <span>
                  Ambassador Code Discount
                  <span className="savings-calc-tier-badge">
                    {tier && tier.discount >= 500 ? "Max Discount" :
                      tier ? `Rs. ${tier.min.toLocaleString("en-IN")}+ tier` : ""}
                  </span>
                </span>
                <span className="savings-calc-saving">−Rs. {codeDiscount}</span>
              </div>
              {hasSale && (
                <div className="savings-calc-result-row">
                  <span>Sale Discount ({salePercent}%)</span>
                  <span className="savings-calc-saving">−Rs. {saleDiscount.toLocaleString("en-IN")}</span>
                </div>
              )}
              <div className="savings-calc-result-row savings-calc-result-final">
                <span><strong>You Pay</strong></span>
                <span className="savings-calc-final-price">Rs. {finalPrice.toLocaleString("en-IN")}</span>
              </div>
              <div className="savings-calc-result-row savings-calc-result-total">
                <span>Total Savings</span>
                <span className="savings-calc-total-saving">Rs. {totalSavings.toLocaleString("en-IN")} OFF</span>
              </div>
            </div>
            <div className="savings-calc-codes-note">
              These verified ambassador codes (0031DIDI and 2402GZHZ) give the same discount — apply either one at checkout on pw.live or the PW app
              {hasSale && " — sale and code discounts stack for maximum savings"}.
            </div>
          </div>
        )}

        {numPrice === 0 && (
          <div className="savings-calc-placeholder">
            Enter the price of the batch you want to join to see your exact savings
          </div>
        )}
      </div>

      <div className="savings-calc-footer">
        <span>
          Discount tiers: Rs. 150 off (under Rs. 1,999) · Rs. 200 off (Rs. 1,999–Rs. 2,999) ·
          Rs. 300 off (Rs. 2,999–Rs. 4,999) · Rs. 500 off (Rs. 4,999+)
        </span>
      </div>
    </div>
  );
}
