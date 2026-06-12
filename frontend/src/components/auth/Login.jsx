// src/components/auth/Login.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { getErrorMessage } from "../../utils/helpers";
import toast from "react-hot-toast";
import { Eye, EyeOff } from "lucide-react";
import { Spinner } from "../shared/UI";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password)
      return toast.error("Please fill in all fields");
    setLoading(true);
    try {
      await login(form.email, form.password);
      navigate("/dashboard");
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "var(--bg)",
        display: "flex",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Left decorative panel */}
      <div
        className="hidden lg:flex"
        style={{
          width: "42%",
          background: "#18160f",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "52px 56px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Subtle grid */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
            pointerEvents: "none",
          }}
        />
        {/* Glow */}
        <div
          style={{
            position: "absolute",
            bottom: -80,
            left: -80,
            width: 300,
            height: 300,
            background:
              "radial-gradient(circle, rgba(193,127,58,0.15) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: 9,
                background: "#c17f3a",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg
                width="16"
                height="16"
                fill="none"
                stroke="#fff"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <line x1="3" y1="6" x2="21" y2="6" strokeLinecap="round" />
                <path
                  d="M16 10a4 4 0 0 1-8 0"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <span
              style={{
                fontFamily: "'Fraunces','Playfair Display',serif",
                fontSize: 18,
                color: "#f5f0e8",
                letterSpacing: "-0.02em",
              }}
            >
              KK Shoes & Bags
            </span>
          </div>
        </div>

        <div>
          <p
            style={{
              fontFamily: "'Fraunces','Playfair Display',serif",
              fontSize: 38,
              fontWeight: 300,
              color: "#f5f0e8",
              lineHeight: 1.15,
              letterSpacing: "-0.03em",
              marginBottom: 20,
            }}
          >
            Smart billing
            <br />
            for modern
            <br />
            retail.
          </p>
          <p
            style={{
              fontSize: 13,
              color: "rgba(255,255,255,0.35)",
              lineHeight: 1.7,
            }}
          >
            Scan products, manage inventory,
            <br />
            generate invoices — all in one place.
          </p>
        </div>

        <div style={{ display: "flex", gap: 20 }}>
          {[
            ["Barcode", "Scanning"],
            ["Real-time", "Reports"],
            ["PDF", "Invoices"],
          ].map(([a, b]) => (
            <div
              key={a}
              style={{
                padding: "12px 14px",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: 10,
              }}
            >
              <p
                style={{
                  fontSize: 12,
                  fontWeight: 600,
                  color: "#c17f3a",
                  letterSpacing: "0.02em",
                }}
              >
                {a}
              </p>
              <p style={{ fontSize: 12, color: "rgba(255,255,255,0.3)" }}>
                {b}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Right: form */}
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "40px 32px",
        }}
      >
        <div className="fade-in" style={{ width: "100%", maxWidth: 360 }}>
          {/* Mobile logo */}
          <div
            className="flex lg:hidden"
            style={{ alignItems: "center", gap: 10, marginBottom: 36 }}
          >
            <div
              style={{
                width: 30,
                height: 30,
                borderRadius: 8,
                background: "#c17f3a",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg
                width="14"
                height="14"
                fill="none"
                stroke="#fff"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <line x1="3" y1="6" x2="21" y2="6" strokeLinecap="round" />
              </svg>
            </div>
            <span
              style={{
                fontFamily: "'Fraunces','Playfair Display',serif",
                fontSize: 18,
                color: "var(--text-primary)",
              }}
            >
              KK Shoes & Bags
            </span>
          </div>

          <div style={{ marginBottom: 32 }}>
            <h1
              style={{
                fontFamily: "'Fraunces','Playfair Display',serif",
                fontSize: 28,
                fontWeight: 300,
                color: "var(--text-primary)",
                letterSpacing: "-0.02em",
                marginBottom: 6,
              }}
            >
              Welcome back
            </h1>
            <p style={{ fontSize: 13.5, color: "var(--text-muted)" }}>
              Sign in to your admin account
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            style={{ display: "flex", flexDirection: "column", gap: 16 }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <label
                style={{
                  fontSize: 12.5,
                  fontWeight: 500,
                  color: "var(--text-secondary)",
                  letterSpacing: "0.01em",
                }}
              >
                Email address
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="input-field"
                placeholder="admin@supermarket.com"
                autoComplete="email"
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <label
                style={{
                  fontSize: 12.5,
                  fontWeight: 500,
                  color: "var(--text-secondary)",
                  letterSpacing: "0.01em",
                }}
              >
                Password
              </label>
              <div style={{ position: "relative" }}>
                <input
                  type={showPass ? "text" : "password"}
                  value={form.password}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                  className="input-field"
                  placeholder="••••••••"
                  style={{ paddingRight: 42 }}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  style={{
                    position: "absolute",
                    right: 12,
                    top: "50%",
                    transform: "translateY(-50%)",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color: "var(--text-muted)",
                    display: "flex",
                    padding: 2,
                  }}
                >
                  {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary"
              style={{
                width: "100%",
                justifyContent: "center",
                padding: "11px 18px",
                marginTop: 4,
                fontSize: 14,
              }}
            >
              {loading ? <Spinner size={14} color="#f5f0e8" /> : null}
              {loading ? "Signing in…" : "Sign in"}
            </button>
          </form>

          <div
            style={{
              marginTop: 20,
              padding: "12px 14px",
              background: "var(--bg-sunken)",
              border: "1px solid var(--border)",
              borderRadius: 9,
            }}
          >
            <p
              style={{
                fontSize: 12,
                color: "var(--text-muted)",
                textAlign: "center",
                fontFamily: "JetBrains Mono, monospace",
              }}
            >
              admin@supermarket.com &nbsp;/&nbsp; admin123
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
