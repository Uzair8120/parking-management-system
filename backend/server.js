const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const app = express();
app.use(cors());
app.use(express.json());

const SECRET = "parking-secret-123";

// ---- Dummy Data ----
let users = [];
let slots = [
  { id: 1, name: "A1", status: "free", price: 100 },
  { id: 2, name: "A2", status: "free", price: 100 },
  { id: 3, name: "A3", status: "free", price: 150 },
  { id: 4, name: "A4", status: "free", price: 150 },
  { id: 5, name: "B1", status: "free", price: 200 },
  { id: 6, name: "B2", status: "free", price: 200 },
];
let bookings = [];

// ---- Register ----
app.post("/api/register", async (req, res) => {
  const { name, email, password } = req.body;
  if (users.find((u) => u.email === email)) {
    return res.json({ message: "Email pehle se hai" });
  }
  const hashed = await bcrypt.hash(password, 10);
  const user = { id: users.length + 1, name, email, password: hashed };
  users.push(user);
  res.json({ message: "Register ho gaya!" });
});

// ---- Login ----
app.post("/api/login", async (req, res) => {
  const { email, password } = req.body;
  const user = users.find((u) => u.email === email);
  if (!user) return res.json({ message: "User nahi mila" });
  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.json({ message: "Password ghalat hai" });
  const token = jwt.sign({ id: user.id, email: user.email }, SECRET);
  res.json({
    message: "Login ho gaya",
    token,
    user: { name: user.name, email: user.email },
  });
});

// ---- Sab Slots Dekho ----
app.get("/api/slots", (req, res) => {
  res.json(slots);
});

// ---- Booking Karo ----
app.post("/api/book", (req, res) => {
  const { slotId, email, vehicleNo } = req.body;
  const slot = slots.find((s) => s.id === slotId);
  if (!slot || slot.status !== "free") {
    return res.json({ message: "Slot available nahi hai" });
  }
  slot.status = "booked";
  const booking = {
    id: bookings.length + 1,
    slotId,
    slotName: slot.name,
    email,
    vehicleNo,
    time: new Date().toLocaleString(),
  };
  bookings.push(booking);
  res.json({ message: "Slot Book ho gaya!", booking });
});

// ---- Meri Bookings ----
app.get("/api/my-bookings/:email", (req, res) => {
  const my = bookings.filter((b) => b.email === req.params.email);
  res.json(my);
});

app.get("/", (req, res) => res.send("Parking Backend Chal Gaya!"));

app.listen(5000, () => console.log("Server 5000 par chal raha hai"));
