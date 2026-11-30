import { useState, useEffect } from "react";
import { supabase } from "./supabase";

function Explore({ go, onSelectSpot, reports }) {
  const [selected, setSelected] = useState(0);
  const [radius, setRadius] = useState("500m");
  const [search, setSearch] = useState("");
  const [dbSpots, setDbSpots] = useState([]);
  const [loading, setLoading] = useState(true);

  // Supabase se spots lao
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

  // Agar App.jsx se reports aayi hain to wohi dikhao, warna purani wali
  const defaultSpots = [
    [
      "Main Bazaar, Khuiratta",
      "120m • Available",
      "2 min",
      "#DCFCE7",
      "#15803D",
      "Uzair",
    ],
    [
      "College Road, Khuiratta",
      "350m • Available",
      "8 min",
      "#DCFCE7",
      "#15803D",
      "Guest",
    ],
    [
      "Kotli Road, Khuiratta",
      "410m • Likely taken",
      "27 min",
      "#FEF3C7",
      "#92400E",
      "Guest",
    ],
    [
      "Hospital Road, Khuiratta",
      "480m • Available",
      "44 min",
      "#F1F5F9",
      "#475569",
      "Guest",
    ],
  ];

  // 1. Pehle reports (Report page se), 2. Phir Supabase wale, 3. Phir default
  let spots = defaultSpots;

  if (reports && reports.length > 0) {
    spots = reports.map((r) => {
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
      return [r.name, r.dist, r.time, bg, color, r.reporter_name || "Guest"];
    });
  } else if (dbSpots.length > 0) {
    spots = dbSpots.map((s) => {
      return [
        s.title || s.location,
        `${s.location} • ${s.price || "Free"}`,
        timeAgo(s.created_at),
        "#DCFCE7",
        "#15803D",
        s.reporter_name || "Guest",
      ];
    });
  }

  // Search filter - naam se bhi search hoga
  const filteredSpots = spots.filter(
    ([name, dist, time, bg, color, reporter]) =>
      (name + " " + (reporter || ""))
        .toLowerCase()
        .includes(search.toLowerCase()),
  );

  const openSpot = (index) => {
    const s = spots[index];
    onSelectSpot({ name: s[0], dist: s[1], time: s[2], reporter_name: s[5] });
    go("spot");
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
        {/* NAVBAR */}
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
          {/* LEFT SIDE */}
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
                onChange={(e) => setSearch(e.target.value)}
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
              {filteredSpots.map(
                ([name, dist, time, bg, color, reporter], index) => (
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
                    {/* YE NAYA HAI - BY NAME */}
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
                          openSpot(index);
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
                ),
              )}
            </div>
          </div>

          {/* RIGHT SIDE - KHUIRATTA CITY MAP */}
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

            <div
              onClick={() => setSelected(0)}
              style={{
                position: "absolute",
                top: "30%",
                left: "35%",
                background: selected === 0 ? "#2563EB" : "#16A34A",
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
            <div
              onClick={() => setSelected(1)}
              style={{
                position: "absolute",
                top: "55%",
                left: "60%",
                background: selected === 1 ? "#2563EB" : "#16A34A",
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
                cursor: "pointer",
                zIndex: 2,
              }}
            >
              P
            </div>
            <div
              onClick={() => setSelected(2)}
              style={{
                position: "absolute",
                top: "70%",
                left: "45%",
                background: selected === 2 ? "#2563EB" : "#D97706",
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
                cursor: "pointer",
                zIndex: 2,
              }}
            >
              P
            </div>
            <div
              onClick={() => setSelected(3)}
              style={{
                position: "absolute",
                top: "72%",
                left: "78%",
                background: selected === 3 ? "#2563EB" : "#64748B",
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
                cursor: "pointer",
                zIndex: 2,
              }}
            >
              P
            </div>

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
                {spots[selected] ? spots[selected][0] : ""}
              </b>
              <p
                style={{ fontSize: 9, color: "#64748B", margin: "2px 0 6px 0" }}
              >
                {spots[selected] ? spots[selected][1] : ""} • reported{" "}
                {spots[selected] ? spots[selected][2] : ""} ago
              </p>
              {/* MAP POPUP ME BHI NAAM */}
              <p
                style={{
                  fontSize: 9,
                  color: "#2563EB",
                  margin: "0 0 6px 0",
                  fontWeight: 600,
                }}
              >
                👤 by {spots[selected] ? spots[selected][5] : "Guest"}
              </p>
              <span
                onClick={() => openSpot(selected)}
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
