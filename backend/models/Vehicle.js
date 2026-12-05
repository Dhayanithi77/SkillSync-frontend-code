// models/Vehicle.js
const mongoose = require("mongoose");

const schema = new mongoose.Schema({
  type: String,
  total: Number,
  available: Number,
  status: String,
});

module.exports = mongoose.model("Vehicle", schema);