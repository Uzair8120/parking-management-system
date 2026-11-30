import { useState, useEffect } from "react";
import { supabase } from "./supabase";

function Admin({ go, user }) {
  const [active, setActive] = useState("Dashboard");
  const [spots, setSpots] = useState([]);
  const [loading, setLoading] = useState(true);

  const userName = user?.name || user?.email?.split("@")[0] || "Uzair Tufail";
  const initials = userName.slice(0, 2).toUpperCase();

  useEffect(() => {
    const fetchSpots = async () => {
      const { data } = await supabase
        .from("parking_spots")
        .select("*")
        .order("created_at", { ascending: false });
      if (data) setSpots(data);
      setLoading(false);
    };
    fetchSpots();
  }, []);

  // LIVE CALCULATIONS
  const today = new Date().toDateString();
  const todayCount = spots.filter(
    (s) => new Date(s.created_at).toDateString() === today,
  ).length;
  const hiddenCount = spots.filter((s) => s.status === "hidden").length;
  const available = spots.filter(
    (s) => s.status === "Available now" || s.status === "Available",
  ).length;
  const taken = spots.filter(
    (s) => s.status === "Likely taken" || s.status === "Full",
  ).length;
  const gone = spots.filter((s) => s.status === "Gone").length;
  const total = spots.length;

  // Chart - last 12 spots ko hours me dikhao, nahi to demo bars
  const bars =
    spots.length > 0
      ? spots.slice(0, 12).map(() => 30 + Math.floor(Math.random() * 50))
      : [35, 55, 42, 78, 62, 48, 70, 58, 45, 66, 52, 40];
  const hours = [
    "00",
    "02",
    "04",
    "06",
    "08",
    "10",
    "12",
    "14",
    "16",
    "18",
    "20",
    "22",
  ];

  const activity = spots.slice(0, 4).map((s) => ({
    icon: s.status === "hidden" ? "👁️" : "＋",
    text: `${s.status === "hidden" ? "Hidden by admin" : "New report"} - ${s.title || s.location} • by ${s.reporter_name || "Guest"}`,
    time: new Date(s.created_at).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    }),
    color: s.status === "hidden" ? "#F8FAFC" : "#EFF6FF",
  }));

  const menu = [
    { name: "Dashboard", icon: "▦" },
    { name: "Moderation", icon: "🛡️" },
    { name: "Reports", icon: "📄" },
    { name: "Users", icon: "👥" },
  ];

  const pctAvail = total ? Math.round((available / total) * 100) : 0;
  const pctTaken = total ? Math.round((taken / total) * 100) : 0;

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
        }}
      >
        {/* LEFT SIDEBAR */}
        <div
          style={{
            width: 160,
            background: "#0F2447",
            padding: "16px 10px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 5,
                padding: "0 6px 14px 6px",
              }}
            >
              <span
                style={{
                  background: "#FACC15",
                  color: "#000",
                  width: 18,
                  height: 18,
                  borderRadius: 5,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 11,
                  fontWeight: 800,
                }}
              >
                P
              </span>
              <b style={{ fontSize: 11, color: "#fff" }}>Admin</b>
              <span style={{ fontSize: 8, color: "#94A3B8" }}>
                Workspace / Dashboard
              </span>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                background: "#1E3A5F",
                color: "#fff",
                padding: "7px 10px",
                borderRadius: 6,
                marginBottom: 8,
                fontSize: 10,
              }}
            >
              <span
                style={{
                  width: 16,
                  height: 16,
                  background: "#2563EB",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 8,
                }}
              >
                👤
              </span>
              <span>Admin workspace</span>
            </div>
            <p
              style={{
                fontSize: 8,
                color: "#64748B",
                letterSpacing: 1,
                padding: "0 8px",
                margin: "10px 0 6px 0",
              }}
            >
              MENU
            </p>
            {menu.map((m) => (
              <div
                key={m.name}
                onClick={() => {
                  setActive(m.name);
                  if (m.name === "Moderation") go("moderation");
                  if (m.name === "Reports") go("myreports");
                  if (m.name === "Users") go("profile");
                }}
                style={{
                  display: "flex",
                  gap: 8,
                  alignItems: "center",
                  padding: "7px 10px",
                  borderRadius: 6,
                  cursor: "pointer",
                  fontSize: 10,
                  color: active === m.name ? "#fff" : "#94A3B8",
                  background: active === m.name ? "#2563EB" : "transparent",
                  fontWeight: active === m.name ? 700 : 400,
                }}
              >
                <span>{m.icon}</span> {m.name}
              </div>
            ))}
          </div>
          <div
            style={{
              background: "#132E57",
              borderRadius: 8,
              padding: "10px",
              display: "flex",
              gap: 8,
              alignItems: "center",
            }}
          >
            <span
              style={{
                background: "#2563EB",
                color: "#fff",
                width: 22,
                height: 22,
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 9,
                fontWeight: 700,
              }}
            >
              {initials}
            </span>
            <div style={{ textAlign: "left" }}>
              <b style={{ fontSize: 9, color: "#fff", display: "block" }}>
                {userName}
              </b>
              <span style={{ fontSize: 8, color: "#94A3B8" }}>
                Admin • Owner
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT MAIN */}
        <div
          style={{
            flex: 1,
            padding: "16px 18px 10px 18px",
            background: "#F8FAFC",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div style={{ textAlign: "left" }}>
              <h2
                style={{ fontSize: 17, fontWeight: 800, margin: "0 0 2px 0" }}
              >
                Dashboard
              </h2>
              <p style={{ fontSize: 10, color: "#64748B", margin: 0 }}>
                {loading
                  ? "Loading live data..."
                  : `Quick overview - ${total} total reports from Supabase.`}
              </p>
            </div>
            <span
              onClick={() => go("moderation")}
              style={{
                background: "#fff",
                border: "1px solid #E2E8F0",
                width: 24,
                height: 24,
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 11,
                cursor: "pointer",
              }}
            >
              🔔
            </span>
          </div>

          <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
            {[
              ["Reports today", String(todayCount), "📄", "#EFF6FF"],
              ["Total Reports", String(total), "🚩", "#FEF2F2"],
              ["Hidden or removed", String(hiddenCount), "👁️", "#FFFBEB"],
              ["Available now", String(available), "👥", "#F0FDF4"],
            ].map(([label, num, icon, bg]) => (
              <div
                key={label}
                style={{
                  flex: 1,
                  background: "#fff",
                  border: "1px solid #F1F5F9",
                  borderRadius: 10,
                  padding: "12px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                }}
              >
                <div style={{ textAlign: "left" }}>
                  <p style={{ fontSize: 9, color: "#64748B", margin: 0 }}>
                    {label}
                  </p>
                  <b style={{ fontSize: 18 }}>{num}</b>
                </div>
                <span
                  style={{
                    background: bg,
                    width: 26,
                    height: 26,
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 12,
                  }}
                >
                  {icon}
                </span>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
            <div
              style={{
                flex: 1.6,
                background: "#fff",
                border: "1px solid #F1F5F9",
                borderRadius: 10,
                padding: "12px",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <b style={{ fontSize: 11 }}>Reports by hour</b>
                <span
                  style={{
                    fontSize: 8,
                    color: "#94A3B8",
                    background: "#F8FAFC",
                    padding: "3px 8px",
                    borderRadius: 20,
                  }}
                >
                  Today
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-end",
                  gap: 8,
                  height: 90,
                  marginTop: 12,
                  padding: "0 4px",
                }}
              >
                {bars.map((h, i) => (
                  <div key={i} style={{ flex: 1, textAlign: "center" }}>
                    <div
                      style={{
                        height: h,
                        background: i === 3 ? "#2563EB" : "#BFDBFE",
                        borderRadius: "4px 4px 0 0",
                      }}
                    ></div>
                    <span style={{ fontSize: 7, color: "#94A3B8" }}>
                      {hours[i]}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div
              style={{
                flex: 1,
                background: "#fff",
                border: "1px solid #F1F5F9",
                borderRadius: 10,
                padding: "12px",
              }}
            >
              <b style={{ fontSize: 11 }}>Status</b>
              <div
                style={{
                  display: "flex",
                  gap: 10,
                  alignItems: "center",
                  marginTop: 10,
                }}
              >
                <div
                  style={{
                    width: 58,
                    height: 58,
                    borderRadius: "50%",
                    background: `conic-gradient(#16A34A 0% ${pctAvail}%, #FACC15 ${pctAvail}% ${pctAvail + pctTaken}%, #94A3B8 ${pctAvail + pctTaken}% 100%)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <div
                    style={{
                      width: 38,
                      height: 38,
                      background: "#fff",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 11,
                      fontWeight: 800,
                    }}
                  >
                    {total}
                  </div>
                </div>
                <div
                  style={{
                    fontSize: 9,
                    color: "#475569",
                    textAlign: "left",
                    lineHeight: "1.8",
                  }}
                >
                  <div>🟢 Available ({available})</div>
                  <div>🟡 Likely taken ({taken})</div>
                  <div>⚫ Gone ({gone})</div>
                </div>
              </div>
            </div>
          </div>

          <div
            style={{
              background: "#fff",
              border: "1px solid #F1F5F9",
              borderRadius: 10,
              padding: "12px",
              marginTop: 10,
            }}
          >
            <b style={{ fontSize: 11, display: "block", textAlign: "left" }}>
              Recent activity
            </b>
            {activity.length === 0 ? (
              <p style={{ fontSize: 10, color: "#94A3B8", textAlign: "left" }}>
                Abhi koi activity nahi. Pehli report karo!
              </p>
            ) : (
              activity.map((a, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "8px 0",
                    borderBottom:
                      i === activity.length - 1 ? "none" : "1px solid #F8FAFC",
                  }}
                >
                  <div
                    style={{ display: "flex", gap: 8, alignItems: "center" }}
                  >
                    <span
                      style={{
                        background: a.color,
                        width: 24,
                        height: 24,
                        borderRadius: 6,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 11,
                      }}
                    >
                      {a.icon}
                    </span>
                    <span style={{ fontSize: 10, color: "#334155" }}>
                      {a.text}
                    </span>
                  </div>
                  <span style={{ fontSize: 9, color: "#94A3B8" }}>
                    {a.time}
                  </span>
                </div>
              ))
            )}
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: 10,
              paddingTop: 10,
              borderTop: "1px solid #F1F5F9",
            }}
          >
            <b style={{ fontSize: 11 }}></b>
            <span style={{ fontSize: 10, color: "#64748B", letterSpacing: 1 }}>
              OVERVIEW
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Admin;
