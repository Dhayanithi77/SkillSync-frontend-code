const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const Medicine = require("./models/Medicine");
// 🔗 NEW: Route import (ADD THIS ONLY)
const doctorRoutes = require("./routes/doctorRoutes");

// Connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/hmsDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// ─── Models ─────────────────────────────────────────────────────────────────
const Doctor     = require("./models/Doctor");
const Staff      = require("./models/Staff");
const Attendance = require("./models/Attendance");

// 🔗 NEW: Use route (ADD THIS ONLY)
app.use("/api/doctors", doctorRoutes);

// ─── DOCTORS (KEEP EXISTING) ────────────────────────────────────────────────
app.get("/doctors", async (req, res) => {
  try { res.json(await Doctor.find()); }
  catch (e) { res.status(500).json({ error: e.message }); }
});

app.post("/doctors", async (req, res) => {
  try {
    const doc = new Doctor(req.body);
    await doc.save();
    res.status(201).json(doc);
  } catch (e) { res.status(400).json({ error: e.message }); }
});

app.put("/doctors/:id", async (req, res) => {
  try {
    const doc = await Doctor.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!doc) return res.status(404).json({ error: "Doctor not found" });
    res.json(doc);
  } catch (e) { res.status(400).json({ error: e.message }); }
});

app.delete("/doctors/:id", async (req, res) => {
  try {
    await Doctor.findByIdAndDelete(req.params.id);
    res.json({ message: "Doctor deleted" });
  } catch (e) { res.status(400).json({ error: e.message }); }
});

// ─── STAFF ────────────────────────────────────────────────────────────────────
app.get("/staff", async (req, res) => {
  try { res.json(await Staff.find()); }
  catch (e) { res.status(500).json({ error: e.message }); }
});

app.post("/staff", async (req, res) => {
  try {
    const member = new Staff(req.body);
    await member.save();
    res.status(201).json(member);
  } catch (e) { res.status(400).json({ error: e.message }); }
});

app.put("/staff/:id", async (req, res) => {
  try {
    const member = await Staff.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!member) return res.status(404).json({ error: "Staff not found" });
    res.json(member);
  } catch (e) { res.status(400).json({ error: e.message }); }
});

app.delete("/staff/:id", async (req, res) => {
  try {
    await Staff.findByIdAndDelete(req.params.id);
    res.json({ message: "Staff deleted" });
  } catch (e) { res.status(400).json({ error: e.message }); }
});

// ─── ATTENDANCE ───────────────────────────────────────────────────────────────
app.get("/attendance", async (req, res) => {
  try { res.json(await Attendance.find()); }
  catch (e) { res.status(500).json({ error: e.message }); }
});

app.post("/attendance", async (req, res) => {
  try {
    const record = new Attendance(req.body);
    await record.save();
    res.status(201).json(record);
  } catch (e) { res.status(400).json({ error: e.message }); }
});

app.put("/attendance/:id", async (req, res) => {
  try {
    const record = await Attendance.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!record) return res.status(404).json({ error: "Record not found" });
    res.json(record);
  } catch (e) { res.status(400).json({ error: e.message }); }
});

app.delete("/attendance/:id", async (req, res) => {
  try {
    await Attendance.findByIdAndDelete(req.params.id);
    res.json({ message: "Record deleted" });
  } catch (e) { res.status(400).json({ error: e.message }); }
});

// ─── STATS ───────────────────────────────────────────────────────────────────
app.get("/stats", async (req, res) => {
  try {
    const [doctors, staff, attendance] = await Promise.all([
      Doctor.countDocuments(),
      Staff.countDocuments(),
      Attendance.countDocuments()
    ]);
    const irregular = await Attendance.countDocuments({ isIrregular: true });
    res.json({ doctors, staff, attendance, irregular });
  } catch (e) { res.status(500).json({ error: e.message }); }
});
app.get("/api/medicines", async (req, res) => {
  const medicines = await Medicine.find();

  const total = medicines.reduce((sum, m) => sum + m.stock, 0);
  const lowStock = medicines.filter(m => m.stock < 500).length;
  const expiring = medicines.filter(m => new Date(m.expiry) < new Date("2025-01")).length;

  res.json({ medicines, total, lowStock, expiring });
});

app.use("/api/foods", require("./routes/foodRoutes"));
app.use("/api/vehicles", require("./routes/vehicleRoutes"));
app.use("/api/maintenance", require("./routes/maintenanceRoutes"));
app.use("/api/blood", require("./routes/bloodRoutes"));

app.listen(5000, () => console.log("Server running on port 5000"));