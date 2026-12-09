import { useState, useEffect } from "react";
import { supabase } from "./supabase";

function Spot({ go, spot, user }) {
  const [flagged, setFlagged] = useState(false);
  const [showFlagMsg, setShowFlagMsg] = useState(false);

  // --- SUPABASE BOOKING SYSTEM - 10 SPACES ---
  const [selectedSpace, setSelectedSpace] = useState(null);
  const [duration, setDuration] = useState(1);
  const [bookings, setBookings] = useState({});
  const [now, setNow] = useState(Date.now());

  const spotName = spot?.name || "Main Bazar, Khuiratta";
  const userName = user?.name || user?.email?.split("@")[0] || "Guest";

  // 1. Supabase se booking lao - is jagah ki
  const fetchBookings = async () => {
    const { data } = await supabase
      .from("parking_bookings")
      .select("*")
      .eq("spot_name", spotName)
      .eq("status", "booked");

    if (data) {
      const map = {};
      data.forEach((b) => {
        // Agar time khatam to ignore
        if (new Date(b.end_time).getTime() > Date.now()) {
          map[b.space_no] = {
            endTime: new Date(b.end_time).getTime(),
            user_name: b.user_name,
            id: b.id,
          };
        }
      });
      setBookings(map);
    }
  };

  useEffect(() => {
    fetchBookings();
    setSelectedSpace(null);
  }, [spotName]);

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 10000);
    return () => clearInterval(timer);
  }, []);

  // Har 10 sec me refresh - taake doosre ki booking nazar aaye
  useEffect(() => {
    const timer = setInterval(fetchBookings, 10000);
    return () => clearInterval(timer);
  }, [spotName]);

  // Time khatam hone pe auto khali - Supabase se bhi delete
  useEffect(() => {
    Object.keys(bookings).forEach(async (key) => {
      if (now >= bookings[key].endTime) {
        await supabase
          .from("parking_bookings")
          .update({ status: "expired" })
          .eq("id", bookings[key].id);
      }
    });
  }, [now]);

  const spaces = Array.from({ length: 10 }, (_, i) => `A${i + 1}`);

  // 2. BOOK - Supabase me save
  const handleBook = async () => {
    if (!selectedSpace) {
      alert("Pehle koi ek space select karo - jaise A1");
      return;
    }
    if (bookings[selectedSpace]) {
      alert("Ye space pehle se booked hai");
      return;
    }
    const endTime = new Date(
      Date.now() + duration * 60 * 60 * 1000,
    ).toISOString();
    const { data, error } = await supabase
      .from("parking_bookings")
      .insert([
        {
          spot_name: spotName,
          space_no: selectedSpace,
          user_name: userName,
          duration_hours: duration,
          end_time: endTime,
          status: "booked",
        },
      ])
      .select()
      .single();

    if (!error && data) {
      fetchBookings();
      alert(`${selectedSpace} Book ho gaya - ${duration} ghante ke liye`);
    } else {
      alert("Book nahi hua, dobara try karo");
    }
  };

  // 3. +1 HOUR BARHAO - Supabase me update
  const handleExtend = async (spaceNo) => {
    const old = bookings[spaceNo];
    if (!old) return;
    const newEnd = new Date(old.endTime + 60 * 60 * 1000).toISOString();
    await supabase
      .from("parking_bookings")
      .update({ end_time: newEnd })
      .eq("id", old.id);
    fetchBookings();
  };

  // 4. CHECKOUT - Supabase se khali
  const handleCheckout = async (spaceNo) => {
    const old = bookings[spaceNo];
    if (!old) return;
    await supabase
      .from("parking_bookings")
      .update({ status: "checked_out" })
      .eq("id", old.id);
    fetchBookings();
    setSelectedSpace(null);
  };

  const getRemaining = (endTime) => {
    const diff = endTime - now;
    if (diff <= 0) return "Khatam";
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    return `${h}h ${m}m baaki`;
  };

  const bookedCount = Object.keys(bookings).length;
  const freeCount = 10 - bookedCount;

  const lat = spot && spot.lat ? spot.lat : "33.3600";
  const lng = spot && spot.lng ? spot.lng : "74.0270";
  const reporter = spot && spot.reporter_name ? spot.reporter_name : userName;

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
              {spot ? spot.name : "Main Bazar, Khuiratta"}
            </h1>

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

        {/* ===== 10 SPACES + SUPABASE BOOKING ===== */}
        <div
          style={{
            marginTop: 18,
            borderTop: "1px solid #F1F5F9",
            paddingTop: 14,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <b style={{ fontSize: 14, color: "#0F172A" }}>
              Parking Spaces - 10 Spaces
            </b>
            <span style={{ fontSize: 10, color: "#64748B" }}>
              <span style={{ color: "#15803D", fontWeight: 700 }}>
                {freeCount} Khali
              </span>{" "}
              •{" "}
              <span style={{ color: "#DC2626", fontWeight: 700 }}>
                {bookedCount} Booked
              </span>
            </span>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(5, 1fr)",
              gap: 8,
              marginTop: 12,
            }}
          >
            {spaces.map((s) => {
              const isBooked = !!bookings[s];
              const isSelected = selectedSpace === s;
              return (
                <div
                  key={s}
                  onClick={() => {
                    if (!isBooked) setSelectedSpace(s);
                  }}
                  style={{
                    border: isSelected
                      ? "2px solid #2563EB"
                      : isBooked
                        ? "1px solid #FECACA"
                        : "1px solid #E2E8F0",
                    background: isBooked
                      ? "#FEF2F2"
                      : isSelected
                        ? "#EFF6FF"
                        : "#fff",
                    borderRadius: 8,
                    padding: "10px 6px",
                    textAlign: "center",
                    cursor: isBooked ? "not-allowed" : "pointer",
                  }}
                >
                  <b style={{ fontSize: 13, color: "#0F172A" }}>{s}</b>
                  <p
                    style={{
                      fontSize: 9,
                      margin: "3px 0 0 0",
                      color: isBooked ? "#DC2626" : "#15803D",
                      fontWeight: 700,
                    }}
                  >
                    {isBooked ? "● Booked" : "● Khali"}
                  </p>
                  {isBooked && (
                    <>
                      <p
                        style={{
                          fontSize: 8,
                          color: "#64748B",
                          margin: "3px 0 0 0",
                        }}
                      >
                        {getRemaining(bookings[s].endTime)}
                      </p>
                      <p
                        style={{
                          fontSize: 8,
                          color: "#2563EB",
                          margin: "2px 0 0 0",
                          fontWeight: 700,
                        }}
                      >
                        by {bookings[s].user_name}
                      </p>
                    </>
                  )}
                </div>
              );
            })}
          </div>

          <div style={{ marginTop: 14 }}>
            <b style={{ fontSize: 11, color: "#0F172A" }}>
              Kitni der ke liye book karna hai?
            </b>
            <div
              style={{
                display: "flex",
                gap: 6,
                marginTop: 8,
                flexWrap: "wrap",
              }}
            >
              {[1, 2, 3, 4, 5].map((h) => (
                <span
                  key={h}
                  onClick={() => setDuration(h)}
                  style={{
                    background: duration === h ? "#2563EB" : "#F1F5F9",
                    color: duration === h ? "#fff" : "#334155",
                    fontSize: 11,
                    fontWeight: 700,
                    padding: "7px 14px",
                    borderRadius: 6,
                    cursor: "pointer",
                  }}
                >
                  {h} Hour{h > 1 ? "s" : ""}
                  {h === 1 ? " ★" : ""}
                </span>
              ))}
            </div>
            <p style={{ fontSize: 10, color: "#64748B", margin: "6px 0 0 0" }}>
              {selectedSpace
                ? `Tumne ${selectedSpace} select kiya hai - ${duration} ghante ke liye - ${userName} ke naam se`
                : "Pehle upar se koi ek khali space select karo"}
            </p>
          </div>

          <div
            style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap" }}
          >
            <button
              onClick={handleBook}
              style={{
                flex: 1,
                background: "#2563EB",
                color: "#fff",
                border: "none",
                padding: "11px",
                borderRadius: 8,
                fontWeight: 700,
                fontSize: 12,
                cursor: "pointer",
              }}
            >
              Book {selectedSpace ? selectedSpace : ""} - {duration} Hour ke
              liye
            </button>
            {selectedSpace && bookings[selectedSpace] && (
              <>
                <button
                  onClick={() => handleExtend(selectedSpace)}
                  style={{
                    flex: 1,
                    background: "#FEF3C7",
                    color: "#92400E",
                    border: "1px solid #FDE68A",
                    padding: "11px",
                    borderRadius: 8,
                    fontWeight: 700,
                    fontSize: 12,
                    cursor: "pointer",
                  }}
                >
                  + 1 Hour Barhao
                </button>
                <button
                  onClick={() => handleCheckout(selectedSpace)}
                  style={{
                    flex: 1,
                    background: "#fff",
                    color: "#DC2626",
                    border: "1px solid #FECACA",
                    padding: "11px",
                    borderRadius: 8,
                    fontWeight: 700,
                    fontSize: 12,
                    cursor: "pointer",
                  }}
                >
                  Checkout - Gaadi Nikal Li
                </button>
              </>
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
