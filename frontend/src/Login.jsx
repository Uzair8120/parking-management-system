import { useState } from "react";
import { supabase } from "./supabase";

function Login({ go, onLogin }) {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !pass) {
      setMsg("Please fill all fields!");
      return;
    }

    setLoading(true);
    setMsg("");

    const { data, error } = await supabase.auth.signInWithPassword({
      email: email,
      password: pass,
    });

    setLoading(false);

    if (error) {
      setMsg(error.message);
      return;
    }

    // JO LOGIN KAREGA USKA NAAM NIKALO
    const supaUser = data.user;
    const metaName =
      supaUser?.user_metadata?.name ||
      supaUser?.user_metadata?.full_name ||
      supaUser?.user_metadata?.display_name;
    const emailName = email
      .split("@")[0]
      .replace(/[._-]/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase());

    const loggedUser = {
      id: supaUser?.id,
      email: supaUser?.email || email,
      name: metaName || emailName,
    };

    // App.jsx ko bata do - ab har jagah ye naam aayega
    if (onLogin) onLogin(loggedUser);

    setMsg(`Welcome back, ${loggedUser.name}! 🎉`);
    setTimeout(() => go("explore"), 800);
  };

  return (
    <div style={{ fontFamily: "Inter, sans-serif" }}>
      <div
        style={{
          maxWidth: 1050,
          margin: "0 auto",
          background: "#fff",
          borderRadius: 18,
          overflow: "hidden",
          boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
          display: "flex",
          alignItems: "stretch",
          minHeight: 520,
          textAlign: "left",
        }}
      >
        {/* LEFT - DARK BLUE */}
        <div
          style={{
            width: 420,
            flexShrink: 0,
            background: "#0A1931",
            padding: "28px 28px 22px 28px",
            color: "#fff",
            display: "flex",
            flexDirection: "column",
            boxSizing: "border-box",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span
              style={{
                background: "#FACC15",
                color: "#0A1931",
                width: 18,
                height: 18,
                borderRadius: 4,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 11,
                fontWeight: 800,
              }}
            >
              P
            </span>
            <b style={{ fontSize: 12, color: "#fff" }}>ParkingSpotter</b>
          </div>
          <div
            style={{
              background: "#1E3A8A",
              color: "#BFDBFE",
              fontSize: 8,
              fontWeight: 700,
              padding: "5px 10px",
              borderRadius: 20,
              width: "fit-content",
              marginTop: 24,
              letterSpacing: 0.5,
            }}
          >
            ● YOUR COMMUNITY CONNECTED
          </div>
          <h1
            style={{
              fontSize: 28,
              fontWeight: 800,
              lineHeight: 1.2,
              margin: "14px 0 8px 0",
              color: "#fff",
            }}
          >
            Welcome back.
            <br />
            <span style={{ color: "#FACC15" }}>Find parking fast.</span>
          </h1>
          <p style={{ fontSize: 11, color: "#94A3B8", margin: "0 0 20px 0" }}>
            Log in to submit. Browse any time.
          </p>
          <div
            style={{
              marginTop: 10,
              borderRadius: 10,
              overflow: "hidden",
              position: "relative",
              height: 190,
              minHeight: 190,
              width: "100%",
              background: "#CBD5E1",
              border: "1px solid #1E3A8A",
            }}
          >
            <iframe
              title="Login Map"
              src="https://www.openstreetmap.org/export/embed.html?bbox=74.45%2C33.32%2C74.52%2C33.38&layer=mapnik&marker=33.35%2C74.485"
              style={{
                width: "100%",
                height: "100%",
                border: 0,
                display: "block",
              }}
            />
            <div
              style={{
                position: "absolute",
                top: "42%",
                left: "48%",
                background: "#16A34A",
                color: "#fff",
                width: 26,
                height: 26,
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 11,
                fontWeight: 800,
                border: "2px solid #fff",
                pointerEvents: "none",
              }}
            >
              P
            </div>
          </div>
        </div>

        {/* RIGHT - FORM */}
        <div
          style={{
            flex: 1,
            padding: "26px 32px",
            textAlign: "left",
            boxSizing: "border-box",
          }}
        >
          <span
            style={{
              fontSize: 8,
              color: "#2563EB",
              fontWeight: 700,
              letterSpacing: 0.5,
            }}
          >
            ← WELCOME BACK
          </span>
          <h2
            style={{
              fontSize: 20,
              fontWeight: 800,
              color: "#0F172A",
              margin: "6px 0 4px 0",
            }}
          >
            Log in to your account
          </h2>
          <p style={{ fontSize: 11, color: "#64748B", margin: "0 0 18px 0" }}>
            Use the same email you signed up with.
          </p>

          <label
            style={{
              fontSize: 10,
              fontWeight: 600,
              color: "#334155",
              display: "block",
            }}
          >
            Email
          </label>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              border: "1px solid #E2E8F0",
              borderRadius: 6,
              padding: "8px 10px",
              margin: "5px 0 12px 0",
            }}
          >
            <span style={{ fontSize: 12 }}>✉️</span>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              style={{
                border: "none",
                outline: "none",
                fontSize: 11,
                width: "100%",
              }}
            />
          </div>

          <label
            style={{
              fontSize: 10,
              fontWeight: 600,
              color: "#334155",
              display: "block",
            }}
          >
            Password
          </label>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              border: "1px solid #E2E8F0",
              borderRadius: 6,
              padding: "8px 10px",
              margin: "5px 0 16px 0",
            }}
          >
            <span style={{ fontSize: 12 }}>🔒</span>
            <input
              type="password"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              placeholder="Your password"
              style={{
                border: "none",
                outline: "none",
                fontSize: 11,
                width: "100%",
              }}
            />
          </div>

          {msg && (
            <p
              style={{
                fontSize: 11,
                background: msg.includes("Welcome") ? "#DCFCE7" : "#FEF2F2",
                color: msg.includes("Welcome") ? "#15803D" : "#DC2626",
                padding: "8px 10px",
                borderRadius: 6,
                textAlign: "center",
                margin: "0 0 10px 0",
              }}
            >
              {msg}
            </p>
          )}

          <button
            onClick={handleLogin}
            disabled={loading}
            style={{
              width: "100%",
              background: "#2563EB",
              color: "#fff",
              border: "none",
              padding: "11px",
              borderRadius: 6,
              fontWeight: 700,
              fontSize: 12,
              cursor: "pointer",
              opacity: loading ? 0.6 : 1,
            }}
          >
            {loading ? "Logging in..." : "Log in"}
          </button>

          <p
            style={{
              fontSize: 11,
              color: "#64748B",
              textAlign: "center",
              margin: "12px 0 0 0",
            }}
          >
            Don't have an account?{" "}
            <span
              onClick={() => go("signup")}
              style={{ color: "#2563EB", fontWeight: 700, cursor: "pointer" }}
            >
              Sign up
            </span>
          </p>

          <button
            onClick={() => go("explore")}
            style={{
              width: "100%",
              background: "#fff",
              color: "#334155",
              border: "1px solid #E2E8F0",
              padding: "10px",
              borderRadius: 6,
              fontWeight: 600,
              fontSize: 11,
              cursor: "pointer",
              marginTop: 12,
            }}
          >
            Continue as visitor
          </button>
        </div>
      </div>
    </div>
  );
}
export default Login;
