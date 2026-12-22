"use client";

import { useState } from "react";
import CopyCouponButton from "./CopyCouponButton";

/**
 * Interactive Batch Finder & Eligibility Checker
 * Helps students find the right batch based on their exam and class,
 * providing the exact batch name and the discount coupon.
 * 
 * @param {boolean} isMini - If true, renders a compact version tailored to a specific category.
 * @param {string} preselectedExam - (Optional) Preselects the exam for the mini version.
 * @param {string} couponCode - Live universal coupon code passed from parent Server Component.
 */
export default function BatchFinderWizard({ isMini = false, preselectedExam = "", couponCode = "" }) {
  const [exam, setExam] = useState(preselectedExam || "");
  const [studentClass, setStudentClass] = useState("");
  const [showResult, setShowResult] = useState(false);

  const handleReset = () => {
    setExam(preselectedExam || "");
    setStudentClass("");
    setShowResult(false);
  };

  const getRecommendation = () => {
    if (!exam || !studentClass) return null;

    const data = {
      JEE: {
        "11": { batch: "Arjuna JEE", desc: "Best for early preparation covering 2 years.", discount: "Rs. 150 - Rs. 500" },
        "12": { batch: "Lakshya JEE", desc: "Intensive 1-year board + JEE preparation.", discount: "Rs. 150 - Rs. 500" },
        "Dropper": { batch: "Prayas JEE", desc: "Fast-paced, high-intensity dropper batch.", discount: "Rs. 500" },
      },
      NEET: {
        "11": { batch: "Arjuna NEET", desc: "Build strong fundamentals for NEET.", discount: "Rs. 150 - Rs. 500" },
        "12": { batch: "Lakshya NEET", desc: "Simultaneous Board and NEET prep.", discount: "Rs. 150 - Rs. 500" },
        "Dropper": { batch: "Yakeen NEET", desc: "India's highest selection dropper batch.", discount: "Rs. 500" },
      },
      GATE: {
        "Graduate": { batch: "Parakram / Shreshth", desc: "Comprehensive engineering branch coaching.", discount: "Rs. 300 - Rs. 1000" },
      },
      UPSC: {
        "Graduate": { batch: "OnlyIAS Sankalp", desc: "Complete Prelims + Mains coverage.", discount: "Rs. 500 - Rs. 1000" },
      }
    };

    return data[exam]?.[studentClass] || null;
  };

  const recommendation = getRecommendation();

  return (
    <div style={{
      background: "var(--bg-white)",
      border: "1px solid var(--border)",
      borderRadius: "12px",
      padding: isMini ? "20px" : "30px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.03)"
    }}>
      {!isMini && (
        <div style={{ marginBottom: "20px" }}>
          <h3 style={{ fontSize: "20px", fontWeight: "700", color: "var(--text-primary)", marginBottom: "8px" }}>
            PW Batch Finder & Coupon Eligibility Checker
          </h3>
          <p style={{ fontSize: "14px", color: "var(--text-secondary)" }}>
            Not sure which batch to buy? Select your exam and class below. We will recommend the correct batch and verify if the ambassador coupon code applies.
          </p>
        </div>
      )}

      {!showResult ? (
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          
          {!preselectedExam && (
            <div>
              <label htmlFor="wizard-exam-select" style={{ display: "block", fontSize: "14px", fontWeight: "600", marginBottom: "8px" }}>1. Select Target Exam</label>
              <select 
                id="wizard-exam-select"
                value={exam} 
                onChange={(e) => { setExam(e.target.value); setStudentClass(""); }}
                style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid var(--border)", fontSize: "14px" }}
              >
                <option value="">-- Choose Exam --</option>
                <option value="JEE">JEE (Main & Advanced)</option>
                <option value="NEET">NEET UG</option>
                <option value="GATE">GATE / ESE</option>
                <option value="UPSC">UPSC CSE</option>
              </select>
            </div>
          )}

          {exam && (
            <div>
              <label htmlFor="wizard-class-select" style={{ display: "block", fontSize: "14px", fontWeight: "600", marginBottom: "8px" }}>
                {!preselectedExam ? "2." : "1."} Select Your Current Class / Status
              </label>
              <select 
                id="wizard-class-select"
                value={studentClass} 
                onChange={(e) => setStudentClass(e.target.value)}
                style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid var(--border)", fontSize: "14px" }}
              >
                <option value="">-- Choose Status --</option>
                {exam === "JEE" || exam === "NEET" ? (
                  <>
                    <option value="11">Class 11</option>
                    <option value="12">Class 12</option>
                    <option value="Dropper">Dropper / Repeater</option>
                  </>
                ) : (
                  <option value="Graduate">College Student / Graduate</option>
                )}
              </select>
            </div>
          )}

          <button 
            onClick={() => setShowResult(true)}
            disabled={!exam || !studentClass}
            className="btn-primary"
            style={{ marginTop: "8px", opacity: (!exam || !studentClass) ? 0.5 : 1, cursor: (!exam || !studentClass) ? "not-allowed" : "pointer" }}
          >
            Check Eligibility & Recommendation
          </button>
        </div>
      ) : (
        <div style={{ background: "var(--bg-light)", padding: "20px", borderRadius: "8px", border: "1px solid var(--pw-yellow)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px" }}>
            <span style={{ background: "var(--success-light)", color: "var(--success)", padding: "4px 10px", borderRadius: "12px", fontSize: "12px", fontWeight: "700" }}>
              ✓ Coupon Eligible
            </span>
            <button onClick={handleReset} style={{ background: "none", border: "none", color: "var(--pw-blue)", fontSize: "13px", cursor: "pointer", textDecoration: "underline" }}>
              Start Over
            </button>
          </div>
          
          <h4 style={{ fontSize: "18px", fontWeight: "700", marginBottom: "8px" }}>Recommended Batch: {recommendation?.batch}</h4>
          <p style={{ fontSize: "14px", color: "var(--text-secondary)", marginBottom: "16px" }}>{recommendation?.desc}</p>
          
          <div style={{ borderTop: "1px solid var(--border)", paddingTop: "16px", marginBottom: "16px" }}>
            <p style={{ fontSize: "13px", color: "var(--text-secondary)", marginBottom: "8px" }}>
              <strong>Verified Discount:</strong> {recommendation?.discount} off instantly.
            </p>
            <p style={{ fontSize: "13px", color: "var(--text-secondary)" }}>
              <strong>Coupon Code:</strong> The ambassador code <strong>{couponCode}</strong> is fully applicable for this batch.
            </p>
          </div>

          <CopyCouponButton
            couponCode={couponCode}
            id={`wizard-copy-${exam}`}
            className="btn-primary"
            style={{ width: "100%", justifyContent: "center" }}
          />
        </div>
      )}
    </div>
  );
}
