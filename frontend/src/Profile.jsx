import { useState } from "react";

function Profile({ go }) {
  const [name, setName] = useState("Uzair Tufail");
  const [email, setEmail] = useState("uzaittufail@example.com");

  const handleSave = () => {
    alert(`Saved! Name: ${name}, Email: ${email}`);
  };

  const handleLogout = () => {
    alert("Logged out! Backend me yahan logout hoga.");
    go("login");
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
        {/* TOP BAR - MEHAK KHATAM, Uzair LAGA DIYA */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 16,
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
              onClick={() => go("report")}
              style={{ fontSize: 10, color: "#64748B", cursor: "pointer" }}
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
              U
            </span>
            <span style={{ fontSize: 10, fontWeight: 600 }}>Uzair ▼</span>
          </div>
        </div>

        {/* TABS */}
        <div
          style={{
            display: "flex",
            gap: 16,
            borderBottom: "1px solid #F1F5F9",
            paddingBottom: 6,
            marginBottom: 14,
          }}
        >
          <span
            onClick={() => go("myreports")}
            style={{
              fontSize: 10,
              color: "#64748B",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            My reports
          </span>
          <span
            style={{
              fontSize: 10,
              color: "#2563EB",
              fontWeight: 700,
              borderBottom: "2px solid #2563EB",
              paddingBottom: 6,
            }}
          >
            Profile
          </span>
        </div>

        {/* HEADER */}
        <div style={{ textAlign: "left", marginBottom: 14 }}>
          <h2 style={{ fontSize: 17, fontWeight: 800, margin: "0 0 2px 0" }}>
            Profile
          </h2>
          <p style={{ fontSize: 10, color: "#64748B", margin: 0 }}>
            Your details and contribution to the community.
          </p>
        </div>

        {/* MAIN - 2 BOX */}
        <div style={{ display: "flex", gap: 14 }}>
          {/* LEFT - PHOTO BOX */}
          <div
            style={{
              width: 200,
              background: "#F8FAFC",
              border: "1px solid #F1F5F9",
              borderRadius: 10,
              padding: "18px 12px",
              textAlign: "center",
            }}
          >
            <div
              style={{
                background: "#DBEAFE",
                color: "#2563EB",
                width: 52,
                height: 52,
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 14,
                fontWeight: 800,
                margin: "0 auto",
              }}
            >
              UT
            </div>
            <b style={{ fontSize: 12, display: "block", marginTop: 8 }}>
              {name}
            </b>
            <span
              style={{
                fontSize: 8,
                background: "#EFF6FF",
                color: "#2563EB",
                padding: "3px 8px",
                borderRadius: 20,
                fontWeight: 700,
                display: "inline-block",
                marginTop: 6,
              }}
            >
              ● Contributor
            </span>
            <p style={{ fontSize: 8, color: "#94A3B8", marginTop: 10 }}>
              Member since 2026
            </p>
          </div>

          {/* RIGHT - ACCOUNT DETAILS */}
          <div
            style={{
              flex: 1,
              border: "1px solid #F1F5F9",
              borderRadius: 10,
              padding: "16px",
            }}
          >
            <b style={{ fontSize: 12 }}>Account details</b>
            <p
              style={{ fontSize: 9, color: "#64748B", margin: "2px 0 12px 0" }}
            >
              Manage how you appear to the community.
            </p>
            <div style={{ display: "flex", gap: 12 }}>
              <div style={{ flex: 1, textAlign: "left" }}>
                <label
                  style={{ fontSize: 9, fontWeight: 700, color: "#334155" }}
                >
                  Display name
                </label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "8px 10px",
                    border: "1px solid #E2E8F0",
                    borderRadius: 6,
                    fontSize: 11,
                    marginTop: 4,
                    outline: "none",
                  }}
                />
              </div>
              <div style={{ flex: 1, textAlign: "left" }}>
                <label
                  style={{ fontSize: 9, fontWeight: 700, color: "#334155" }}
                >
                  Email
                </label>
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "8px 10px",
                    border: "1px solid #E2E8F0",
                    borderRadius: 6,
                    fontSize: 11,
                    marginTop: 4,
                    outline: "none",
                  }}
                />
              </div>
            </div>
            <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
              <button
                onClick={handleSave}
                style={{
                  background: "#2563EB",
                  color: "#fff",
                  border: "none",
                  padding: "7px 14px",
                  borderRadius: 6,
                  fontWeight: 700,
                  fontSize: 10,
                  cursor: "pointer",
                }}
              >
                Save changes
              </button>
              <button
                onClick={handleLogout}
                style={{
                  background: "#fff",
                  border: "1px solid #E2E8F0",
                  padding: "7px 14px",
                  borderRadius: 6,
                  fontWeight: 600,
                  fontSize: 10,
                  cursor: "pointer",
                }}
              >
                ↩ Log out
              </button>
            </div>
          </div>
        </div>

        {/* CONTRIBUTION - PIC WALE NUMBERS */}
        <div
          style={{
            border: "1px solid #F1F5F9",
            borderRadius: 10,
            padding: "16px",
            marginTop: 14,
          }}
        >
          <b style={{ fontSize: 12 }}>Your contribution</b>
          <div style={{ display: "flex", gap: 20, marginTop: 12 }}>
            <div style={{ flex: 1, textAlign: "left" }}>
              <b style={{ fontSize: 20, color: "#2563EB" }}>12</b>
              <p style={{ fontSize: 9, color: "#64748B", margin: "2px 0 0 0" }}>
                Reports submitted
              </p>
            </div>
            <div style={{ flex: 1, textAlign: "left" }}>
              <b style={{ fontSize: 20, color: "#2563EB" }}>4</b>
              <p style={{ fontSize: 9, color: "#64748B", margin: "2px 0 0 0" }}>
                Active now
              </p>
            </div>
            <div style={{ flex: 1, textAlign: "left" }}>
              <b style={{ fontSize: 20, color: "#2563EB" }}>1</b>
              <p style={{ fontSize: 9, color: "#64748B", margin: "2px 0 0 0" }}>
                Flagged
              </p>
            </div>
          </div>
        </div>

        <p
          style={{
            fontSize: 8,
            color: "#94A3B8",
            textAlign: "center",
            margin: "14px 0 4px 0",
          }}
        >
          ParkingSpotter reports show community availability only. Spots are not
          reserved or guaranteed. Local rules apply.
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: 10,
            paddingTop: 10,
            borderTop: "1px solid #F1F5F9",
          }}
        >
          <b style={{ fontSize: 11 }}></b>
          <span style={{ fontSize: 10, color: "#64748B", letterSpacing: 1 }}>
            ACCOUNT
          </span>
        </div>
      </div>
    </div>
  );
}

export default Profile;
