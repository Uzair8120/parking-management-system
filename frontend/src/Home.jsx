import { useState, useEffect } from "react";
import { supabase } from "./supabase";

function Home({ go, onSelectSpot }) {
  const [dbSpots, setDbSpots] = useState([]);
  const [loading, setLoading] = useState(true);

  // Supabase se LIVE spots
  useEffect(() => {
    const fetchSpots = async () => {
      const { data, error } = await supabase
        .from("parking_spots")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(3);
      if (!error && data) setDbSpots(data);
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

  // Default jab DB khali ho
  const defaultSpots = [
    {
      title: "Main Bazaar, Khuiratta",
      location: "Main Bazaar, Khuiratta",
      reporter_name: "Uzair",
      created_at: new Date().toISOString(),
      lat: "33.3600",
      lng: "74.0270",
    },
    {
      title: "College Road, Khuiratta",
      location: "College Road, Khuiratta",
      reporter_name: "Uzair",
      created_at: new Date().toISOString(),
      lat: "33.3610",
      lng: "74.0280",
    },
    {
      title: "Kotli Road, Khuiratta",
      location: "Kotli Road, Khuiratta",
      reporter_name: "Guest",
      created_at: new Date().toISOString(),
      lat: "33.3620",
      lng: "74.0290",
    },
  ];

  const spots = dbSpots.length > 0 ? dbSpots : defaultSpots;
  const topSpot = spots[0];

  const openSpot = (s) => {
    if (!onSelectSpot) {
      go("explore");
      return;
    }
    onSelectSpot({
      name: s.title || s.location,
      dist: `${s.location} • Free`,
      time: timeAgo(s.created_at),
      reporter_name: s.reporter_name || "Guest",
      lat: s.lat || "33.3600",
      lng: s.lng || "74.0270",
    });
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
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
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
              gap: 20,
              fontSize: 10,
              color: "#94A3B8",
              alignItems: "center",
            }}
          >
            <span style={{ cursor: "pointer" }} onClick={() => go("explore")}>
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

        {/* HERO */}
        <div
          style={{
            background: "#FFF7ED",
            borderRadius: 14,
            padding: "24px 24px",
            display: "flex",
            gap: 20,
            marginTop: 16,
            alignItems: "center",
          }}
        >
          <div style={{ flex: 1 }}>
            <span
              style={{
                fontSize: 8,
                letterSpacing: 1.2,
                fontWeight: 800,
                color: "#4F46E5",
              }}
            >
              • COMMUNITY-POWERED PARKING
            </span>
            <h1
              style={{
                fontSize: 28,
                lineHeight: "1.2",
                fontWeight: 800,
                color: "#0F172A",
                margin: "10px 0",
              }}
            >
              Find a spot before
              <br />
              <span style={{ color: "#1D4ED8" }}>you circle the block.</span>
            </h1>
            <p
              style={{
                fontSize: 11,
                color: "#64748B",
                lineHeight: "1.6",
                maxWidth: 320,
              }}
            >
              Drivers report open parking as they see it. You see what was
              reported near you, and exactly how old each report is.
            </p>
            <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
              <button
                onClick={() => go("explore")}
                style={{
                  background: "#2563EB",
                  color: "#fff",
                  border: "none",
                  padding: "8px 14px",
                  borderRadius: 6,
                  fontWeight: 700,
                  fontSize: 11,
                  cursor: "pointer",
                }}
              >
                Explore the map
              </button>
              <button
                onClick={() => go("report")}
                style={{
                  background: "#fff",
                  border: "1px solid #E2E8F0",
                  padding: "8px 14px",
                  borderRadius: 6,
                  fontWeight: 600,
                  fontSize: 11,
                  cursor: "pointer",
                }}
              >
                + Report a spot
              </button>
            </div>
            <p style={{ fontSize: 10, color: "#94A3B8", marginTop: 8 }}>
              ✓ Browse freely. No account needed.
            </p>
          </div>

          {/* RIGHT - LIVE MAP CARD */}
          <div
            style={{
              flex: 1.1,
              borderRadius: 10,
              height: 195,
              position: "relative",
              overflow: "hidden",
              background: "#EAF0F2",
              border: "1px solid #E2E8F0",
            }}
          >
            <iframe
              title="map"
              src={`https://www.google.com/maps?q=${topSpot.lat || "33.3600"},${topSpot.lng || "74.0270"}&z=14&output=embed`}
              style={{
                width: "100%",
                height: "100%",
                border: 0,
                filter: "grayscale(0.2) contrast(0.95)",
              }}
              loading="lazy"
            />
            <div
              onClick={() => openSpot(topSpot)}
              style={{
                position: "absolute",
                left: 10,
                bottom: 10,
                right: 10,
                background: "#fff",
                borderRadius: 8,
                padding: "8px 10px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                cursor: "pointer",
              }}
            >
              <div>
                <b style={{ fontSize: 11 }}>
                  {loading
                    ? "Loading live spot..."
                    : `Open - ${topSpot.title || topSpot.location}`}
                </b>
                <p
                  style={{
                    fontSize: 10,
                    color: "#94A3B8",
                    margin: "2px 0 0 0",
                  }}
                >
                  Reported {timeAgo(topSpot.created_at)} ago • 👤 by{" "}
                  {topSpot.reporter_name || "Guest"}
                </p>
              </div>
              <span
                style={{
                  background: "#DCFCE7",
                  color: "#15803D",
                  fontSize: 9,
                  fontWeight: 700,
                  padding: "3px 8px",
                  borderRadius: 20,
                }}
              >
                • Fresh
              </span>
            </div>
          </div>
        </div>

        {/* 3 BOXES */}
        <div style={{ display: "flex", gap: 12, marginTop: 14 }}>
          {[
            [
              "◉",
              "Live updates",
              "New reports appear on your map as drivers submit.",
            ],
            [
              "◉",
              "Freshness you can see",
              "Green, amber, grey — 20 reports, very visible.",
            ],
            [
              "◉",
              "Community flagged",
              "Wrong or duplicate reports are reviewed by moderators.",
            ],
          ].map(([icon, t, d]) => (
            <div
              key={t}
              style={{
                flex: 1,
                background: "#F8FAFC",
                border: "1px solid #F1F5F9",
                padding: "12px 14px",
                borderRadius: 10,
              }}
            >
              <span style={{ color: "#2563EB", fontSize: 12 }}>{icon}</span>
              <b
                style={{
                  fontSize: 11,
                  display: "block",
                  margin: "4px 0 2px 0",
                }}
              >
                {t}
              </b>
              <p
                style={{
                  fontSize: 10.5,
                  color: "#64748B",
                  lineHeight: "1.5",
                  margin: 0,
                }}
              >
                {d}
              </p>
            </div>
          ))}
        </div>

        {/* LIVE SPOTS LIST - NAYA */}
        <div style={{ marginTop: 16 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <b style={{ fontSize: 13, color: "#0F172A" }}>
              🔴 Live near Khuiratta {loading ? "" : `• ${spots.length}`}
            </b>
            <span
              onClick={() => go("explore")}
              style={{
                fontSize: 10,
                color: "#2563EB",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              See all →
            </span>
          </div>
          <div style={{ display: "flex", gap: 12, marginTop: 10 }}>
            {spots.map((s, i) => (
              <div
                key={i}
                onClick={() => openSpot(s)}
                style={{
                  flex: 1,
                  border: "1px solid #E2E8F0",
                  borderRadius: 10,
                  padding: "10px 12px",
                  cursor: "pointer",
                  background: "#fff",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <b style={{ fontSize: 11, color: "#0F172A" }}>
                    {s.title || s.location}
                  </b>
                  <span
                    style={{
                      background: "#DCFCE7",
                      color: "#15803D",
                      fontSize: 8,
                      fontWeight: 800,
                      padding: "3px 7px",
                      borderRadius: 20,
                    }}
                  >
                    ● {timeAgo(s.created_at)}
                  </span>
                </div>
                <p
                  style={{
                    fontSize: 10,
                    color: "#64748B",
                    margin: "4px 0 0 0",
                  }}
                >
                  {s.location} • Free
                </p>
                <p
                  style={{
                    fontSize: 9,
                    color: "#2563EB",
                    margin: "4px 0 0 0",
                    fontWeight: 600,
                  }}
                >
                  👤 by {s.reporter_name || "Guest"}
                </p>
                <p
                  style={{
                    fontSize: 10,
                    color: "#2563EB",
                    fontWeight: 700,
                    margin: "6px 0 0 0",
                  }}
                >
                  View details →
                </p>
              </div>
            ))}
          </div>
        </div>

        <p
          style={{
            fontSize: 9,
            color: "#94A3B8",
            textAlign: "center",
            margin: "12px 0 0 0",
          }}
        >
          ParkingSpotter helps you spot possible availability only. Spots are
          not reserved or guaranteed to stay free.
        </p>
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
            START HERE →
          </span>
        </div>
      </div>
    </div>
  );
}
export default Home;
