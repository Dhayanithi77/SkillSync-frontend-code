// routes/vehicleRoutes.js
const express = require("express");
const router = express.Router();
const Vehicle = require("../models/Vehicle");

router.get("/", async (req, res) => {
  const data = await Vehicle.find();
  res.json(data);
});

router.post("/", async (req, res) => {
  const v = new Vehicle(req.body);
  await v.save();
  res.json(v);
});

module.exports = router;