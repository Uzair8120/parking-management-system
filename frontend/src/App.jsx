import { useState, useEffect } from "react";
import Home from "./Home";
import How from "./How";
import Explore from "./Explore";
import Spot from "./Spot";
import Signup from "./Signup";
import Login from "./Login";
import Report from "./Report";
import MyReports from "./MyReports";
import Profile from "./Profile";
import Admin from "./Admin";
import Moderation from "./Moderation";
import EmptyStates from "./EmptyStates.jsx";
import SystemStates from "./SystemStates.jsx";

function App() {
  const [page, setPage] = useState("home");

  // JO LOGIN KAREGA USKA NAAM YAHAN AAYEGA
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("parking_user") || "null");
    } catch {
      return null;
    }
  });

  const [selectedSpot, setSelectedSpot] = useState({
    name: "Main Bazaar, Khuiratta",
    dist: "120m • Available",
    time: "2 min",
    reporter_name: "Guest",
    lat: "33.3600",
    lng: "74.0270",
  });

  const [reports, setReports] = useState([]);

  // Login hote hi user save karo
  const handleLogin = (loggedUser) => {
    setUser(loggedUser);
    localStorage.setItem("parking_user", JSON.stringify(loggedUser));
    setPage("home");
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("parking_user");
    setPage("home");
  };

  const addReport = (newReport) => {
    // Report me login wale ka naam laga do
    const withName = {
      ...newReport,
      reporter_name:
        user?.name ||
        user?.email?.split("@")[0] ||
        newReport.reporter_name ||
        "Guest",
    };
    setReports([withName, ...reports]);
  };

  const go = (p) => {
    setPage(p);
    window.scrollTo(0, 0);
  };

  const userName = user?.name || user?.email?.split("@")[0] || "Guest";

  return (
    <div
      style={{
        background: "#EAF0F8",
        minHeight: "100vh",
        fontFamily: "Inter, sans-serif",
        padding: 16,
      }}
    >
      {/* OOPER LOGIN WALA NAME */}
      <div
        style={{
          maxWidth: 1050,
          margin: "0 auto 8px auto",
          display: "flex",
          justifyContent: "flex-end",
          gap: 8,
          alignItems: "center",
        }}
      >
        {user ? (
          <>
            <span style={{ fontSize: 11, fontWeight: 700 }}>👤 {userName}</span>
            <button
              onClick={() => go("profile")}
              style={{
                background: "#fff",
                border: "1px solid #E2E8F0",
                padding: "5px 10px",
                borderRadius: 20,
                fontSize: 11,
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Profile
            </button>
            <button
              onClick={handleLogout}
              style={{
                background: "#FEF2F2",
                color: "#DC2626",
                border: "1px solid #FECACA",
                padding: "5px 10px",
                borderRadius: 20,
                fontSize: 11,
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => go("login")}
              style={{
                background: "#fff",
                border: "1px solid #E2E8F0",
                padding: "5px 10px",
                borderRadius: 20,
                fontSize: 11,
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Log in
            </button>
            <button
              onClick={() => go("signup")}
              style={{
                background: "#2563EB",
                color: "#fff",
                border: "none",
                padding: "5px 10px",
                borderRadius: 20,
                fontSize: 11,
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Sign up
            </button>
          </>
        )}
      </div>

      <div style={{ maxWidth: 1050, margin: "16px auto" }}>
        {page === "home" && (
          <Home go={go} onSelectSpot={setSelectedSpot} user={user} />
        )}
        {page === "how" && <How go={go} />}
        {page === "explore" && (
          <Explore
            go={go}
            onSelectSpot={setSelectedSpot}
            reports={reports}
            user={user}
          />
        )}
        {page === "spot" && <Spot go={go} spot={selectedSpot} />}
        {page === "signup" && <Signup go={go} onLogin={handleLogin} />}
        {page === "login" && <Login go={go} onLogin={handleLogin} />}
        {page === "report" && <Report go={go} onAdd={addReport} user={user} />}
        {page === "myreports" && (
          <MyReports go={go} reports={reports} user={user} />
        )}
        {page === "profile" && (
          <Profile go={go} user={user} onLogout={handleLogout} />
        )}
        {page === "admin" && <Admin go={go} />}
        {page === "moderation" && <Moderation go={go} />}
        {page === "empty" && <EmptyStates go={go} />}
        {page === "system" && <SystemStates go={go} />}
      </div>

      <div
        style={{
          maxWidth: 1050,
          margin: "auto",
          display: "flex",
          flexWrap: "wrap",
          gap: 8,
          justifyContent: "center",
        }}
      >
        {[
          ["home", "01 / Home"],
          ["how", "02 / How it works"],
          ["explore", "03 / Explore"],
          ["spot", "04 / Spot"],
          ["signup", "05 / Create account"],
          ["login", "06 / Log in"],
          ["report", "07 / Report"],
          ["myreports", "08 / My reports"],
          ["profile", "09 / Profile"],
          ["admin", "10 / Admin"],
          ["moderation", "11 / Moderation"],
          ["empty", "12 / Empty states"],
          ["system", "13 / System states"],
        ].map(([k, l]) => (
          <button
            key={k}
            onClick={() => go(k)}
            style={{
              background: page === k ? "#0a1931" : "#fff",
              color: page === k ? "#fff" : "#334155",
              border: "none",
              padding: "7px 12px",
              borderRadius: 20,
              fontSize: 11,
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            {l}
          </button>
        ))}
      </div>
    </div>
  );
}
export default App;
