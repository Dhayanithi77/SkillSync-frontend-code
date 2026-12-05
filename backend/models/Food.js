// models/Food.js
const mongoose = require("mongoose");

const foodSchema = new mongoose.Schema({
  item: String,
  stock: Number,
  unit: String,
  alert: Boolean,
});

module.exports = mongoose.model("Food", foodSchema);