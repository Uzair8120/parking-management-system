import { useState, useEffect } from "react";
import { supabase } from "./supabase";

function Moderation({ go, user }) {
  const [reports, setReports] = useState([]);
  const [selected, setSelected] = useState(0);
  const [loading, setLoading] = useState(true);

  const userName = user?.name || "Uzair Tufail";

  const fetchReports = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("parking_spots")
      .select("*")
      .order("created_at", { ascending: false });
    if (!error && data) {
      // Supabase data ko Moderation format me badlo
      const mapped = data.map((s) => ({
        id: s.id,
        title: s.title || s.location,
        location: s.location,
        reporter_name: s.reporter_name || "Guest",
        created_at: s.created_at,
        status: s.status || "Available now",
        lat: s.lat,
        lng: s.lng,
        tag:
          s.status === "hidden"
            ? "Hidden • Flagged"
            : s.status === "Full"
              ? "Full • 1 flag"
              : "Duplicate • 1 flag",
        tagColor: s.status === "hidden" ? "#F1F5F9" : "#FEF2F2",
        tagText: s.status === "hidden" ? "#64748B" : "#DC2626",
        reported: `Reported ${new Date(s.created_at).toLocaleString()} • ${s.status || "Available"} • ${s.lat}, ${s.lng}`,
        flags: [
          {
            title: s.status === "hidden" ? "Hidden" : "Flagged",
            desc:
              s.note ||
              "Community ne is report ko flag kiya hai. Review karke action lein.",
          },
        ],
      }));
      setReports(mapped);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const current = reports[selected];

  const handleAction = async (action) => {
    if (!current) return;
    if (action === "Remove report") {
      if (!window.confirm(`Delete ${current.title}? Ye permanent hai.`)) return;
      const { error } = await supabase
        .from("parking_spots")
        .delete()
        .eq("id", current.id);
      if (error) return alert(error.message);
      alert("Report deleted!");
    }
    if (action === "Hide report") {
      const { error } = await supabase
        .from("parking_spots")
        .update({ status: "hidden" })
        .eq("id", current.id);
      if (error) return alert(error.message);
      alert("Report hidden! Explore se gayab ho gaya.");
    }
    if (action === "Dismiss flags") {
      const { error } = await supabase
        .from("parking_spots")
        .update({ status: "Available now" })
        .eq("id", current.id);
      if (error) return alert(error.message);
      alert("Flags dismissed! Report wapas live hai.");
    }
    await fetchReports();
    setSelected(0);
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
                Workspace / Moderation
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
            {[
              { name: "Dashboard", icon: "▦", page: "admin" },
              { name: "Moderation", icon: "🛡️", page: "moderation" },
              { name: "Reports", icon: "📄", page: "myreports" },
              { name: "Users", icon: "👥", page: "profile" },
            ].map((m) => (
              <div
                key={m.name}
                onClick={() => go(m.page)}
                style={{
                  display: "flex",
                  gap: 8,
                  alignItems: "center",
                  padding: "7px 10px",
                  borderRadius: 6,
                  cursor: "pointer",
                  fontSize: 10,
                  color: m.name === "Moderation" ? "#fff" : "#94A3B8",
                  background:
                    m.name === "Moderation" ? "#2563EB" : "transparent",
                  fontWeight: m.name === "Moderation" ? 700 : 400,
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
              {userName.slice(0, 2).toUpperCase()}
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
                Moderation queue
              </h2>
              <p style={{ fontSize: 10, color: "#64748B", margin: 0 }}>
                {loading
                  ? "Loading live reports..."
                  : `${reports.length} flagged reports awaiting review.`}
              </p>
            </div>
            <span
              style={{
                fontSize: 8,
                color: "#D97706",
                background: "#FFFBEB",
                padding: "4px 10px",
                borderRadius: 20,
                fontWeight: 700,
              }}
            >
              ● {reports.length} pending
            </span>
          </div>

          {reports.length === 0 && !loading ? (
            <p
              style={{
                textAlign: "center",
                marginTop: 40,
                color: "#64748B",
                fontSize: 12,
              }}
            >
              🎉 Koi flagged report nahi hai. Sab clean hai!
            </p>
          ) : (
            <div style={{ display: "flex", gap: 12, marginTop: 14 }}>
              <div style={{ width: 260 }}>
                <p
                  style={{
                    fontSize: 9,
                    fontWeight: 700,
                    color: "#334155",
                    textAlign: "left",
                    margin: "0 0 8px 0",
                  }}
                >
                  Flagged reports
                </p>
                {reports.map((r, i) => (
                  <div
                    key={r.id || i}
                    onClick={() => setSelected(i)}
                    style={{
                      background: "#fff",
                      border:
                        selected === i
                          ? "1px solid #93C5FD"
                          : "1px solid #F1F5F9",
                      borderRadius: 8,
                      padding: "10px",
                      marginBottom: 8,
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <b style={{ fontSize: 10 }}>{r.title}</b>
                      <span style={{ fontSize: 10, color: "#94A3B8" }}>›</span>
                    </div>
                    <p
                      style={{
                        fontSize: 8,
                        color: "#2563EB",
                        margin: "3px 0 0 0",
                        fontWeight: 600,
                      }}
                    >
                      👤 by {r.reporter_name}
                    </p>
                    <span
                      style={{
                        fontSize: 8,
                        background: r.tagColor,
                        color: r.tagText,
                        padding: "3px 8px",
                        borderRadius: 20,
                        fontWeight: 700,
                        display: "inline-block",
                        marginTop: 6,
                      }}
                    >
                      {r.tag}
                    </span>
                  </div>
                ))}
              </div>

              {current && (
                <div
                  style={{
                    flex: 1,
                    background: "#fff",
                    border: "1px solid #F1F5F9",
                    borderRadius: 10,
                    padding: "14px",
                  }}
                >
                  <b
                    style={{
                      fontSize: 12,
                      display: "block",
                      textAlign: "left",
                    }}
                  >
                    {current.title}
                  </b>
                  <p
                    style={{
                      fontSize: 9,
                      color: "#64748B",
                      textAlign: "left",
                      margin: "2px 0 4px 0",
                    }}
                  >
                    {current.reported}
                  </p>
                  <p
                    style={{
                      fontSize: 10,
                      color: "#2563EB",
                      fontWeight: 700,
                      textAlign: "left",
                      margin: "0 0 10px 0",
                    }}
                  >
                    👤 by {current.reporter_name} • Status: {current.status}
                  </p>

                  <div
                    style={{
                      height: 110,
                      background: "#F1F5F9",
                      borderRadius: 8,
                      position: "relative",
                      overflow: "hidden",
                    }}
                  >
                    <iframe
                      title="mod map"
                      src={`https://www.google.com/maps?q=${current.lat},${current.lng}&z=15&output=embed`}
                      style={{ width: "100%", height: "100%", border: 0 }}
                    />
                    <span
                      style={{
                        position: "absolute",
                        bottom: 6,
                        left: 8,
                        fontSize: 8,
                        color: "#94A3B8",
                        background: "#fff",
                        padding: "2px 6px",
                        borderRadius: 10,
                      }}
                    >
                      Khuiratta • {current.location}
                    </span>
                  </div>

                  <b
                    style={{
                      fontSize: 10,
                      display: "block",
                      textAlign: "left",
                      marginTop: 12,
                    }}
                  >
                    Flags ({current.flags.length})
                  </b>
                  {current.flags.map((f, i) => (
                    <div
                      key={i}
                      style={{
                        display: "flex",
                        gap: 8,
                        background: "#F8FAFC",
                        borderRadius: 8,
                        padding: "8px 10px",
                        marginTop: 6,
                        textAlign: "left",
                      }}
                    >
                      <span style={{ fontSize: 11 }}>🚩</span>
                      <div>
                        <b style={{ fontSize: 9, display: "block" }}>
                          {f.title}
                        </b>
                        <span style={{ fontSize: 9, color: "#64748B" }}>
                          {f.desc}
                        </span>
                      </div>
                    </div>
                  ))}

                  <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                    <button
                      onClick={() => handleAction("Hide report")}
                      style={{
                        flex: 1,
                        background: "#fff",
                        border: "1px solid #E2E8F0",
                        padding: "8px",
                        borderRadius: 6,
                        fontSize: 10,
                        fontWeight: 600,
                        cursor: "pointer",
                      }}
                    >
                      Hide report
                    </button>
                    <button
                      onClick={() => handleAction("Remove report")}
                      style={{
                        flex: 1,
                        background: "#FEE2E2",
                        color: "#DC2626",
                        border: "none",
                        padding: "8px",
                        borderRadius: 6,
                        fontSize: 10,
                        fontWeight: 700,
                        cursor: "pointer",
                      }}
                    >
                      Remove report
                    </button>
                    <button
                      onClick={() => handleAction("Dismiss flags")}
                      style={{
                        flex: 1,
                        background: "#2563EB",
                        color: "#fff",
                        border: "none",
                        padding: "8px",
                        borderRadius: 6,
                        fontSize: 10,
                        fontWeight: 700,
                        cursor: "pointer",
                      }}
                    >
                      Dismiss flags
                    </button>
                  </div>
                  <p
                    style={{
                      fontSize: 8,
                      color: "#94A3B8",
                      textAlign: "center",
                      marginTop: 10,
                    }}
                  >
                    Admin actions affect visibility only. Deletion is permanent
                    in the database.
                  </p>
                </div>
              )}
            </div>
          )}

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: 12,
              paddingTop: 10,
              borderTop: "1px solid #F1F5F9",
            }}
          >
            <b style={{ fontSize: 11 }}></b>
            <span style={{ fontSize: 10, color: "#64748B", letterSpacing: 1 }}>
              REVIEW
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Moderation;
