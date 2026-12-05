// models/Maintenance.js
const mongoose = require("mongoose");

const schema = new mongoose.Schema({
  type: String,
  lastService: String,
  nextService: String,
  status: String,
});

module.exports = mongoose.model("Maintenance", schema);