// routes/maintenanceRoutes.js
const express = require("express");
const router = express.Router();
const Maintenance = require("../models/Maintenance");

router.get("/", async (req, res) => {
  const data = await Maintenance.find();
  res.json(data);
});

router.post("/", async (req, res) => {
  const m = new Maintenance(req.body);
  await m.save();
  res.json(m);
});

module.exports = router;