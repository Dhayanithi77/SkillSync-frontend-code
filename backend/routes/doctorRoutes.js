const express = require("express");
const router = express.Router();
const Doctor = require("../models/Doctor");

// ADD DOCTOR
router.post("/add", async (req, res) => {
  try {
    const doctor = new Doctor(req.body);
    await doctor.save();
    res.status(201).json({ message: "Doctor added", doctor });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET ALL DOCTORS
router.get("/", async (req, res) => {
  const doctors = await Doctor.find();
  res.json(doctors);
});

module.exports = router;