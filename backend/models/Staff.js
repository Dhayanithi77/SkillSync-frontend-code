const mongoose = require("mongoose");

const StaffSchema = new mongoose.Schema({
  name: String,
  role: String,
  department: String,
  assignedTo: String,
  tasks: [String]
});

module.exports = mongoose.model("Staff", StaffSchema);