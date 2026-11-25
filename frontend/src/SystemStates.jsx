import { useState } from "react";

function SystemStates({ go }) {
  const [msg, setMsg] = useState("");

  const handle = (text) => {
    setMsg(text);
    setTimeout(() => setMsg(""), 2500);
  };

  const rows = [
    {
      no: "01",
      title: "No nearby spots",
      action: "Widen to 2 km",
      fn: () => handle("Area widened to 2 km - Searching Khuiratta..."),
    },
    {
      no: "02",
      title: "Loading failed",
      action: "Retry",
      fn: () => handle("Retrying... Loading reports from Khuiratta..."),
    },
    {
      no: "03",
      title: "Live updates paused",
      action: "Refresh",
      fn: () => handle("Refreshing live updates..."),
    },
    {
      no: "04",
      title: "Location denied",
      action: "Choose area",
      fn: () => go("explore"),
    },
    {
      no: "05",
      title: "Report rejected",
      action: "Fix and resubmit",
      fn: () => go("report"),
    },
    {
      no: "06",
      title: "No access",
      action: "Go to map",
      fn: () => go("explore"),
    },
  ];

  return (
    <div style={{ fontFamily: "Inter, sans-serif" }}>
      <div
        style={{
          maxWidth: 1050,
          margin: "0 auto",
          background: "#EFF6FF",
          borderRadius: 18,
          overflow: "hidden",
          boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
          padding: "22px",
        }}
      >
        <p
          style={{
            fontSize: 8,
            color: "#64748B",
            letterSpacing: 1,
            textAlign: "center",
            margin: "0 0 18px 0",
            fontWeight: 600,
          }}
        >
          SYSTEM STATES • 6 RECOVERY PATHS
        </p>

        <div
          style={{
            background: "#DBEAFE",
            borderRadius: 14,
            padding: "28px 28px 18px 28px",
            textAlign: "left",
          }}
        >
          <p
            style={{
              fontSize: 8,
              color: "#2563EB",
              fontWeight: 800,
              letterSpacing: 1,
              margin: "0 0 10px 0",
            }}
          >
            DESIGNED FOR THE MOMENTS IN BETWEEN
          </p>
          <h2
            style={{
              fontSize: 28,
              fontWeight: 800,
              lineHeight: 1.2,
              margin: "0 0 12px 0",
              color: "#0F2447",
            }}
          >
            Every dead end gets
            <br />a clear next step.
          </h2>
          <p
            style={{
              fontSize: 11,
              color: "#475569",
              lineHeight: 1.6,
              margin: "0 0 18px 0",
              maxWidth: 380,
            }}
          >
            Six considered states keep the experience clear when availability,
            connectivity, permissions or access change.
          </p>

          {msg && (
            <div
              style={{
                background: "#fff",
                color: "#1D4ED8",
                padding: "8px 12px",
                borderRadius: 8,
                fontSize: 11,
                fontWeight: 600,
                marginBottom: 12,
                textAlign: "center",
              }}
            >
              {msg}
            </div>
          )}

          <div>
            {rows.map((r, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "10px 0",
                  borderBottom:
                    i === rows.length - 1 ? "none" : "1px solid #BFDBFE",
                }}
              >
                <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
                  <span
                    style={{ fontSize: 10, color: "#2563EB", fontWeight: 600 }}
                  >
                    {r.no}
                  </span>
                  <b style={{ fontSize: 11, color: "#1E293B" }}>{r.title}</b>
                </div>
                <span
                  onClick={r.fn}
                  style={{
                    fontSize: 10,
                    color: "#2563EB",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  {r.action}
                </span>
              </div>
            ))}
          </div>

          <div
            style={{
              borderTop: "1px solid #BFDBFE",
              marginTop: 10,
              paddingTop: 12,
            }}
          >
            <p style={{ fontSize: 10, color: "#475569", margin: 0 }}>
              Browsing remains open. Accounts are optional. Admin access stays
              restricted.
            </p>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: 14,
            paddingTop: 10,
          }}
        >
          <b style={{ fontSize: 11 }}></b>
          <span style={{ fontSize: 10, color: "#64748B", letterSpacing: 1 }}>
            RECOVERY PATHS
          </span>
        </div>
      </div>
    </div>
  );
}

export default SystemStates;
