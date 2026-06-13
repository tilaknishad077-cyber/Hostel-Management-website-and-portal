const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

/* DATA */
let rooms = [
  { roomNumber: "101", capacity: 3, occupied: 2 },
  { roomNumber: "102", capacity: 2, occupied: 1 },
  { roomNumber: "103", capacity: 4, occupied: 3 }
];

let complaints = [];
let gatePass = [];

/* AI LOGIC */
function classify(text) {
  text = text.toLowerCase();

  if (text.includes("fan") || text.includes("light") || text.includes("electric")) {
    return { category: "Electrical", priority: "High 🚨" };
  }

  if (text.includes("water") || text.includes("tap") || text.includes("bathroom")) {
    return { category: "Plumbing", priority: "Medium ⚠️" };
  }

  if (text.includes("clean") || text.includes("dirty")) {
    return { category: "Cleaning", priority: "Low 🧹" };
  }

  if (text.includes("wifi") || text.includes("internet")) {
    return { category: "Network", priority: "High 🚨" };
  }

  return { category: "General", priority: "Low 🟢" };
}

/* ROUTES */
app.get("/", (req, res) => {
  res.send("🏠 Hostel Management System Running");
});

app.get("/rooms", (req, res) => {
  res.json(rooms);
});

app.post("/complaints", (req, res) => {
  const ai = classify(req.body.text);

  const data = {
    id: complaints.length + 1,
    text: req.body.text,
    category: ai.category,
    priority: ai.priority
  };

  complaints.push(data);
  res.json(data);
});

app.get("/complaints", (req, res) => {
  res.json(complaints);
});

app.post("/gatepass", (req, res) => {
  const data = {
    id: gatePass.length + 1,
    studentName: req.body.studentName,
    reason: req.body.reason,
    status: "Pending"
  };

  gatePass.push(data);
  res.json(data);
});

app.get("/gatepass", (req, res) => {
  res.json(gatePass);
});

app.get("/stats", (req, res) => {
  res.json({
    rooms: rooms.length,
    complaints: complaints.length,
    gatePass: gatePass.length
  });
});

app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});