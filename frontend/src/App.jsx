import { useState, useEffect } from "react";
import { supabase } from "./supabase";

function Explore({ go, onSelectSpot, reports }) {
  const [selected, setSelected] = useState(0);
  const [radius, setRadius] = useState("500m");
  const [search, setSearch] = useState("");
  const [dbSpots, setDbSpots] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSpots = async () => {
      const { data, error } = await supabase
        .from("parking_spots")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error && data) {
        setDbSpots(data);
      }
      setLoading(false);
    };
    fetchSpots();
  }, []);

  const timeAgo = (dateStr) => {
    if (!dateStr) return "Just now";
    const diff = Date.now() - new Date(dateStr).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return "Just now";
    if (mins < 60) return `${mins} min`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs} hr`;
    return `${Math.floor(hrs / 24)} day`;
  };

  const defaultSpots = [
    [
      "Bypass Road, Khuiratta",
      "120m • Available",
      "2 min",
      "#DCFCE7",
      "#15803D",
      "Uzair",
      "33.3600",
      "74.0270",
    ],
    [
      "Main Bazar, Khuiratta",
      "350m • Available",
      "8 min",
      "#DCFCE7",
      "#15803D",
      "Guest",
      "33.3610",
      "74.0280",
    ],
    [
      "Lari Ada, Khuiratta",
      "410m • Likely taken",
      "27 min",
      "#FEF3C7",
      "#92400E",
      "Guest",
      "33.3620",
      "74.0290",
    ],
    [
      "Police Station Road, Khuiratta",
      "480m • Available",
      "44 min",
      "#F1F5F9",
      "#475569",
      "Guest",
      "33.3630",
      "74.0300",
    ],
    [
      "THQ Hospital, Khuiratta",
      "500m • Available",
      "10 min",
      "#DCFCE7",
      "#15803D",
      "Guest",
      "33.3640",
      "74.0310",
    ],
  ];

  // 5 fixed wali hamesha upar + Supabase wali neeche
  let spots = [...defaultSpots];

  if (reports && reports.length > 0) {
    const reportSpots = reports.map((r) => {
      let bg = "#DCFCE7";
      let color = "#15803D";
      if (r.status === "Almost full") {
        bg = "#FEF3C7";
        color = "#92400E";
      }
      if (r.status === "Full") {
        bg = "#F1F5F9";
        color = "#475569";
      }
      return [
        r.name,
        r.dist,
        r.time,
        bg,
        color,
        r.reporter_name || "Guest",
        r.lat || "33.3600",
        r.lng || "74.0270",
      ];
    });
    spots = [...spots, ...reportSpots];
  } else if (dbSpots.length > 0) {
    const dbMapped = dbSpots.map((s) => {
      return [
        s.title || s.location,
        `${s.location} • ${s.price || "Free"}`,
        timeAgo(s.created_at),
        "#DCFCE7",
        "#15803D",
        s.reporter_name || "Guest",
        s.lat || "33.3600",
        s.lng || "74.0270",
      ];
    });
    spots = [...spots, ...dbMapped];
  }

  const filteredSpots = spots.filter(
    ([name, dist, time, bg, color, reporter]) =>
      (name + " " + (reporter || ""))
        .toLowerCase()
        .includes(search.toLowerCase()),
  );

  const openSpot = (spotArray) => {
    const s = spotArray;
    onSelectSpot({
      name: s[0],
      dist: s[1],
      time: s[2],
      reporter_name: s[5],
      lat: s[6],
      lng: s[7],
    });
    go("spot");
  };

  const selectedSpot = filteredSpots[selected] || filteredSpots[0] || spots[0];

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
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              cursor: "pointer",
            }}
            onClick={() => go("home")}
          >
            <span
              style={{
                background: "#2563EB",
                color: "#fff",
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
            <b style={{ fontSize: 12 }}>ParkingSpotter</b>
          </div>
          <div
            style={{
              display: "flex",
              gap: 18,
              fontSize: 10,
              color: "#94A3B8",
              alignItems: "center",
            }}
          >
            <span
              style={{
                background: "#EEF2FF",
                color: "#2563EB",
                padding: "5px 8px",
                borderRadius: 5,
                fontWeight: 700,
                cursor: "pointer",
              }}
              onClick={() => go("explore")}
            >
              Explore
            </span>
            <span style={{ cursor: "pointer" }} onClick={() => go("report")}>
              Report a spot
            </span>
            <span style={{ cursor: "pointer" }} onClick={() => go("how")}>
              How it works
            </span>
            <span style={{ cursor: "pointer" }} onClick={() => go("login")}>
              Log in
            </span>
            <button
              onClick={() => go("signup")}
              style={{
                background: "#2563EB",
                color: "#fff",
                border: "none",
                padding: "6px 12px",
                borderRadius: 5,
                fontSize: 10,
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Sign up
            </button>
          </div>
        </div>

        <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
          <div style={{ width: 250, flexShrink: 0 }}>
            <b style={{ fontSize: 14, color: "#0F172A" }}>Parking near you</b>
            <p
              style={{ fontSize: 9, color: "#64748B", margin: "2px 0 12px 0" }}
            >
              {loading
                ? "Loading spots..."
                : "Find a report, check how old it is."}
            </p>
            <b style={{ fontSize: 10, color: "#0F172A" }}>Area</b>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                border: "1px solid #E2E8F0",
                borderRadius: 6,
                padding: "7px 8px",
                marginTop: 6,
              }}
            >
              <span style={{ fontSize: 11 }}>🔍</span>
              <input
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setSelected(0);
                }}
                placeholder="Search street, place or reporter..."
                style={{
                  border: "none",
                  outline: "none",
                  fontSize: 10,
                  width: "100%",
                  color: "#0F172A",
                }}
              />
            </div>
            <p
              style={{
                fontSize: 9,
                color: "#2563EB",
                margin: "6px 0 0 0",
                cursor: "pointer",
                fontWeight: 600,
              }}
            >
              📍 Use my current location
            </p>
            <b
              style={{
                fontSize: 10,
                color: "#0F172A",
                display: "block",
                marginTop: 14,
              }}
            >
              Radius
            </b>
            <div style={{ display: "flex", gap: 4, marginTop: 6 }}>
              {["200m", "500m", "1km", "2km"].map((r) => (
                <span
                  key={r}
                  onClick={() => setRadius(r)}
                  style={{
                    background: radius === r ? "#2563EB" : "#F1F5F9",
                    color: radius === r ? "#fff" : "#334155",
                    fontSize: 9,
                    fontWeight: 700,
                    padding: "5px 8px",
                    borderRadius: 5,
                    cursor: "pointer",
                  }}
                >
                  {r}
                </span>
              ))}
            </div>
            <b
              style={{
                fontSize: 10,
                color: "#0F172A",
                display: "block",
                marginTop: 14,
              }}
            >
              Reported
            </b>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 6,
                marginTop: 6,
              }}
            >
              {filteredSpots.map((spot, index) => {
                const [name, dist, time, bg, color, reporter] = spot;
                return (
                  <div
                    key={name + index}
                    onClick={() => setSelected(index)}
                    style={{
                      border:
                        selected === index
                          ? "2px solid #2563EB"
                          : "1px solid #E2E8F0",
                      borderRadius: 8,
                      padding: "8px 10px",
                      cursor: "pointer",
                      background: selected === index ? "#EFF6FF" : "#fff",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <b style={{ fontSize: 11, color: "#0F172A" }}>{name}</b>
                      <span
                        style={{
                          background: bg,
                          color: color,
                          fontSize: 8,
                          fontWeight: 800,
                          padding: "3px 7px",
                          borderRadius: 20,
                        }}
                      >
                        ● {time}
                      </span>
                    </div>
                    <p
                      style={{
                        fontSize: 10,
                        color: "#64748B",
                        margin: "3px 0 0 0",
                        fontWeight: 500,
                      }}
                    >
                      {dist}
                    </p>
                    <p
                      style={{
                        fontSize: 9,
                        color: "#2563EB",
                        margin: "4px 0 0 0",
                        fontWeight: 600,
                      }}
                    >
                      👤 by {reporter}
                    </p>
                    {selected === index && (
                      <p
                        onClick={(e) => {
                          e.stopPropagation();
                          openSpot(spot);
                        }}
                        style={{
                          fontSize: 10,
                          color: "#2563EB",
                          fontWeight: 700,
                          margin: "5px 0 0 0",
                        }}
                      >
                        View details →
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div
            style={{
              flex: 1,
              borderRadius: 12,
              height: 380,
              position: "relative",
              overflow: "hidden",
              border: "1px solid #E2E8F0",
            }}
          >
            <iframe
              title="Khuiratta Map"
              src="https://maps.google.com/maps?q=Khuiratta,%20Kotli,%20Azad%20Kashmir&t=&z=15&ie=UTF8&iwloc=&output=embed"
              style={{
                width: "100%",
                height: "100%",
                border: 0,
                position: "absolute",
                inset: 0,
              }}
            />
            <div
              style={{
                position: "absolute",
                top: 10,
                left: 10,
                background: "#fff",
                borderRadius: 20,
                padding: "5px 10px",
                fontSize: 9,
                fontWeight: 700,
                boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
                zIndex: 2,
              }}
            >
              ● Live - {spots.length} in area
            </div>
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                onClick={() => setSelected(i)}
                style={{
                  position: "absolute",
                  top: ["30%", "55%", "70%", "72%"][i],
                  left: ["35%", "60%", "45%", "78%"][i],
                  background: selected === i ? "#2563EB" : "#16A34A",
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
                  boxShadow: "0 2px 6px rgba(0,0,0,0.3)",
                  cursor: "pointer",
                  zIndex: 2,
                }}
              >
                P
              </div>
            ))}
            <div
              style={{
                position: "absolute",
                bottom: 40,
                left: "32%",
                background: "#fff",
                borderRadius: 8,
                padding: "10px 12px",
                boxShadow: "0 4px 16px rgba(0,0,0,0.2)",
                width: 190,
                zIndex: 3,
              }}
            >
              <b style={{ fontSize: 11, color: "#0F172A" }}>
                {selectedSpot ? selectedSpot[0] : ""}
              </b>
              <p
                style={{ fontSize: 9, color: "#64748B", margin: "2px 0 6px 0" }}
              >
                {selectedSpot ? selectedSpot[1] : ""} • reported{" "}
                {selectedSpot ? selectedSpot[2] : ""} ago
              </p>
              <p
                style={{
                  fontSize: 9,
                  color: "#2563EB",
                  margin: "0 0 6px 0",
                  fontWeight: 600,
                }}
              >
                👤 by {selectedSpot ? selectedSpot[5] : "Guest"}
              </p>
              <span
                onClick={() => openSpot(selectedSpot)}
                style={{
                  fontSize: 10,
                  color: "#2563EB",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                View details →
              </span>
            </div>
            <div
              style={{
                position: "absolute",
                bottom: 10,
                left: 10,
                background: "#fff",
                borderRadius: 8,
                padding: "6px 10px",
                display: "flex",
                gap: 12,
                fontSize: 8,
                color: "#334155",
                boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
                fontWeight: 600,
                zIndex: 2,
              }}
            >
              <span>🟢 Less than 10 min</span>
              <span>🟡 Fresh</span>
              <span>⚪ Older</span>
            </div>
          </div>
        </div>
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
            DISCOVER →
          </span>
        </div>
      </div>
    </div>
  );
}
export default Explore;
