// routes/bloodRoutes.js
const express = require("express");
const router = express.Router();
const Blood = require("../models/Blood");

// GET
router.get("/", async (req, res) => {
  const data = await Blood.find();
  res.json(data);
});

// POST
router.post("/", async (req, res) => {
  const b = new Blood(req.body);
  await b.save();
  res.json(b);
});

module.exports = router;