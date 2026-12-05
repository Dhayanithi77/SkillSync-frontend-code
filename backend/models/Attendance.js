const mongoose = require("mongoose");

const AttendanceSchema = new mongoose.Schema({
  doctorName: String,
  loginTime: String,
  logoutTime: String,
  totalHours: Number,
  overtime: Number,
  isIrregular: Boolean
});

module.exports = mongoose.model("Attendance", AttendanceSchema);