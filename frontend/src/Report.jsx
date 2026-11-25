import { useState } from "react";
import { supabase } from "./supabase";

function Report({ go, onAdd }) {
  const [lat, setLat] = useState("33.3600");
  const [lng, setLng] = useState("74.0270");
  const [status, setStatus] = useState("Available now");
  const [time, setTime] = useState("Just now");
  const [note, setNote] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const [pinTop, setPinTop] = useState(52);
  const [pinLeft, setPinLeft] = useState(48);

  // Map pe click karo to pin wahi move hoga + lat/lng change hoga
  const handleMapClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPinTop(y);
    setPinLeft(x);
    // Khuiratta ke asli numbers
    const newLat = (33.375 - (y / 100) * 0.03).toFixed(4);
    const newLng = (74.005 + (x / 100) * 0.045).toFixed(4);
    setLat(newLat);
    setLng(newLng);
  };

  const handleSubmit = async () => {
    if (!lat || !lng) {
      setMsg("Please tap the map to place the pin!");
      return;
    }

    setLoading(true);
    setMsg("");

    const title = note ? note : `Spot at ${lat}, ${lng}`;

    // 1. Supabase me SAVE karo - REAL WALA KAAM
    const { data, error } = await supabase.from("parking_spots").insert([
      {
        title: title,
        location: `Khuiratta, ${lat}, ${lng}`,
        price: status,
        description: `${status} - ${time} - ${note}`,
        lat: parseFloat(lat),
        lng: parseFloat(lng),
      },
    ]);

    setLoading(false);

    if (error) {
      setMsg("Error: " + error.message);
      return;
    }

    // 2. Purana wala local bhi chalta rahe
    const newReport = {
      name: title,
      dist: "Just now • " + status,
      time: time,
      lat: lat,
      lng: lng,
      status: status,
      note: note,
    };
    if (onAdd) onAdd(newReport);

    setMsg(`Report submitted! ${status} at ${lat}, ${lng} 🎉`);
    setTimeout(() => go("explore"), 1200);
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
          padding: "18px 22px 12px 22px",
        }}
      >
        {/* TOP BAR - PIC JAISA */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 14,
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
              style={{
                fontSize: 10,
                color: "#2563EB",
                fontWeight: 700,
                background: "#DBEAFE",
                padding: "4px 8px",
                borderRadius: 20,
              }}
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

        <h2
          style={{
            fontSize: 17,
            fontWeight: 800,
            margin: "0 0 2px 0",
            textAlign: "left",
          }}
        >
          Report a spot
        </h2>
        <p
          style={{
            fontSize: 10,
            color: "#64748B",
            margin: "0 0 14px 0",
            textAlign: "left",
          }}
        >
          Tap the map to place the pin where you see an open space.
        </p>

        <div style={{ display: "flex", gap: 16, alignItems: "stretch" }}>
          {/* LEFT - MAP */}
          <div
            style={{
              flex: 1.6,
              position: "relative",
              borderRadius: 10,
              overflow: "hidden",
              border: "1px solid #E2E8F0",
              minHeight: 320,
              background: "#E2E8F0",
              cursor: "crosshair",
            }}
            onClick={handleMapClick}
          >
            <iframe
              title="Report Map"
              src={`https://maps.google.com/maps?q=Khuiratta,%20Kotli,%20Azad%20Kashmir&t=&z=15&ie=UTF8&iwloc=&output=embed`}
              style={{
                width: "100%",
                height: "100%",
                minHeight: 320,
                border: 0,
                pointerEvents: "none",
              }}
            />
            <div
              style={{
                position: "absolute",
                top: 10,
                left: 10,
                background: "#fff",
                borderRadius: 20,
                padding: "6px 10px",
                fontSize: 9,
                color: "#334155",
                fontWeight: 600,
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                pointerEvents: "none",
              }}
            >
              📍 Tap the map to place your pin
            </div>
            <div
              style={{
                position: "absolute",
                top: `${pinTop}%`,
                left: `${pinLeft}%`,
                transform: "translate(-50%,-100%)",
                pointerEvents: "none",
              }}
            >
              <div
                style={{
                  background: "#16A34A",
                  color: "#fff",
                  width: 28,
                  height: 28,
                  borderRadius: "50% 50% 50% 0",
                  transform: "rotate(-45deg)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: "2px solid #fff",
                  boxShadow: "0 3px 8px rgba(0,0,0,0.3)",
                }}
              >
                <span
                  style={{
                    transform: "rotate(45deg)",
                    fontSize: 11,
                    fontWeight: 800,
                  }}
                >
                  P
                </span>
              </div>
            </div>
            <div
              style={{
                position: "absolute",
                right: 10,
                bottom: 40,
                display: "flex",
                flexDirection: "column",
                gap: 2,
                pointerEvents: "none",
              }}
            >
              <div
                style={{
                  background: "#fff",
                  width: 22,
                  height: 22,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 13,
                  borderRadius: "4px 4px 0 0",
                  border: "1px solid #E2E8F0",
                }}
              >
                +
              </div>
              <div
                style={{
                  background: "#fff",
                  width: 22,
                  height: 22,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 13,
                  borderRadius: "0 0 4px 4px",
                  border: "1px solid #E2E8F0",
                }}
              >
                −
              </div>
            </div>
            <div
              style={{
                position: "absolute",
                bottom: 10,
                left: 10,
                background: "#fff",
                borderRadius: 20,
                padding: "6px 10px",
                fontSize: 9,
                color: "#334155",
                fontWeight: 600,
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                pointerEvents: "none",
              }}
            >
              📍 Selected location: {lat}, {lng}
            </div>
          </div>

          {/* RIGHT - SPOT DETAILS */}
          <div
            style={{
              width: 300,
              flexShrink: 0,
              background: "#fff",
              border: "1px solid #F1F5F9",
              borderRadius: 10,
              padding: "14px",
              textAlign: "left",
              boxSizing: "border-box",
            }}
          >
            <b style={{ fontSize: 12 }}>Spot details</b>
            <p
              style={{ fontSize: 9, color: "#64748B", margin: "2px 0 12px 0" }}
            >
              Share what you can see right now.
            </p>

            <div style={{ display: "flex", gap: 8 }}>
              <div style={{ flex: 1 }}>
                <label
                  style={{
                    fontSize: 9,
                    fontWeight: 600,
                    color: "#334155",
                    display: "block",
                  }}
                >
                  Latitude
                </label>
                <input
                  value={lat}
                  onChange={(e) => setLat(e.target.value)}
                  style={{
                    width: "100%",
                    boxSizing: "border-box",
                    border: "1px solid #E2E8F0",
                    borderRadius: 6,
                    padding: "7px 8px",
                    fontSize: 10,
                    marginTop: 4,
                    outline: "none",
                  }}
                />
              </div>
              <div style={{ flex: 1 }}>
                <label
                  style={{
                    fontSize: 9,
                    fontWeight: 600,
                    color: "#334155",
                    display: "block",
                  }}
                >
                  Longitude
                </label>
                <input
                  value={lng}
                  onChange={(e) => setLng(e.target.value)}
                  style={{
                    width: "100%",
                    boxSizing: "border-box",
                    border: "1px solid #E2E8F0",
                    borderRadius: 6,
                    padding: "7px 8px",
                    fontSize: 10,
                    marginTop: 4,
                    outline: "none",
                  }}
                />
              </div>
            </div>

            <label
              style={{
                fontSize: 9,
                fontWeight: 600,
                color: "#334155",
                display: "block",
                marginTop: 10,
              }}
            >
              Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              style={{
                width: "100%",
                border: "1px solid #E2E8F0",
                borderRadius: 6,
                padding: "7px 8px",
                fontSize: 10,
                marginTop: 4,
                outline: "none",
                background: "#fff",
              }}
            >
              <option>Available now</option>
              <option>Almost full</option>
              <option>Full</option>
              <option>Free parking</option>
              <option>Paid parking</option>
            </select>

            <label
              style={{
                fontSize: 9,
                fontWeight: 600,
                color: "#334155",
                display: "block",
                marginTop: 10,
              }}
            >
              Time observed
            </label>
            <select
              value={time}
              onChange={(e) => setTime(e.target.value)}
              style={{
                width: "100%",
                border: "1px solid #E2E8F0",
                borderRadius: 6,
                padding: "7px 8px",
                fontSize: 10,
                marginTop: 4,
                outline: "none",
                background: "#fff",
              }}
            >
              <option>Just now</option>
              <option>5 minutes ago</option>
              <option>15 minutes ago</option>
              <option>30 minutes ago</option>
              <option>1 hour ago</option>
            </select>

            <label
              style={{
                fontSize: 9,
                fontWeight: 600,
                color: "#334155",
                display: "block",
                marginTop: 10,
              }}
            >
              Note (optional)
            </label>
            <input
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="e.g. Two spaces, left side"
              style={{
                width: "100%",
                boxSizing: "border-box",
                border: "1px solid #E2E8F0",
                borderRadius: 6,
                padding: "7px 8px",
                fontSize: 10,
                marginTop: 4,
                outline: "none",
              }}
            />

            {msg && (
              <p
                style={{
                  fontSize: 10,
                  background: msg.includes("Error") ? "#FEF2F2" : "#DCFCE7",
                  color: msg.includes("Error") ? "#DC2626" : "#15803D",
                  padding: "7px 8px",
                  borderRadius: 6,
                  textAlign: "center",
                  margin: "10px 0 0 0",
                }}
              >
                {msg}
              </p>
            )}

            <button
              onClick={handleSubmit}
              disabled={loading}
              style={{
                width: "100%",
                background: "#2563EB",
                color: "#fff",
                border: "none",
                padding: "9px",
                borderRadius: 6,
                fontWeight: 700,
                fontSize: 11,
                cursor: "pointer",
                marginTop: 12,
                opacity: loading ? 0.6 : 1,
              }}
            >
              {loading ? "Submitting..." : "+ Submit report"}
            </button>
            <p
              style={{
                fontSize: 8,
                color: "#94A3B8",
                textAlign: "center",
                margin: "8px 0 0 0",
              }}
            >
              No sign-up needed to browse. Signing in lets you save reports.
            </p>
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
            CONTRIBUTE
          </span>
        </div>
      </div>
    </div>
  );
}

export default Report;
