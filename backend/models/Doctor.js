const mongoose = require("mongoose");

const DoctorSchema = new mongoose.Schema({
  name: String,
  email: String,
  department: String,
  status: String,
  shift: String,
  avatar: String
});

module.exports = mongoose.model("Doctor", DoctorSchema);