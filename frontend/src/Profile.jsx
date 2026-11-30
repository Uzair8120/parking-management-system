import { useState, useEffect } from "react";
import { supabase } from "./supabase";

function Profile({ go }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ total: 0, active: 0, flagged: 0 });
  const [memberSince, setMemberSince] = useState("2026");

  // 1. Login user ka asli data lao + uski reports gino
  useEffect(() => {
    async function loadProfile() {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        setLoading(false);
        return;
      }

      setEmail(user.email || "");
      // Naam: pehle metadata se, warna email se
      setName(
        user.user_metadata?.full_name ||
          user.user_metadata?.name ||
          user.email?.split("@")[0] ||
          "User",
      );
      if (user.created_at) {
        setMemberSince(new Date(user.created_at).getFullYear().toString());
      }

      // Contribution - parking_spots se real count
      const { data: spots } = await supabase.from("parking_spots").select("*");
      if (spots) {
        setStats({
          total: spots.length,
          active: spots.filter((s) => s.status !== "Full").length,
          flagged: 0, // abhi flags ka column nahi hai, isliye 0
        });
      }
      setLoading(false);
    }
    loadProfile();
  }, []);

  const handleSave = async () => {
    const { error } = await supabase.auth.updateUser({
      data: { full_name: name, name: name },
    });
    if (error) alert("Error: " + error.message);
    else alert(`Saved! Name: ${name}`);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    go("login");
  };

  if (loading)
    return (
      <p style={{ textAlign: "center", padding: 40 }}>Loading profile...</p>
    );

  const initials = name
    ? name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "U";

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
              {initials[0] || "U"}
            </span>
            <span style={{ fontSize: 10, fontWeight: 600 }}>{name} ▼</span>
          </div>
        </div>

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

        <div style={{ textAlign: "left", marginBottom: 14 }}>
          <h2 style={{ fontSize: 17, fontWeight: 800, margin: "0 0 2px 0" }}>
            Profile
          </h2>
          <p style={{ fontSize: 10, color: "#64748B", margin: 0 }}>
            Your details and contribution to the community.
          </p>
        </div>

        <div style={{ display: "flex", gap: 14 }}>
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
              {initials}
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
              Member since {memberSince}
            </p>
          </div>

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
                  disabled
                  style={{
                    width: "100%",
                    padding: "8px 10px",
                    border: "1px solid #E2E8F0",
                    borderRadius: 6,
                    fontSize: 11,
                    marginTop: 4,
                    outline: "none",
                    background: "#F8FAFC",
                    color: "#64748B",
                  }}
                />
                <p
                  style={{ fontSize: 8, color: "#94A3B8", margin: "4px 0 0 0" }}
                >
                  Email cannot be changed from here
                </p>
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
              <b style={{ fontSize: 20, color: "#2563EB" }}>{stats.total}</b>
              <p style={{ fontSize: 9, color: "#64748B", margin: "2px 0 0 0" }}>
                Reports submitted
              </p>
            </div>
            <div style={{ flex: 1, textAlign: "left" }}>
              <b style={{ fontSize: 20, color: "#2563EB" }}>{stats.active}</b>
              <p style={{ fontSize: 9, color: "#64748B", margin: "2px 0 0 0" }}>
                Active now
              </p>
            </div>
            <div style={{ flex: 1, textAlign: "left" }}>
              <b style={{ fontSize: 20, color: "#2563EB" }}>{stats.flagged}</b>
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
