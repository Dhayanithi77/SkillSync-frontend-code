const mongoose = require("mongoose");

const medicineSchema = new mongoose.Schema({
  name: String,
  stock: Number,
  expiry: String
});

module.exports = mongoose.model("Medicine", medicineSchema);