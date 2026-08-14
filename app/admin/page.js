"use client";

import { useEffect, useState } from "react";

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

  return loggedIn ? <Dashboard onLoggedOut={() => setLoggedIn(false)} /> : <LoginForm onLoggedIn={() => setLoggedIn(true)} />;
}

function CenteredMessage({ children }) {
  return (
    <div style={{ minHeight: "60vh", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, color: "var(--text-secondary)" }}>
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
    <div style={{ minHeight: "60vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 20px" }}>
      <form
        onSubmit={handleSubmit}
        style={{
          width: "100%",
          maxWidth: 360,
          border: "1px solid var(--border)",
          borderRadius: 12,
          padding: 28,
          background: "var(--bg-white)",
        }}
      >
        <h1 style={{ fontSize: 20, fontWeight: 700, marginBottom: 4 }}>Admin Login</h1>
        <p style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 20 }}>
          Manage active coupon codes for CouponDaily.
        </p>

        <label style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Username</label>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          autoComplete="username"
          required
          style={inputStyle}
        />

        <label style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 6, marginTop: 14 }}>Password</label>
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

        <button type="submit" disabled={loading} className="btn-primary" style={{ width: "100%", marginTop: 20, justifyContent: "center" }}>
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
};

function Dashboard({ onLoggedOut }) {
  const [settings, setSettings] = useState(null);
  const [history, setHistory] = useState([]);
  const [universalInput, setUniversalInput] = useState("");
  const [storeInput, setStoreInput] = useState("");
  const [status, setStatus] = useState({ universal: null, store: null });
  const [saving, setSaving] = useState({ universal: false, store: false });
  const [loading, setLoading] = useState(true);

  async function loadData() {
    setLoading(true);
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
    <div style={{ maxWidth: 720, margin: "0 auto", padding: "40px 20px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700 }}>Coupon Code Admin</h1>
        <button onClick={handleLogout} style={{ fontSize: 13, color: "var(--text-secondary)", background: "none", border: "1px solid var(--border)", borderRadius: 8, padding: "6px 12px", cursor: "pointer" }}>
          Log Out
        </button>
      </div>

      <CodeEditor
        label="Universal PW Ambassador Code"
        description="Used across pw.live for JEE, NEET, GATE, UPSC, SSC and all other batches."
        value={universalInput}
        onChange={setUniversalInput}
        lastUpdated={settings.universalLastUpdated}
        onSave={() => handleUpdate("universal", universalInput)}
        saving={saving.universal}
        status={status.universal}
      />

      <div style={{ height: 20 }} />

      <CodeEditor
        label="PW Store Code"
        description="Used at store.pw.live for books, printed modules, and stationery."
        value={storeInput}
        onChange={setStoreInput}
        lastUpdated={settings.storeLastUpdated}
        onSave={() => handleUpdate("store", storeInput)}
        saving={saving.store}
        status={status.store}
      />

      <div style={{ marginTop: 32 }}>
        <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 10 }}>Recent Changes</h2>
        {history.length === 0 ? (
          <p style={{ fontSize: 13, color: "var(--text-muted)" }}>No changes recorded yet.</p>
        ) : (
          <div style={{ border: "1px solid var(--border)", borderRadius: 10, overflow: "hidden" }}>
            {history.map((entry, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: 12,
                  padding: "10px 14px",
                  fontSize: 13,
                  borderTop: i === 0 ? "none" : "1px solid var(--border)",
                }}
              >
                <span style={{ fontWeight: 600 }}>{entry.target === "universal" ? "Universal" : "Store"}</span>
                <span style={{ fontFamily: "monospace" }}>{entry.code}</span>
                <span style={{ color: "var(--text-muted)" }}>
                  {new Date(entry.updatedAt).toLocaleString("en-IN")}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function CodeEditor({ label, description, value, onChange, lastUpdated, onSave, saving, status }) {
  return (
    <div style={{ border: "1px solid var(--border)", borderRadius: 12, padding: 20 }}>
      <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 2 }}>{label}</div>
      <div style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 4 }}>{description}</div>
      <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 14 }}>
        Last updated: {lastUpdated ? new Date(lastUpdated).toLocaleString("en-IN") : "—"}
      </div>
      <div style={{ display: "flex", gap: 10 }}>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value.toUpperCase())}
          style={{ ...inputStyle, fontFamily: "monospace", flexGrow: 1 }}
          maxLength={20}
        />
        <button
          onClick={onSave}
          disabled={saving || !value.trim()}
          className="btn-primary"
          style={{ whiteSpace: "nowrap" }}
        >
          {saving ? "Saving…" : "Save & Publish"}
        </button>
      </div>
      {status && (
        <p style={{ fontSize: 13, marginTop: 10, color: status.ok ? "var(--success)" : "var(--danger, #b91c1c)" }}>
          {status.message}
        </p>
      )}
    </div>
  );
}
