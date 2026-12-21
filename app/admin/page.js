"use client";

import { useEffect, useState, useCallback } from "react";

export const dynamic = "force-dynamic";

export default function AdminPage() {
  const [authChecked, setAuthChecked] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    fetch("/api/admin/coupon")
      .then((res) => {
        setLoggedIn(res.status !== 401);
        setAuthChecked(true);
      })
      .catch(() => setAuthChecked(true));
  }, []);

  if (!authChecked) {
    return <CenteredMessage>Loading…</CenteredMessage>;
  }

  return loggedIn ? (
    <Dashboard onLoggedOut={() => setLoggedIn(false)} />
  ) : (
    <LoginForm onLoggedIn={() => setLoggedIn(true)} />
  );
}

function CenteredMessage({ children }) {
  return (
    <div
      style={{
        minHeight: "60vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 14,
        color: "var(--text-secondary)",
      }}
    >
      {children}
    </div>
  );
}

function LoginForm({ onLoggedIn }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Login failed");
        return;
      }
      onLoggedIn();
    } catch {
      setError("Network error — please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      style={{
        minHeight: "60vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 20px",
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          width: "100%",
          maxWidth: 380,
          border: "1px solid var(--border)",
          borderRadius: 12,
          padding: 30,
          background: "var(--bg-white)",
          boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
        }}
      >
        <h1 style={{ fontSize: 22, fontWeight: 700, marginBottom: 4 }}>Admin Login</h1>
        <p style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 20 }}>
          Manage coupon codes and copy analytics for CouponDaily.
        </p>

        <label style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 6 }}>
          Username
        </label>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          autoComplete="username"
          required
          style={inputStyle}
        />

        <label
          style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 6, marginTop: 14 }}
        >
          Password
        </label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
          required
          style={inputStyle}
        />

        {error && (
          <p style={{ color: "var(--danger, #b91c1c)", fontSize: 13, marginTop: 12 }}>{error}</p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="btn-primary"
          style={{ width: "100%", marginTop: 22, justifyContent: "center" }}
        >
          {loading ? "Signing in…" : "Sign In"}
        </button>
      </form>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px 12px",
  borderRadius: 8,
  border: "1px solid var(--border)",
  fontSize: 14,
  outline: "none",
  background: "#fff",
  boxSizing: "border-box",
};

function Dashboard({ onLoggedOut }) {
  const [activeTab, setActiveTab] = useState("analytics"); // "analytics" | "coupons"
  const [settings, setSettings] = useState(null);
  const [history, setHistory] = useState([]);
  const [universalInput, setUniversalInput] = useState("");
  const [storeInput, setStoreInput] = useState("");
  const [jeeInput, setJeeInput] = useState("");
  const [testSeriesInput, setTestSeriesInput] = useState("");
  const [caInput, setCaInput] = useState("");
  const [status, setStatus] = useState({ universal: null, store: null, jee: null, testSeries: null, ca: null });
  const [saving, setSaving] = useState({ universal: false, store: false, jee: false, testSeries: false, ca: false });
  const [loading, setLoading] = useState(true);

  async function loadData() {
    try {
      const res = await fetch("/api/admin/coupon");
      if (res.status === 401) {
        onLoggedOut();
        return;
      }
      const data = await res.json();
      setSettings(data.settings);
      setHistory(data.history || []);
      setUniversalInput(data.settings.universal || "");
      setStoreInput(data.settings.store || "");
      setJeeInput(data.settings.jee || "SAY100");
      setTestSeriesInput(data.settings.testSeries || "SCN2027");
      setCaInput(data.settings.ca || "TOP200");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleUpdate(target, code) {
    setStatus((s) => ({ ...s, [target]: null }));
    setSaving((s) => ({ ...s, [target]: true }));
    try {
      const res = await fetch("/api/admin/coupon", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ target, code }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus((s) => ({ ...s, [target]: { ok: false, message: data.error || "Update failed" } }));
        return;
      }
      setStatus((s) => ({ ...s, [target]: { ok: true, message: "Updated — live on the site now." } }));
      await loadData();
    } catch {
      setStatus((s) => ({ ...s, [target]: { ok: false, message: "Network error — please try again." } }));
    } finally {
      setSaving((s) => ({ ...s, [target]: false }));
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    onLoggedOut();
  }

  if (loading || !settings) {
    return <CenteredMessage>Loading dashboard…</CenteredMessage>;
  }

  return (
    <div style={{ maxWidth: 1040, margin: "0 auto", padding: "30px 20px 60px" }}>
      {/* Top Navbar */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 16,
          marginBottom: 24,
          paddingBottom: 16,
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800, margin: 0 }}>CouponDaily Admin</h1>
          <p style={{ margin: "4px 0 0", fontSize: 13, color: "var(--text-muted)" }}>
            Live code manager & real-time copy event analytics.
          </p>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {/* Tabs switch */}
          <div
            style={{
              display: "flex",
              background: "#f1f5f9",
              padding: 4,
              borderRadius: 10,
              gap: 4,
            }}
          >
            <button
              onClick={() => setActiveTab("analytics")}
              style={{
                padding: "8px 16px",
                borderRadius: 8,
                fontSize: 13,
                fontWeight: 600,
                border: "none",
                cursor: "pointer",
                background: activeTab === "analytics" ? "#fff" : "transparent",
                color: activeTab === "analytics" ? "#0f172a" : "#64748b",
                boxShadow: activeTab === "analytics" ? "0 1px 3px rgba(0,0,0,0.1)" : "none",
                transition: "all 0.15s ease",
              }}
            >
              Copy Analytics
            </button>
            <button
              onClick={() => setActiveTab("coupons")}
              style={{
                padding: "8px 16px",
                borderRadius: 8,
                fontSize: 13,
                fontWeight: 600,
                border: "none",
                cursor: "pointer",
                background: activeTab === "coupons" ? "#fff" : "transparent",
                color: activeTab === "coupons" ? "#0f172a" : "#64748b",
                boxShadow: activeTab === "coupons" ? "0 1px 3px rgba(0,0,0,0.1)" : "none",
                transition: "all 0.15s ease",
              }}
            >
              Coupon Settings
            </button>
          </div>

          <button
            onClick={handleLogout}
            style={{
              fontSize: 13,
              color: "var(--text-secondary)",
              background: "none",
              border: "1px solid var(--border)",
              borderRadius: 8,
              padding: "8px 14px",
              cursor: "pointer",
            }}
          >
            Log Out
          </button>
        </div>
      </div>

      {activeTab === "coupons" ? (
        <CouponsTab
          settings={settings}
          history={history}
          universalInput={universalInput}
          setUniversalInput={setUniversalInput}
          storeInput={storeInput}
          setStoreInput={setStoreInput}
          jeeInput={jeeInput}
          setJeeInput={setJeeInput}
          testSeriesInput={testSeriesInput}
          setTestSeriesInput={setTestSeriesInput}
          caInput={caInput}
          setCaInput={setCaInput}
          saving={saving}
          status={status}
          handleUpdate={handleUpdate}
        />
      ) : (
        <AnalyticsTab onLoggedOut={onLoggedOut} />
      )}
    </div>
  );
}

function CouponsTab({
  settings,
  history,
  universalInput,
  setUniversalInput,
  storeInput,
  setStoreInput,
  jeeInput,
  setJeeInput,
  testSeriesInput,
  setTestSeriesInput,
  caInput,
  setCaInput,
  saving,
  status,
  handleUpdate,
}) {
  return (
    <div style={{ maxWidth: 760, margin: "0 auto" }}>
      <div style={{ marginBottom: 20 }}>
        <h2 style={{ fontSize: 18, fontWeight: 700, margin: "0 0 6px" }}>Manage Active Coupons</h2>
        <p style={{ fontSize: 13, color: "var(--text-muted)", margin: 0 }}>
          Changes update live across the entire website instantly without requiring a redeploy.
        </p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <CodeEditor
          label="Universal PW Ambassador Code"
          description="Used across pw.live for JEE, NEET, GATE, UPSC, SSC and all regular batches."
          badge="Universal"
          value={universalInput}
          onChange={setUniversalInput}
          lastUpdated={settings.universalLastUpdated}
          onSave={() => handleUpdate("universal", universalInput)}
          saving={saving.universal}
          status={status.universal}
        />

        <CodeEditor
          label="JEE / NEET / Foundation Category Code"
          description="Category-specific code displayed on JEE, NEET, and Foundation batch pages."
          badge="JEE / NEET"
          value={jeeInput}
          onChange={setJeeInput}
          lastUpdated={settings.jeeLastUpdated}
          onSave={() => handleUpdate("jee", jeeInput)}
          saving={saving.jee}
          status={status.jee}
        />

        <CodeEditor
          label="Test Series Coupon Code"
          description="Used across all online and offline PW test series (Real Test Series, MIP, GATE, NEET, JEE, UPSC)."
          badge="Test Series"
          value={testSeriesInput}
          onChange={setTestSeriesInput}
          lastUpdated={settings.testSeriesLastUpdated}
          onSave={() => handleUpdate("testSeries", testSeriesInput)}
          saving={saving.testSeries}
          status={status.testSeries}
        />

        <CodeEditor
          label="PW CA Coupon Code"
          description="Dedicated code for CA Wallah Foundation, Intermediate (Udesh / Infinity Pro), and CA Final batches."
          badge="CA Wallah"
          value={caInput}
          onChange={setCaInput}
          lastUpdated={settings.caLastUpdated}
          onSave={() => handleUpdate("ca", caInput)}
          saving={saving.ca}
          status={status.ca}
        />

        <CodeEditor
          label="PW Store Code"
          description="Used at store.pw.live for printed books, DPP modules, and stationery kits."
          badge="Store Books"
          value={storeInput}
          onChange={setStoreInput}
          lastUpdated={settings.storeLastUpdated}
          onSave={() => handleUpdate("store", storeInput)}
          saving={saving.store}
          status={status.store}
        />
      </div>

      <div style={{ marginTop: 36 }}>
        <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12 }}>Recent Code Changes</h2>
        {history.length === 0 ? (
          <p style={{ fontSize: 13, color: "var(--text-muted)" }}>No changes recorded yet.</p>
        ) : (
          <div style={{ border: "1px solid var(--border)", borderRadius: 10, overflow: "hidden", background: "#fff" }}>
            {history.map((entry, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 12,
                  padding: "12px 16px",
                  fontSize: 13,
                  borderTop: i === 0 ? "none" : "1px solid var(--border)",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span
                    style={{
                      fontWeight: 600,
                      padding: "2px 8px",
                      borderRadius: 6,
                      fontSize: 11,
                      background:
                        entry.target === "universal"
                          ? "#eff6ff"
                          : entry.target === "jee"
                            ? "#f0fdf4"
                            : entry.target === "testSeries"
                              ? "#fff7ed"
                              : entry.target === "ca"
                                ? "#faf5ff"
                                : "#fef3c7",
                      color:
                        entry.target === "universal"
                          ? "#1d4ed8"
                          : entry.target === "jee"
                            ? "#15803d"
                            : entry.target === "testSeries"
                              ? "#c2410c"
                              : entry.target === "ca"
                                ? "#7c3aed"
                                : "#b45309",
                    }}
                  >
                    {entry.target === "universal" ? "Universal" : entry.target === "jee" ? "JEE / NEET" : entry.target === "testSeries" ? "Test Series" : entry.target === "ca" ? "CA Wallah" : "Store"}
                  </span>
                  <span style={{ fontFamily: "monospace", fontWeight: 700, fontSize: 14 }}>
                    {entry.code}
                  </span>
                </div>
                <span style={{ color: "var(--text-muted)", fontSize: 12 }}>
                  {new Date(entry.updatedAt).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function CodeEditor({ label, description, badge, value, onChange, lastUpdated, onSave, saving, status }) {
  return (
    <div
      style={{
        border: "1px solid var(--border)",
        borderRadius: 12,
        padding: 22,
        background: "#fff",
        boxShadow: "0 1px 3px rgba(0,0,0,0.03)",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
        <div style={{ fontWeight: 700, fontSize: 16 }}>{label}</div>
        {badge && (
          <span
            style={{
              fontSize: 11,
              fontWeight: 600,
              padding: "2px 8px",
              borderRadius: 6,
              background: "#f1f5f9",
              color: "#475569",
            }}
          >
            {badge}
          </span>
        )}
      </div>
      <div style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 8 }}>{description}</div>
      <div style={{ fontSize: 12, color: "var(--text-secondary)", marginBottom: 14 }}>
        Last updated: {lastUpdated ? new Date(lastUpdated).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }) : "—"}
      </div>
      <div style={{ display: "flex", gap: 10 }}>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value.toUpperCase())}
          style={{ ...inputStyle, fontFamily: "monospace", fontWeight: 700, fontSize: 15, flexGrow: 1 }}
          maxLength={20}
        />
        <button
          onClick={onSave}
          disabled={saving || !value.trim()}
          className="btn-primary"
          style={{ whiteSpace: "nowrap", padding: "10px 18px", fontWeight: 600 }}
        >
          {saving ? "Saving…" : "Save & Publish"}
        </button>
      </div>
      {status && (
        <p
          style={{
            fontSize: 13,
            marginTop: 10,
            marginBottom: 0,
            color: status.ok ? "#16a34a" : "var(--danger, #b91c1c)",
            fontWeight: 500,
          }}
        >
          {status.ok ? "✓ " : "✕ "}
          {status.message}
        </p>
      )}
    </div>
  );
}

function AnalyticsTab({ onLoggedOut }) {
  const [preset, setPreset] = useState("today"); // "all" | "today" | "yesterday" | "this_month" | "last_month" | "7d" | "30d" | "custom"
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [couponFilter, setCouponFilter] = useState("all");
  const [pageFilter, setPageFilter] = useState("all");

  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);
  const [exportStatusText, setExportStatusText] = useState("");
  const [summary, setSummary] = useState(null);
  const [events, setEvents] = useState({ items: [], total: 0, limit: 50, skip: 0 });
  const [currentPage, setCurrentPage] = useState(1);

  // Deletion modal state
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteAllOption, setDeleteAllOption] = useState(false);
  const [deleteConfirmationText, setDeleteConfirmationText] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [deleteSuccessMsg, setDeleteSuccessMsg] = useState("");

  const pageSize = 50;

  const fetchAnalytics = useCallback(
    async (pageToLoad = 1) => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (startDate) params.set("startDate", startDate);
        if (endDate) params.set("endDate", endDate);
        if (couponFilter && couponFilter !== "all") params.set("couponCode", couponFilter);
        if (pageFilter && pageFilter !== "all") params.set("page", pageFilter);
        params.set("limit", String(pageSize));
        params.set("skip", String((pageToLoad - 1) * pageSize));

        const res = await fetch(`/api/admin/analytics?${params.toString()}`);
        if (res.status === 401) {
          onLoggedOut();
          return;
        }
        const data = await res.json();
        if (data.ok) {
          setSummary(data.summary);
          setEvents(data.events);
          setCurrentPage(pageToLoad);
        }
      } catch (err) {
        console.error("Failed to load analytics:", err);
      } finally {
        setLoading(false);
      }
    },
    [startDate, endDate, couponFilter, pageFilter, onLoggedOut]
  );

  useEffect(() => {
    fetchAnalytics(1);
  }, [fetchAnalytics]);

  // Helper to format Date as YYYY-MM-DD
  function formatYmd(d) {
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  // Handle Preset Clicks
  function applyPreset(type) {
    setPreset(type);
    const now = new Date();
    const todayStr = formatYmd(now);

    let nextStart = "";
    let nextEnd = "";

    if (type === "all") {
      nextStart = "";
      nextEnd = "";
    } else if (type === "today") {
      nextStart = todayStr;
      nextEnd = todayStr;
    } else if (type === "yesterday") {
      const yesterday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
      const yestStr = formatYmd(yesterday);
      nextStart = yestStr;
      nextEnd = yestStr;
    } else if (type === "this_month") {
      const firstDay = new Date(now.getFullYear(), now.getMonth(), 1);
      nextStart = formatYmd(firstDay);
      nextEnd = todayStr;
    } else if (type === "last_month") {
      const firstDay = new Date(now.getFullYear(), now.getMonth() - 1, 1);
      const lastDay = new Date(now.getFullYear(), now.getMonth(), 0);
      nextStart = formatYmd(firstDay);
      nextEnd = formatYmd(lastDay);
    } else if (type === "7d") {
      const past = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 7);
      nextStart = formatYmd(past);
      nextEnd = todayStr;
    } else if (type === "30d") {
      const past = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 30);
      nextStart = formatYmd(past);
      nextEnd = todayStr;
    }

    if (startDate === nextStart && endDate === nextEnd) {
      fetchAnalytics(1);
    } else {
      setStartDate(nextStart);
      setEndDate(nextEnd);
    }
  }

  // Handle CSV Export
  async function handleExportCsv() {
    setExporting(true);
    setExportStatusText("Connecting to server and querying full dataset…");

    const handleBeforeUnload = (e) => {
      e.preventDefault();
      e.returnValue = "Exporting data in progress. Please do not close or refresh this tab.";
      return e.returnValue;
    };
    window.addEventListener("beforeunload", handleBeforeUnload);

    try {
      const params = new URLSearchParams();
      if (startDate) params.set("startDate", startDate);
      if (endDate) params.set("endDate", endDate);
      if (couponFilter && couponFilter !== "all") params.set("couponCode", couponFilter);
      if (pageFilter && pageFilter !== "all") params.set("page", pageFilter);
      params.set("export", "true");

      setExportStatusText("Fetching all matching analytics records from database…");
      const res = await fetch(`/api/admin/analytics?${params.toString()}`);
      if (!res.ok) {
        throw new Error(`Server returned HTTP ${res.status}`);
      }

      const data = await res.json();
      if (!data.ok || !Array.isArray(data.items)) {
        alert("Failed to export analytics records.");
        return;
      }

      const totalItems = data.items.length;
      if (totalItems === 0) {
        alert("No records found matching the current filter.");
        return;
      }

      setExportStatusText(`Processing and preparing CSV file for ${totalItems.toLocaleString("en-IN")} records…`);
      await new Promise((r) => setTimeout(r, 60));

      const rows = data.items.map((item) => {
        const dateObj = item.createdAt ? new Date(item.createdAt) : null;
        const dateStr = dateObj ? dateObj.toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata" }) : "";
        const timeStr = dateObj ? dateObj.toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata" }) : "";
        return [
          dateStr,
          timeStr,
          `"${(item.couponCode || "").replace(/"/g, '""')}"`,
          `"${(item.page || "").replace(/"/g, '""')}"`,
          `"${(item.section || "").replace(/"/g, '""')}"`,
          `"${(item.userAgent || "").replace(/"/g, '""')}"`,
        ].join(",");
      });

      const csvContent =
        "Date,Time (IST),Coupon Code,Page,Section,User Agent\n" + rows.join("\n");

      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.setAttribute("href", url);

      let filenameTag = "all-time";
      if (preset && preset !== "all" && preset !== "custom") {
        filenameTag = preset.replace(/_/g, "-");
      } else if (startDate && endDate) {
        filenameTag = `${startDate}-to-${endDate}`;
      } else if (startDate) {
        filenameTag = `from-${startDate}`;
      }

      link.setAttribute(
        "download",
        `coupon-analytics-${filenameTag}-${new Date().toISOString().slice(0, 10)}.csv`
      );
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      setExportStatusText(`Export complete! Downloaded ${totalItems.toLocaleString("en-IN")} records.`);
      await new Promise((r) => setTimeout(r, 600));
    } catch (err) {
      console.error("Export error:", err);
      alert("Error generating CSV export: " + (err.message || "Network issue"));
    } finally {
      window.removeEventListener("beforeunload", handleBeforeUnload);
      setExporting(false);
      setExportStatusText("");
    }
  }

  // Handle Delete execution
  async function executeDelete() {
    if (deleteConfirmationText.trim().toUpperCase() !== "DELETE") {
      alert("Please type DELETE to confirm.");
      return;
    }

    setDeleting(true);
    setDeleteSuccessMsg("");
    try {
      const payload = {
        deleteAll: deleteAllOption,
        startDate: deleteAllOption ? undefined : startDate || undefined,
        endDate: deleteAllOption ? undefined : endDate || undefined,
        couponCode: deleteAllOption ? undefined : couponFilter !== "all" ? couponFilter : undefined,
      };

      const res = await fetch("/api/admin/analytics", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        alert(data.error || "Failed to delete records");
        return;
      }

      setDeleteSuccessMsg(`✓ Successfully deleted ${data.deletedCount} log record(s).`);
      setTimeout(() => {
        setShowDeleteModal(false);
        setDeleteConfirmationText("");
        setDeleteSuccessMsg("");
        fetchAnalytics(1);
      }, 1500);
    } catch (err) {
      console.error("Delete error:", err);
      alert("Network error occurred during deletion.");
    } finally {
      setDeleting(false);
    }
  }

  const totalPages = Math.ceil((events.total || 0) / pageSize) || 1;

  return (
    <div>
      {/* Filters & Actions Bar */}
      <div
        style={{
          background: "#fff",
          border: "1px solid var(--border)",
          borderRadius: 14,
          padding: "20px",
          marginBottom: 24,
          boxShadow: "0 1px 3px rgba(0,0,0,0.03)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 12,
            marginBottom: 16,
          }}
        >
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
            {[
              { id: "today", label: "Today" },
              { id: "yesterday", label: "Yesterday" },
              { id: "this_month", label: "This Month" },
              { id: "last_month", label: "Last Month" },
              { id: "7d", label: "Last 7 Days" },
              { id: "30d", label: "Last 30 Days" },
              { id: "all", label: "All Time" },
            ].map((p) => (
              <button
                key={p.id}
                onClick={() => applyPreset(p.id)}
                style={{
                  padding: "6px 12px",
                  borderRadius: 6,
                  fontSize: 12,
                  fontWeight: 600,
                  border: preset === p.id ? "1px solid #2563eb" : "1px solid var(--border)",
                  background: preset === p.id ? "#eff6ff" : "#fff",
                  color: preset === p.id ? "#1d4ed8" : "#475569",
                  cursor: "pointer",
                  transition: "all 0.15s ease",
                }}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <button
              onClick={() => fetchAnalytics(currentPage)}
              disabled={loading}
              title="Refresh Analytics"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                padding: "8px 14px",
                borderRadius: 8,
                fontSize: 12,
                fontWeight: 600,
                background: "#f8fafc",
                border: "1px solid var(--border)",
                color: "#475569",
                cursor: loading ? "not-allowed" : "pointer",
              }}
            >
              {loading ? "Refreshing…" : "Refresh"}
            </button>
            <button
              onClick={handleExportCsv}
              disabled={exporting || events.total === 0}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                padding: "8px 14px",
                borderRadius: 8,
                fontSize: 12,
                fontWeight: 600,
                background: "#f0fdf4",
                border: "1px solid #bbf7d0",
                color: "#15803d",
                cursor: events.total === 0 ? "not-allowed" : "pointer",
              }}
            >
              {exporting ? "Generating CSV…" : "Export CSV"}
            </button>

            <button
              onClick={() => {
                setDeleteAllOption(false);
                setDeleteConfirmationText("");
                setDeleteSuccessMsg("");
                setShowDeleteModal(true);
              }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                padding: "8px 14px",
                borderRadius: 8,
                fontSize: 12,
                fontWeight: 600,
                background: "#fef2f2",
                border: "1px solid #fecaca",
                color: "#b91c1c",
                cursor: "pointer",
              }}
            >
              Clean / Delete Logs
            </button>
          </div>
        </div>

        {/* Detailed inputs: Start Date, End Date, Coupon, Page */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: 12,
            paddingTop: 14,
            borderTop: "1px solid #f1f5f9",
          }}
        >
          <div>
            <label style={{ display: "block", fontSize: 11, fontWeight: 600, color: "#64748b", marginBottom: 4 }}>
              FROM DATE
            </label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => {
                setPreset("custom");
                setStartDate(e.target.value);
              }}
              style={{ ...inputStyle, padding: "8px 10px", fontSize: 13 }}
            />
          </div>

          <div>
            <label style={{ display: "block", fontSize: 11, fontWeight: 600, color: "#64748b", marginBottom: 4 }}>
              TO DATE
            </label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => {
                setPreset("custom");
                setEndDate(e.target.value);
              }}
              style={{ ...inputStyle, padding: "8px 10px", fontSize: 13 }}
            />
          </div>

          <div>
            <label style={{ display: "block", fontSize: 11, fontWeight: 600, color: "#64748b", marginBottom: 4 }}>
              FILTER BY COUPON
            </label>
            <select
              value={couponFilter}
              onChange={(e) => setCouponFilter(e.target.value)}
              style={{ ...inputStyle, padding: "8px 10px", fontSize: 13, height: 38 }}
            >
              <option value="all">All Coupons</option>
              {(summary?.availableCoupons || []).map((code) => (
                <option key={code} value={code}>
                  {code}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label style={{ display: "block", fontSize: 11, fontWeight: 600, color: "#64748b", marginBottom: 4 }}>
              FILTER BY PAGE
            </label>
            <select
              value={pageFilter}
              onChange={(e) => setPageFilter(e.target.value)}
              style={{ ...inputStyle, padding: "8px 10px", fontSize: 13, height: 38 }}
            >
              <option value="all">All Pages</option>
              {(summary?.availablePages || []).map((pg) => (
                <option key={pg} value={pg}>
                  {pg}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 16,
          marginBottom: 24,
        }}
      >
        <StatCard
          label="Total Copies (Filtered)"
          value={loading ? "…" : (summary?.totalCopies ?? 0).toLocaleString("en-IN")}
          subtext="Total times users clicked Copy"
          color="#2563eb"
          bg="#eff6ff"
        />
        <StatCard
          label="Today's Copies"
          value={loading ? "…" : (summary?.todayCount ?? 0).toLocaleString("en-IN")}
          subtext="Clicks recorded since midnight"
          color="#16a34a"
          bg="#f0fdf4"
        />
        <StatCard
          label="Top Performing Coupon"
          value={
            loading
              ? "…"
              : summary?.breakdownByCoupon?.[0]
                ? `${summary.breakdownByCoupon[0].couponCode} (${summary.breakdownByCoupon[0].count})`
                : "None"
          }
          subtext={
            summary?.breakdownByCoupon?.[0]
              ? `${summary.breakdownByCoupon[0].percentage}% of all copies`
              : "No data"
          }
          color="#d97706"
          bg="#fffbeb"
        />
        <StatCard
          label="Top Conversion Section"
          value={
            loading
              ? "…"
              : summary?.breakdownBySection?.[0]
                ? `${summary.breakdownBySection[0].section}`
                : "None"
          }
          subtext={
            summary?.breakdownBySection?.[0]
              ? `${summary.breakdownBySection[0].count} clicks (${summary.breakdownBySection[0].percentage}%)`
              : "No data"
          }
          color="#9333ea"
          bg="#faf5ff"
        />
      </div>

      {/* Breakdown Grids: Coupon-wise, Page-wise, Section-wise */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: 20,
          marginBottom: 24,
        }}
      >
        {/* Coupon Wise */}
        <BreakdownCard
          title="Coupon-wise Copies"
          items={summary?.breakdownByCoupon || []}
          keyLabel="couponCode"
          loading={loading}
          renderLabel={(item) => (
            <span style={{ fontFamily: "monospace", fontWeight: 700, fontSize: 13 }}>
              {item.couponCode}
            </span>
          )}
        />

        {/* Page Wise */}
        <BreakdownCard
          title="Page-wise Copies"
          items={summary?.breakdownByPage || []}
          keyLabel="page"
          loading={loading}
          renderLabel={(item) => (
            <span
              style={{
                fontSize: 12,
                color: "#1e293b",
                maxWidth: 180,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
                display: "inline-block",
              }}
              title={item.page}
            >
              {item.page}
            </span>
          )}
        />

        {/* Section Wise */}
        <BreakdownCard
          title="Section / Element Breakdown"
          items={summary?.breakdownBySection || []}
          keyLabel="section"
          loading={loading}
          renderLabel={(item) => (
            <span
              style={{
                fontSize: 12,
                color: "#0f766e",
                background: "#f0fdfa",
                padding: "2px 6px",
                borderRadius: 4,
                fontFamily: "monospace",
              }}
            >
              {item.section}
            </span>
          )}
        />
      </div>

      {/* Daily Trend Table */}
      {summary?.dailyTrend && summary.dailyTrend.length > 0 && (
        <div
          style={{
            background: "#fff",
            border: "1px solid var(--border)",
            borderRadius: 12,
            padding: 20,
            marginBottom: 24,
          }}
        >
          <h3 style={{ fontSize: 15, fontWeight: 700, margin: "0 0 14px" }}>Daily Copy Trend</h3>
          <div
            style={{
              display: "flex",
              gap: 8,
              overflowX: "auto",
              paddingBottom: 8,
            }}
          >
            {summary.dailyTrend.map((d) => (
              <div
                key={d.date}
                style={{
                  minWidth: 85,
                  padding: "10px 8px",
                  borderRadius: 8,
                  background: "#f8fafc",
                  border: "1px solid #e2e8f0",
                  textAlign: "center",
                }}
              >
                <div style={{ fontSize: 11, color: "#64748b", marginBottom: 4 }}>{d.date}</div>
                <div style={{ fontSize: 16, fontWeight: 800, color: "#1e293b" }}>{d.count}</div>
                <div style={{ fontSize: 10, color: "#94a3b8" }}>copies</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Raw Copy Events Table */}
      <div
        style={{
          background: "#fff",
          border: "1px solid var(--border)",
          borderRadius: 12,
          overflow: "hidden",
          boxShadow: "0 1px 3px rgba(0,0,0,0.03)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "16px 20px",
            borderBottom: "1px solid var(--border)",
            flexWrap: "wrap",
            gap: 10,
          }}
        >
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 700, margin: 0 }}>Recent Copy Events</h3>
            <span style={{ fontSize: 12, color: "var(--text-muted)" }}>
              Showing {events.items.length} of {events.total} records
            </span>
          </div>

          {/* Pagination */}
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <button
              onClick={() => fetchAnalytics(currentPage - 1)}
              disabled={currentPage <= 1 || loading}
              style={{
                padding: "4px 10px",
                borderRadius: 6,
                fontSize: 12,
                border: "1px solid var(--border)",
                background: "#fff",
                cursor: currentPage <= 1 ? "not-allowed" : "pointer",
                opacity: currentPage <= 1 ? 0.5 : 1,
              }}
            >
              ← Prev
            </button>
            <span style={{ fontSize: 12, color: "#64748b" }}>
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() => fetchAnalytics(currentPage + 1)}
              disabled={currentPage >= totalPages || loading}
              style={{
                padding: "4px 10px",
                borderRadius: 6,
                fontSize: 12,
                border: "1px solid var(--border)",
                background: "#fff",
                cursor: currentPage >= totalPages ? "not-allowed" : "pointer",
                opacity: currentPage >= totalPages ? 0.5 : 1,
              }}
            >
              Next →
            </button>
          </div>
        </div>

        {events.items.length === 0 ? (
          <div style={{ padding: "40px 20px", textAlign: "center", color: "var(--text-muted)", fontSize: 13 }}>
            {loading ? "Loading copy records…" : "No copy events found matching the selected filters."}
          </div>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr style={{ background: "#f8fafc", borderBottom: "1px solid var(--border)", textAlign: "left" }}>
                  <th style={{ padding: "10px 16px", fontWeight: 600, color: "#475569" }}>Timestamp (IST)</th>
                  <th style={{ padding: "10px 16px", fontWeight: 600, color: "#475569" }}>Coupon Code</th>
                  <th style={{ padding: "10px 16px", fontWeight: 600, color: "#475569" }}>Page</th>
                  <th style={{ padding: "10px 16px", fontWeight: 600, color: "#475569" }}>Section / Element</th>
                  <th style={{ padding: "10px 16px", fontWeight: 600, color: "#475569" }}>Device Info</th>
                </tr>
              </thead>
              <tbody>
                {events.items.map((item, idx) => {
                  const dateObj = item.createdAt ? new Date(item.createdAt) : null;
                  const timeFormatted = dateObj
                    ? dateObj.toLocaleString("en-IN", {
                      timeZone: "Asia/Kolkata",
                      month: "short",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                      second: "2-digit",
                    })
                    : "—";

                  // Extract browser / OS hint
                  const ua = item.userAgent || "";
                  const deviceHint = ua.includes("Mobile")
                    ? "Mobile"
                    : ua.includes("Mac")
                      ? "Mac"
                      : ua.includes("Windows")
                        ? "Windows"
                        : ua.includes("Android")
                          ? "Android"
                          : "Web";

                  return (
                    <tr
                      key={item.id || idx}
                      style={{
                        borderBottom: "1px solid #f1f5f9",
                        background: idx % 2 === 0 ? "#fff" : "#fafafa",
                      }}
                    >
                      <td style={{ padding: "10px 16px", whiteSpace: "nowrap", color: "#334155" }}>
                        {timeFormatted}
                      </td>
                      <td style={{ padding: "10px 16px", whiteSpace: "nowrap" }}>
                        <span
                          style={{
                            fontFamily: "monospace",
                            fontWeight: 700,
                            padding: "3px 8px",
                            borderRadius: 6,
                            background: "#e0e7ff",
                            color: "#3730a3",
                            fontSize: 12,
                          }}
                        >
                          {item.couponCode}
                        </span>
                      </td>
                      <td style={{ padding: "10px 16px" }}>
                        <span
                          style={{
                            color: "#0369a1",
                            fontSize: 12,
                            fontFamily: "monospace",
                            background: "#f0f9ff",
                            padding: "2px 6px",
                            borderRadius: 4,
                          }}
                        >
                          {item.page}
                        </span>
                      </td>
                      <td style={{ padding: "10px 16px" }}>
                        <span
                          style={{
                            fontSize: 12,
                            color: "#475569",
                            background: "#f1f5f9",
                            padding: "2px 6px",
                            borderRadius: 4,
                          }}
                        >
                          {item.section}
                        </span>
                      </td>
                      <td style={{ padding: "10px 16px", fontSize: 12, color: "#64748b" }}>
                        {deviceHint}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Confirmation Modal for Delete / Cleanup */}
      {showDeleteModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0, 0, 0, 0.5)",
            backdropFilter: "blur(3px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 9999,
            padding: 20,
          }}
        >
          <div
            style={{
              background: "#fff",
              borderRadius: 14,
              maxWidth: 480,
              width: "100%",
              padding: 24,
              boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <span style={{ fontSize: 24 }}>⚠️</span>
              <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: "#b91c1c" }}>
                Confirm Clean / Delete Logs
              </h3>
            </div>

            <p style={{ fontSize: 13, color: "#475569", lineHeight: 1.5, marginBottom: 16 }}>
              Deleting copy event logs will permanently erase them from MongoDB. This action is irreversible.
              Please ensure you have exported a CSV backup if you need historical records.
            </p>

            <div
              style={{
                background: "#fff1f2",
                border: "1px solid #fecdd3",
                borderRadius: 8,
                padding: 12,
                fontSize: 13,
                marginBottom: 16,
              }}
            >
              <div style={{ fontWeight: 600, color: "#9f1239", marginBottom: 6 }}>
                Records Targeted for Deletion:
              </div>
              <ul style={{ margin: 0, paddingLeft: 18, color: "#881337", fontSize: 12 }}>
                <li>
                  <strong>Scope:</strong>{" "}
                  {deleteAllOption ? "All logs in entire database" : "Filtered by current selection"}
                </li>
                {!deleteAllOption && (
                  <>
                    <li>
                      <strong>Date Range:</strong> {startDate || "Beginning of time"} →{" "}
                      {endDate || "Now"}
                    </li>
                    <li>
                      <strong>Coupon:</strong> {couponFilter !== "all" ? couponFilter : "All coupons"}
                    </li>
                  </>
                )}
              </ul>
            </div>

            <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, marginBottom: 16, cursor: "pointer" }}>
              <input
                type="checkbox"
                checked={deleteAllOption}
                onChange={(e) => setDeleteAllOption(e.target.checked)}
              />
              <span style={{ fontWeight: 600, color: "#b91c1c" }}>
                Wipe ALL copy logs completely (Danger zone)
              </span>
            </label>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#475569", marginBottom: 6 }}>
                Type <strong style={{ color: "#b91c1c" }}>DELETE</strong> to confirm:
              </label>
              <input
                type="text"
                placeholder="Type DELETE"
                value={deleteConfirmationText}
                onChange={(e) => setDeleteConfirmationText(e.target.value)}
                style={{ ...inputStyle, borderColor: "#fda4af" }}
              />
            </div>

            {deleteSuccessMsg && (
              <p style={{ fontSize: 13, color: "#16a34a", fontWeight: 600, marginBottom: 14 }}>
                {deleteSuccessMsg}
              </p>
            )}

            <div style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}>
              <button
                type="button"
                onClick={() => setShowDeleteModal(false)}
                disabled={deleting}
                style={{
                  padding: "8px 16px",
                  borderRadius: 8,
                  fontSize: 13,
                  border: "1px solid var(--border)",
                  background: "#fff",
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={executeDelete}
                disabled={deleting || deleteConfirmationText.trim().toUpperCase() !== "DELETE"}
                style={{
                  padding: "8px 16px",
                  borderRadius: 8,
                  fontSize: 13,
                  fontWeight: 600,
                  border: "none",
                  background:
                    deleteConfirmationText.trim().toUpperCase() === "DELETE" ? "#dc2626" : "#fca5a5",
                  color: "#fff",
                  cursor:
                    deleteConfirmationText.trim().toUpperCase() === "DELETE" ? "pointer" : "not-allowed",
                }}
              >
                {deleting ? "Deleting…" : "Confirm Permanent Deletion"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Export Loader Overlay Modal */}
      {exporting && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(15, 23, 42, 0.72)",
            backdropFilter: "blur(4px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 10000,
            padding: 20,
          }}
        >
          <div
            style={{
              background: "#fff",
              borderRadius: 16,
              maxWidth: 480,
              width: "100%",
              padding: "32px 28px",
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.3)",
              textAlign: "center",
            }}
          >
            {/* Spinning Loader */}
            <div
              style={{
                width: 52,
                height: 52,
                margin: "0 auto 20px",
                border: "4px solid #e2e8f0",
                borderTopColor: "#2563eb",
                borderRadius: "50%",
                animation: "spin 0.8s linear infinite",
              }}
            />
            <h3 style={{ margin: "0 0 10px", fontSize: 20, fontWeight: 700, color: "#0f172a" }}>
              Exporting Data, Please Wait
            </h3>
            <p style={{ margin: "0 0 18px", fontSize: 14, color: "#475569", lineHeight: 1.6 }}>
              {exportStatusText || "Fetching full analytics dataset from database…"}
            </p>
            <div
              style={{
                background: "#fef3c7",
                border: "1px solid #fde68a",
                borderRadius: 8,
                padding: "12px 16px",
                fontSize: 13,
                color: "#92400e",
                fontWeight: 600,
                lineHeight: 1.5,
              }}
            >
              Please do not close or refresh this tab or your browser while the export is in progress.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ label, value, subtext, color, bg }) {
  return (
    <div
      style={{
        background: "#fff",
        border: "1px solid var(--border)",
        borderRadius: 12,
        padding: "18px 20px",
        boxShadow: "0 1px 3px rgba(0,0,0,0.03)",
      }}
    >
      <div style={{ fontSize: 12, fontWeight: 600, color: "#64748b", marginBottom: 6 }}>
        {label}
      </div>
      <div style={{ fontSize: 24, fontWeight: 800, color: color || "#0f172a", marginBottom: 4 }}>
        {value}
      </div>
      <div style={{ fontSize: 11, color: "#94a3b8" }}>{subtext}</div>
    </div>
  );
}

function BreakdownCard({ title, items, keyLabel, loading, renderLabel }) {
  return (
    <div
      style={{
        background: "#fff",
        border: "1px solid var(--border)",
        borderRadius: 12,
        padding: "18px 20px",
        boxShadow: "0 1px 3px rgba(0,0,0,0.03)",
      }}
    >
      <h3 style={{ fontSize: 14, fontWeight: 700, margin: "0 0 14px", color: "#1e293b" }}>{title}</h3>
      {loading ? (
        <div style={{ fontSize: 12, color: "#94a3b8" }}>Loading stats…</div>
      ) : items.length === 0 ? (
        <div style={{ fontSize: 12, color: "#94a3b8" }}>No data recorded for this range.</div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {items.map((item, idx) => (
            <div key={item[keyLabel] || idx}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                <div>{renderLabel(item)}</div>
                <div style={{ fontSize: 12, fontWeight: 600, color: "#334155" }}>
                  {item.count}{" "}
                  <span style={{ fontSize: 11, fontWeight: 400, color: "#94a3b8" }}>
                    ({item.percentage}%)
                  </span>
                </div>
              </div>
              <div
                style={{
                  height: 6,
                  width: "100%",
                  background: "#f1f5f9",
                  borderRadius: 3,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${item.percentage}%`,
                    background: "linear-gradient(90deg, #3b82f6, #6366f1)",
                    borderRadius: 3,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
