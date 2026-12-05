// models/Blood.js
const mongoose = require("mongoose");

const bloodSchema = new mongoose.Schema({
  type: String,
  units: Number,
  status: String
});

module.exports = mongoose.model("Blood", bloodSchema);