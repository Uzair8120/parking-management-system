function How({ go }) {
  return (
    <div style={{ fontFamily: "Inter, sans-serif" }}>
      {/* WHITE CARD - Figma jaisa */}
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
        {/* NAVBAR - Figma jaisa */}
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
            <span style={{ cursor: "pointer" }} onClick={() => go("explore")}>
              Explore
            </span>
            <span style={{ cursor: "pointer" }} onClick={() => go("report")}>
              Report a spot
            </span>
            <span
              style={{
                cursor: "pointer",
                background: "#EEF2FF",
                color: "#2563EB",
                padding: "5px 8px",
                borderRadius: 5,
                fontWeight: 700,
              }}
              onClick={() => go("how")}
            >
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

        {/* INNER GREY AREA - Figma jaisa */}
        <div
          style={{
            background: "#F1F5F9",
            borderRadius: 14,
            padding: "22px 22px 14px 22px",
            marginTop: 16,
          }}
        >
          {/* TITLE */}
          <div style={{ textAlign: "center" }}>
            <h1
              style={{
                fontSize: 24,
                fontWeight: 800,
                color: "#0F172A",
                margin: 0,
              }}
            >
              How ParkingSpotter works
            </h1>
            <p style={{ fontSize: 11, color: "#64748B", margin: "5px 0 0 0" }}>
              Three steps, no hardware, no reservations.
            </p>
          </div>

          {/* 3 CARDS - Figma jaisi */}
          <div style={{ display: "flex", gap: 12, marginTop: 18 }}>
            {[
              [
                "🔍",
                "01",
                "Look",
                "Open the map. Allow location, or choose any area by name.",
              ],
              [
                "🕐",
                "02",
                "Check the age",
                "Each report shows when it was made. Green is fresh, grey is old.",
              ],
              [
                "📍",
                "03",
                "Report",
                "Tap the map to mark an open space. Others see it live.",
              ],
            ].map(([icon, num, t, d]) => (
              <div
                key={t}
                style={{
                  flex: 1,
                  background: "#FFF7ED",
                  borderRadius: 10,
                  padding: "14px 14px",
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
                    style={{
                      background: "#DBEAFE",
                      width: 26,
                      height: 26,
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 12,
                    }}
                  >
                    {icon}
                  </span>
                  <b style={{ fontSize: 12, color: "#94A3B8" }}>{num}</b>
                </div>
                <b
                  style={{
                    fontSize: 13,
                    display: "block",
                    margin: "10px 0 4px 0",
                    color: "#0F172A",
                  }}
                >
                  {t}
                </b>
                <p
                  style={{
                    fontSize: 10.5,
                    color: "#64748B",
                    lineHeight: "1.6",
                    margin: 0,
                  }}
                >
                  {d}
                </p>
              </div>
            ))}
          </div>

          {/* GOOD TO KNOW - Figma jaisa */}
          <div
            style={{
              background: "#fff",
              borderRadius: 10,
              padding: "14px 16px",
              marginTop: 12,
            }}
          >
            <b style={{ fontSize: 13, color: "#0F172A" }}>Good to know</b>
            <p
              style={{
                fontSize: 10.5,
                color: "#64748B",
                lineHeight: "1.8",
                margin: "6px 0 0 0",
              }}
            >
              • Reports show possible availability. Nothing is reserved or
              guaranteed.
              <br />
              • Flag a report that looks wrong, duplicate or abusive. Moderators
              review it.
              <br />
              • Browsing needs no account. Sign in to manage your own reports.
              <br />• Location is used only with your permission. You can always
              type an area manually.
            </p>
          </div>

          {/* BUTTON - Figma jaisa */}
          <div style={{ textAlign: "center", marginTop: 16 }}>
            <button
              onClick={() => go("explore")}
              style={{
                background: "#2563EB",
                color: "#fff",
                border: "none",
                padding: "8px 16px",
                borderRadius: 6,
                fontWeight: 700,
                fontSize: 11,
                cursor: "pointer",
              }}
            >
              → Explore the map
            </button>
          </div>

          <p
            style={{
              fontSize: 8.5,
              color: "#94A3B8",
              textAlign: "center",
              margin: "10px 0 0 0",
            }}
          >
            ParkingSpotter helps you spot possible availability only. Spots are
            not reserved or guaranteed to stay free.
          </p>
        </div>

        {/* FOOTER - Figma wala - Isko rehna hai */}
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
            GET ORIENTED →
          </span>
        </div>
      </div>
    </div>
  );
}

export default How;
