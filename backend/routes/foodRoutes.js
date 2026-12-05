// routes/foodRoutes.js
const express = require("express");
const router = express.Router();
const Food = require("../models/Food");

// GET all stock
router.get("/", async (req, res) => {
  const data = await Food.find();
  res.json(data);
});

// ADD stock
router.post("/", async (req, res) => {
  const newItem = new Food(req.body);
  await newItem.save();
  res.json(newItem);
});

module.exports = router;