import { useState } from "react";

function Spot({ go, spot }) {
  const [flagged, setFlagged] = useState(false);
  const [showFlagMsg, setShowFlagMsg] = useState(false);

  // Agar spot se lat/lng aaye to wahi, warna Khuiratta City ka
  const lat = spot && spot.lat ? spot.lat : "33.3600";
  const lng = spot && spot.lng ? spot.lng : "74.0270";
  const reporter = spot && spot.reporter_name ? spot.reporter_name : "Guest";

  const openDirections = () => {
    window.open(
      `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`,
      "_blank",
    );
  };

  const handleFlag = () => {
    setFlagged(!flagged);
    setShowFlagMsg(true);
    setTimeout(() => setShowFlagMsg(false), 3000);
  };

  return (
    <div style={{ fontFamily: "Inter, sans-serif" }}>
      <div
        style={{
          maxWidth: 1050,
          margin: "0 auto",
          background: "#fff",
          borderRadius: 18,
          padding: "20px 24px 16px 24px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span
            onClick={() => go("explore")}
            style={{
              fontSize: 12,
              color: "#334155",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            ← Back to map
          </span>
          <span style={{ fontSize: 10, color: "#94A3B8" }}>Spot Details</span>
        </div>

        <div style={{ display: "flex", gap: 16, marginTop: 16 }}>
          <div
            style={{
              flex: 1.2,
              borderRadius: 12,
              height: 300,
              position: "relative",
              overflow: "hidden",
              border: "1px solid #E2E8F0",
            }}
          >
            <iframe
              title="Spot Map"
              src={`https://maps.google.com/maps?q=${lat},${lng} (Khuiratta)&t=&z=15&ie=UTF8&iwloc=&output=embed`}
              style={{ width: "100%", height: "100%", border: 0 }}
            />
            <div
              style={{
                position: "absolute",
                top: "45%",
                left: "48%",
                background: "#16A34A",
                color: "#fff",
                width: 30,
                height: 30,
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 14,
                fontWeight: 800,
                border: "2px solid #fff",
                boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
              }}
            >
              P
            </div>
            <div
              style={{
                position: "absolute",
                bottom: 10,
                left: 10,
                background: "#fff",
                borderRadius: 20,
                padding: "4px 10px",
                fontSize: 9,
                fontWeight: 700,
                boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
              }}
            >
              ● Live Location
            </div>
          </div>

          <div style={{ flex: 1 }}>
            <h1
              style={{
                fontSize: 22,
                fontWeight: 800,
                color: "#0F172A",
                margin: 0,
              }}
            >
              {spot ? spot.name : "Main Bazaar, Khuiratta"}
            </h1>

            {/* YE NAYA HAI - REPORTER CARD */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                marginTop: 10,
                background: "#EFF6FF",
                padding: "8px 10px",
                borderRadius: 8,
              }}
            >
              <span
                style={{
                  background: "#2563EB",
                  color: "#fff",
                  width: 28,
                  height: 28,
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 12,
                  fontWeight: 800,
                }}
              >
                {reporter.charAt(0).toUpperCase()}
              </span>
              <div>
                <p style={{ fontSize: 10, color: "#64748B", margin: 0 }}>
                  Reported by
                </p>
                <b style={{ fontSize: 12, color: "#0F172A" }}>{reporter}</b>
              </div>
              <span
                style={{ marginLeft: "auto", fontSize: 9, color: "#64748B" }}
              >
                {spot ? spot.time : "2 min"} ago
              </span>
            </div>

            <div style={{ display: "flex", gap: 6, marginTop: 10 }}>
              <span
                style={{
                  background: "#DCFCE7",
                  color: "#15803D",
                  fontSize: 10,
                  fontWeight: 700,
                  padding: "4px 10px",
                  borderRadius: 20,
                }}
              >
                ● Available
              </span>
              <span
                style={{
                  background: "#F1F5F9",
                  color: "#475569",
                  fontSize: 10,
                  fontWeight: 700,
                  padding: "4px 10px",
                  borderRadius: 20,
                }}
              >
                ● Fresh
              </span>
            </div>
            <div
              style={{
                marginTop: 16,
                display: "flex",
                flexDirection: "column",
                gap: 10,
                fontSize: 12,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "#64748B" }}>Reported</span>
                <b>{spot ? spot.time : "2 min"} ago</b>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "#64748B" }}>Reported by</span>
                <b>👤 {reporter}</b>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "#64748B" }}>Distance</span>
                <b>{spot ? spot.dist : "120m • Available"}</b>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "#64748B" }}>Coordinates</span>
                <b>
                  {lat}, {lng}
                </b>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "#64748B" }}>Cost</span>
                <b>Free</b>
              </div>
            </div>
            <button
              onClick={openDirections}
              style={{
                width: "100%",
                background: "#2563EB",
                color: "#fff",
                border: "none",
                padding: "11px",
                borderRadius: 8,
                fontWeight: 700,
                fontSize: 12,
                cursor: "pointer",
                marginTop: 18,
              }}
            >
              ↗ Open in directions
            </button>
            <button
              onClick={handleFlag}
              style={{
                width: "100%",
                background: flagged ? "#FEF2F2" : "#F8FAFC",
                color: flagged ? "#DC2626" : "#334155",
                border: flagged ? "1px solid #FECACA" : "1px solid #E2E8F0",
                padding: "10px",
                borderRadius: 8,
                fontWeight: 600,
                fontSize: 12,
                cursor: "pointer",
                marginTop: 8,
              }}
            >
              {flagged ? "✓ Flagged - Thank you!" : "⚑ Flag this report"}
            </button>
            {showFlagMsg && (
              <p
                style={{
                  background: "#DCFCE7",
                  color: "#15803D",
                  fontSize: 11,
                  padding: "8px 10px",
                  borderRadius: 6,
                  marginTop: 10,
                  textAlign: "center",
                }}
              >
                Report flagged! Moderator review karega.
              </p>
            )}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: 14,
            paddingTop: 10,
            borderTop: "1px solid #F1F5F9",
          }}
        >
          <b style={{ fontSize: 11 }}></b>
          <span style={{ fontSize: 10, color: "#64748B", letterSpacing: 1 }}>
            DETAILS →
          </span>
        </div>
      </div>
    </div>
  );
}
export default Spot;
