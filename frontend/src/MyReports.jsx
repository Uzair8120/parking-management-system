import { useState, useEffect } from "react";
import { supabase } from "./supabase";

function MyReports({ go, user }) {
  const [filter, setFilter] = useState("All reports");
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  // App.jsx se user lo, nahi to localStorage se
  const currentUser =
    user ||
    (() => {
      try {
        return JSON.parse(localStorage.getItem("parking_user") || "null");
      } catch {
        return null;
      }
    })();
  const userName =
    currentUser?.name || currentUser?.email?.split("@")[0] || "Guest";
  const isLoggedIn = !!currentUser;

  useEffect(() => {
    async function loadMyReports() {
      if (!currentUser) {
        setLoading(false);
        return;
      }

      // SIRF MERI REPORTS - 3 tareeqe se match karo taake koi miss na ho
      const { data, error } = await supabase
        .from("parking_spots")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) console.log("MyReports Error:", error.message);

      if (data) {
        const mine = data.filter(
          (r) =>
            (r.user_id && currentUser.id && r.user_id === currentUser.id) ||
            (r.reporter_email &&
              currentUser.email &&
              r.reporter_email === currentUser.email) ||
            (r.reporter_name &&
              currentUser.name &&
              r.reporter_name.toLowerCase() ===
                currentUser.name.toLowerCase()) ||
            (r.reporter_name &&
              currentUser.email &&
              r.reporter_name.toLowerCase() ===
                currentUser.email.split("@")[0].toLowerCase()),
        );
        const mapped = mine.map((r) => ({
          id: r.id,
          location:
            r.title || r.name || r.location || `Spot at ${r.lat}, ${r.lng}`,
          reporter: r.reporter_name || userName,
          // Asal status rakho, Full ko Hidden mat banao
          status:
            r.status === "hidden"
              ? "Hidden"
              : r.status === "Gone"
                ? "Withdrawn"
                : "Available",
          rawStatus: r.status,
          time: r.created_at
            ? new Date(r.created_at).toLocaleString()
            : "Just now",
          flags: r.flags || 0,
        }));
        setReports(mapped);
      }
      setLoading(false);
    }
    loadMyReports();
  }, []);

  const filtered =
    filter === "All reports"
      ? reports
      : reports.filter((r) => r.status === filter);

  const handleWithdraw = async (id) => {
    if (!window.confirm("Withdraw this report? Ye Gone ho jayega.")) return;
    await supabase
      .from("parking_spots")
      .update({ status: "Gone" })
      .eq("id", id);
    setReports(
      reports.map((r) =>
        r.id === id ? { ...r, status: "Withdrawn", rawStatus: "Gone" } : r,
      ),
    );
  };

  const handleEdit = (location) => {
    alert(`Edit: ${location} - Abhi Report page se naya report karo`);
  };

  const counts = {
    all: reports.length,
    available: reports.filter((r) => r.status === "Available").length,
    withdrawn: reports.filter((r) => r.status === "Withdrawn").length,
    hidden: reports.filter((r) => r.status === "Hidden").length,
  };

  const tabs = [
    { name: "All reports", count: counts.all, color: "#2563EB", bg: "#EFF6FF" },
    {
      name: "Available",
      count: counts.available,
      color: "#16A34A",
      bg: "#F0FDF4",
    },
    {
      name: "Withdrawn",
      count: counts.withdrawn,
      color: "#64748B",
      bg: "#F8FAFC",
    },
    { name: "Hidden", count: counts.hidden, color: "#DC2626", bg: "#FEF2F2" },
  ];

  if (loading)
    return (
      <p style={{ textAlign: "center", padding: 40 }}>
        Loading your reports...
      </p>
    );

  if (!isLoggedIn) {
    return (
      <div
        style={{
          fontFamily: "Inter, sans-serif",
          maxWidth: 1050,
          margin: "0 auto",
          background: "#fff",
          borderRadius: 18,
          padding: "40px 22px",
          textAlign: "center",
          boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
        }}
      >
        <h2 style={{ fontSize: 17, fontWeight: 800 }}>My reports</h2>
        <p style={{ fontSize: 11, color: "#64748B" }}>
          Please login to see your reports.
        </p>
        <button
          onClick={() => go("login")}
          style={{
            background: "#2563EB",
            color: "#fff",
            border: "none",
            padding: "8px 16px",
            borderRadius: 6,
            fontSize: 11,
            fontWeight: 700,
            cursor: "pointer",
            marginTop: 10,
          }}
        >
          Log in
        </button>
      </div>
    );
  }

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
          padding: "18px 22px 12px 22px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 16,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
              <span
                style={{
                  background: "#2563EB",
                  color: "#fff",
                  width: 16,
                  height: 16,
                  borderRadius: 4,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 10,
                  fontWeight: 800,
                }}
              >
                P
              </span>
              <b style={{ fontSize: 11 }}>ParkingSpotter</b>
            </div>
            <span
              onClick={() => go("explore")}
              style={{ fontSize: 10, color: "#64748B", cursor: "pointer" }}
            >
              Explore
            </span>
            <span
              onClick={() => go("report")}
              style={{ fontSize: 10, color: "#64748B", cursor: "pointer" }}
            >
              Report a spot
            </span>
            <span
              onClick={() => go("how")}
              style={{ fontSize: 10, color: "#64748B", cursor: "pointer" }}
            >
              How it works
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span
              style={{
                background: "#2563EB",
                color: "#fff",
                width: 20,
                height: 20,
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 9,
                fontWeight: 700,
              }}
            >
              {userName.charAt(0).toUpperCase()}
            </span>
            <span style={{ fontSize: 10, fontWeight: 600 }}>{userName} ▼</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: 14,
          }}
        >
          <div style={{ textAlign: "left" }}>
            <h2 style={{ fontSize: 17, fontWeight: 800, margin: "0 0 2px 0" }}>
              My reports
            </h2>
            <p style={{ fontSize: 10, color: "#64748B", margin: 0 }}>
              See or withdraw reports you submitted. Showing only{" "}
              <b>{userName}</b> reports.
            </p>
          </div>
          <button
            onClick={() => go("report")}
            style={{
              background: "#2563EB",
              color: "#fff",
              border: "none",
              padding: "7px 12px",
              borderRadius: 6,
              fontWeight: 700,
              fontSize: 10,
              cursor: "pointer",
            }}
          >
            + New report
          </button>
        </div>

        <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
          {tabs.map((t) => (
            <button
              key={t.name}
              onClick={() => setFilter(t.name)}
              style={{
                background: filter === t.name ? t.bg : "#fff",
                color: filter === t.name ? t.color : "#64748B",
                border:
                  filter === t.name
                    ? `1px solid ${t.color}30`
                    : "1px solid #E2E8F0",
                padding: "6px 10px",
                borderRadius: 20,
                fontSize: 9,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              ● {t.name}{" "}
              <b
                style={{
                  background: "#fff",
                  padding: "1px 5px",
                  borderRadius: 10,
                  marginLeft: 2,
                  fontSize: 8,
                }}
              >
                {t.count}
              </b>
            </button>
          ))}
        </div>

        <div
          style={{
            border: "1px solid #F1F5F9",
            borderRadius: 8,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              display: "flex",
              background: "#F8FAFC",
              padding: "8px 12px",
              fontSize: 8,
              fontWeight: 700,
              color: "#64748B",
              letterSpacing: 0.5,
            }}
          >
            <span style={{ flex: 2 }}>LOCATION</span>
            <span style={{ flex: 1 }}>STATUS</span>
            <span style={{ flex: 1 }}>REPORTED</span>
            <span style={{ flex: 0.5, textAlign: "center" }}>FLAGS</span>
            <span style={{ flex: 1, textAlign: "right" }}>ACTIONS</span>
          </div>
          {filtered.map((r) => (
            <div
              key={r.id}
              style={{
                display: "flex",
                alignItems: "center",
                padding: "10px 12px",
                borderTop: "1px solid #F1F5F9",
                fontSize: 10,
              }}
            >
              <span style={{ flex: 2, fontWeight: 500, color: "#334155" }}>
                📍 {r.location}
                <br />
                <span style={{ fontSize: 8, color: "#94A3B8" }}>
                  by {r.reporter}
                </span>
              </span>
              <span style={{ flex: 1 }}>
                <span
                  style={{
                    fontSize: 8,
                    fontWeight: 700,
                    padding: "3px 8px",
                    borderRadius: 20,
                    background:
                      r.status === "Available"
                        ? "#DCFCE7"
                        : r.status === "Hidden"
                          ? "#FEE2E2"
                          : "#F1F5F9",
                    color:
                      r.status === "Available"
                        ? "#15803D"
                        : r.status === "Hidden"
                          ? "#DC2626"
                          : "#64748B",
                  }}
                >
                  ● {r.status}
                </span>
              </span>
              <span style={{ flex: 1, color: "#64748B", fontSize: 9 }}>
                {r.time}
              </span>
              <span
                style={{ flex: 0.5, textAlign: "center", color: "#334155" }}
              >
                {r.flags}
              </span>
              <span style={{ flex: 1, textAlign: "right" }}>
                <span
                  onClick={() => handleEdit(r.location)}
                  style={{
                    color: "#2563EB",
                    fontWeight: 600,
                    cursor: "pointer",
                    marginRight: 10,
                    fontSize: 9,
                  }}
                >
                  Edit
                </span>
                {r.status !== "Withdrawn" && (
                  <span
                    onClick={() => handleWithdraw(r.id)}
                    style={{
                      color: "#DC2626",
                      fontWeight: 600,
                      cursor: "pointer",
                      fontSize: 9,
                    }}
                  >
                    Withdraw
                  </span>
                )}
              </span>
            </div>
          ))}
          {filtered.length === 0 && (
            <p
              style={{
                fontSize: 11,
                color: "#94A3B8",
                textAlign: "center",
                padding: "20px",
              }}
            >
              No reports yet. Go to Report a spot to add one.
            </p>
          )}
        </div>
        <p
          style={{
            fontSize: 8,
            color: "#94A3B8",
            textAlign: "center",
            margin: "14px 0 4px 0",
          }}
        >
          ParkingSpotter reports show community availability only. Spots are not
          reserved or guaranteed. Local rules apply.
        </p>
      </div>
    </div>
  );
}
export default MyReports;
