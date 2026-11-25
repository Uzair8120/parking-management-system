import { useState } from "react";

function EmptyStates({ go }) {
  const [msg, setMsg] = useState("");

  const handle = (text) => {
    setMsg(text);
    setTimeout(() => setMsg(""), 2500);
  };

  const cards = [
    {
      title: "No spots reported nearby",
      desc: "Nobody has reported a spot within 500 m yet. Try a wider area.",
      icon: "🔍",
      iconBg: "#EFF6FF",
      btn: "Widen to 2 km",
      action: () => handle("Area widened to 2 km - Searching Khuiratta..."),
    },
    {
      title: "Couldn't load reports",
      desc: "We couldn't reach the server. Check your connection and retry.",
      icon: "↻",
      iconBg: "#FEF2F2",
      btn: "Retry",
      action: () => handle("Retrying... Loading reports from Khuiratta..."),
    },
    {
      title: "Live updates paused",
      desc: "Results may be out of date. Refresh to see the latest reports.",
      icon: "📶",
      iconBg: "#FFFBEB",
      btn: "Refresh",
      action: () => handle("Refreshing live updates..."),
    },
    {
      title: "Location is turned off",
      desc: "That's fine. Search for a street or area to see reports there.",
      icon: "📍",
      iconBg: "#EFF6FF",
      btn: "Choose area",
      action: () => go("explore"),
    },
    {
      title: "Report not submitted",
      desc: "Pick a valid location on the map and fill in the required fields.",
      icon: "⚠️",
      iconBg: "#FEF2F2",
      btn: "Fix and resubmit",
      action: () => go("report"),
    },
    {
      title: "Admins only",
      desc: "Your account can't open this page. Return to the map instead.",
      icon: "🔒",
      iconBg: "#EFF6FF",
      btn: "Go to map",
      action: () => go("explore"),
    },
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
          padding: "22px 22px 10px 22px",
        }}
      >
        <div style={{ textAlign: "left" }}>
          <h2 style={{ fontSize: 19, fontWeight: 800, margin: "0 0 2px 0" }}>
            Clear feedback. A way forward.
          </h2>
          <p style={{ fontSize: 9, color: "#64748B", margin: 0 }}>
            Covers ER-01, ER-02, ER-03, ER-04, ER-05, ER-06, ER-07 and RP-04,
            LS-03.
          </p>
        </div>

        {msg && (
          <div
            style={{
              background: "#EFF6FF",
              color: "#1D4ED8",
              padding: "8px 12px",
              borderRadius: 8,
              fontSize: 11,
              fontWeight: 600,
              marginTop: 12,
              textAlign: "center",
            }}
          >
            {msg}
          </div>
        )}

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: 14,
            marginTop: 18,
          }}
        >
          {cards.map((c, i) => (
            <div
              key={i}
              style={{
                background: "#fff",
                border: "1px solid #F1F5F9",
                borderRadius: 12,
                padding: "22px 16px",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  background: c.iconBg,
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 15,
                  margin: "0 auto 12px auto",
                }}
              >
                {c.icon}
              </div>
              <b style={{ fontSize: 12, display: "block" }}>{c.title}</b>
              <p
                style={{
                  fontSize: 10,
                  color: "#64748B",
                  lineHeight: 1.5,
                  margin: "6px 0 14px 0",
                  minHeight: 30,
                }}
              >
                {c.desc}
              </p>
              <button
                onClick={c.action}
                style={{
                  background: "#2563EB",
                  color: "#fff",
                  border: "none",
                  padding: "8px 18px",
                  borderRadius: 6,
                  fontSize: 10,
                  fontWeight: 700,
                  cursor: "pointer",
                  width: "100%",
                }}
              >
                {c.btn}
              </button>
            </div>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: 18,
            paddingTop: 12,
            borderTop: "1px solid #F1F5F9",
          }}
        >
          <b style={{ fontSize: 11 }}></b>
          <span style={{ fontSize: 10, color: "#64748B", letterSpacing: 1 }}>
            RECOVERY LIBRARY
          </span>
        </div>
      </div>
    </div>
  );
}

export default EmptyStates;
