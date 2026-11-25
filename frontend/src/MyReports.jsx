import { useState } from "react";

function MyReports({ go, reports: newReports }) {
  const [filter, setFilter] = useState("All reports");

  const defaultReports = [
    {
      id: 1,
      location: "Main Bazaar, Khuiratta",
      status: "Available",
      time: "2 min ago",
      flags: 0,
    },
    {
      id: 2,
      location: "College Road, Khuiratta",
      status: "Available",
      time: "8 min ago",
      flags: 0,
    },
    {
      id: 3,
      location: "Kotli Road, Khuiratta",
      status: "Withdrawn",
      time: "27 min ago",
      flags: 1,
    },
    {
      id: 4,
      location: "Hospital Road, Khuiratta",
      status: "Available",
      time: "44 min ago",
      flags: 0,
    },
  ];

  // App.jsx se aane wali nayi reports ko is format me badlo
  const incomingReports = (newReports || []).map((r, i) => ({
    id: 100 + i,
    location: r.name || `Spot at ${r.lat}, ${r.lng}`,
    status:
      r.status === "Full"
        ? "Hidden"
        : r.status === "Almost full"
          ? "Available"
          : "Available",
    time: r.time || "Just now",
    flags: 0,
    lat: r.lat,
    lng: r.lng,
  }));

  // Pehle nayi wali, phir purani wali - taake nayi sab se upar aaye
  const allReports = [...incomingReports, ...defaultReports];

  const [reports, setReports] = useState(allReports);

  const filtered =
    filter === "All reports"
      ? reports
      : reports.filter((r) => r.status === filter);

  const handleWithdraw = (id) => {
    setReports(
      reports.map((r) => (r.id === id ? { ...r, status: "Withdrawn" } : r)),
    );
  };

  const handleEdit = (location) => {
    alert(`Edit: ${location} - Backend banega to yahan edit page khulega!`);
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
        {/* TOP BAR */}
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
              M
            </span>
            <span style={{ fontSize: 10, fontWeight: 600 }}>Uzair ▼</span>
          </div>
        </div>

        {/* HEADER */}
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
              See or withdraw reports you submitted.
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

        {/* 4 TABS */}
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

        {/* TABLE */}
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
                        : r.status === "Withdrawn"
                          ? "#F1F5F9"
                          : "#FEE2E2",
                    color:
                      r.status === "Available"
                        ? "#15803D"
                        : r.status === "Withdrawn"
                          ? "#64748B"
                          : "#DC2626",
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
              No reports in this filter.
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
            KEEP TRACK
          </span>
        </div>
      </div>
    </div>
  );
}

export default MyReports;
