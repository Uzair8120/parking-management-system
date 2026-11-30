import { useState } from "react";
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

  const [selectedSpot, setSelectedSpot] = useState({
    name: "Main Bazaar, Khuiratta",
    dist: "120m • Available",
    time: "2 min",
    reporter_name: "Uzair",
    lat: "33.3600",
    lng: "74.0270",
  });

  // FIXED: Har report me reporter_name + sahi Khuiratta lat/lng
  const [reports, setReports] = useState([
    {
      name: "Main Bazaar, Khuiratta",
      dist: "120m • Available",
      time: "2 min",
      lat: "33.3600",
      lng: "74.0270",
      status: "Available now",
      note: "",
      reporter_name: "Uzair",
    },
    {
      name: "College Road, Khuiratta",
      dist: "180m • Almost Full",
      time: "5 min",
      lat: "33.3610",
      lng: "74.0280",
      status: "Almost full",
      note: "",
      reporter_name: "Uzair",
    },
    {
      name: "Kotli Road, Khuiratta",
      dist: "240m • Available",
      time: "9 min",
      lat: "33.3620",
      lng: "74.0290",
      status: "Available now",
      note: "",
      reporter_name: "Uzair",
    },
    {
      name: "Hospital Road, Khuiratta",
      dist: "400m • Full",
      time: "12 min",
      lat: "33.3630",
      lng: "74.0300",
      status: "Full",
      note: "",
      reporter_name: "Uzair",
    },
  ]);

  const addReport = (newReport) => {
    setReports([newReport, ...reports]);
  };

  const go = (p) => {
    setPage(p);
    window.scrollTo(0, 0);
  };

  return (
    <div
      style={{
        background: "#EAF0F8",
        minHeight: "100vh",
        fontFamily: "Inter, sans-serif",
        padding: 16,
      }}
    >
      <div style={{ maxWidth: 1050, margin: "16px auto" }}>
        {page === "home" && <Home go={go} onSelectSpot={setSelectedSpot} />}
        {page === "how" && <How go={go} />}
        {page === "explore" && (
          <Explore go={go} onSelectSpot={setSelectedSpot} reports={reports} />
        )}
        {page === "spot" && <Spot go={go} spot={selectedSpot} />}
        {page === "signup" && <Signup go={go} />}
        {page === "login" && <Login go={go} />}
        {page === "report" && <Report go={go} onAdd={addReport} />}
        {page === "myreports" && <MyReports go={go} reports={reports} />}
        {page === "profile" && <Profile go={go} />}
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
