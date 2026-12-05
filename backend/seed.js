const mongoose = require("mongoose");
const Doctor    = require("./models/Doctor");
const Staff     = require("./models/Staff");
const Attendance = require("./models/Attendance");

mongoose.connect("mongodb://127.0.0.1:27017/hmsDB")
  .then(() => console.log("MongoDB Connected — seeding..."));

const doctors = [
  {
    name: "Dr. Arjun Mehta",
    email: "arjun.mehta@medpro.com",
    department: "Cardiology",
    status: "Available",
    shift: "Morning (7AM–3PM)",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ArjunMehta"
  },
  {
    name: "Dr. Priya Nair",
    email: "priya.nair@medpro.com",
    department: "Neurology",
    status: "Busy",
    shift: "Morning (7AM–3PM)",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=PriyaNair"
  },
  {
    name: "Dr. Rahul Sharma",
    email: "rahul.sharma@medpro.com",
    department: "Emergency",
    status: "On Leave",
    shift: "Night (11PM–7AM)",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=RahulSharma"
  },
  {
    name: "Dr. Sneha Kapoor",
    email: "sneha.kapoor@medpro.com",
    department: "Cardiology",
    status: "Available",
    shift: "Evening (3PM–11PM)",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=SnehaKapoor"
  },
  {
    name: "Dr. Vikram Bose",
    email: "vikram.bose@medpro.com",
    department: "General",
    status: "Busy",
    shift: "Morning (7AM–3PM)",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=VikramBose"
  },
  {
    name: "Dr. Anita Desai",
    email: "anita.desai@medpro.com",
    department: "Neurology",
    status: "Available",
    shift: "Evening (3PM–11PM)",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=AnitaDesai"
  }
];

const seedStaff = async (doctorDocs) => [
  {
    name: "Kavya Reddy",
    role: "Head Nurse",
    department: "Cardiology",
    assignedTo: doctorDocs[0]._id.toString(),
    tasks: ["Patient rounds", "IV management", "Chart review"]
  },
  {
    name: "Mohan Pillai",
    role: "Nurse",
    department: "Cardiology",
    assignedTo: doctorDocs[3]._id.toString(),
    tasks: ["Vital monitoring", "Medication admin"]
  },
  {
    name: "Lakshmi Rao",
    role: "Senior Nurse",
    department: "Neurology",
    assignedTo: doctorDocs[1]._id.toString(),
    tasks: ["Neuro assessments", "Patient education", "Shift handover"]
  },
  {
    name: "Ajay Krishnan",
    role: "Support Staff",
    department: "Neurology",
    assignedTo: doctorDocs[5]._id.toString(),
    tasks: ["Equipment prep", "Lab samples"]
  },
  {
    name: "Deepa Joshi",
    role: "Nurse",
    department: "General",
    assignedTo: doctorDocs[4]._id.toString(),
    tasks: ["General rounds", "Patient intake", "Record keeping"]
  },
  {
    name: "Suresh Babu",
    role: "Orderly",
    department: "General",
    assignedTo: null,
    tasks: ["Room prep", "Patient transport"]
  }
];

const attendance = [
  { doctorName: "Dr. Arjun Mehta",  loginTime: "07:02 AM", logoutTime: "03:10 PM", totalHours: 8,  overtime: 0, isIrregular: false },
  { doctorName: "Dr. Priya Nair",   loginTime: "07:45 AM", logoutTime: "04:30 PM", totalHours: 8.7,overtime: 0.7, isIrregular: true },
  { doctorName: "Dr. Rahul Sharma", loginTime: "11:00 PM", logoutTime: "07:15 AM", totalHours: 8.2,overtime: 0.2, isIrregular: false },
  { doctorName: "Dr. Sneha Kapoor", loginTime: "03:05 PM", logoutTime: "11:00 PM", totalHours: 8,  overtime: 0, isIrregular: false },
  { doctorName: "Dr. Vikram Bose",  loginTime: "09:30 AM", logoutTime: "06:00 PM", totalHours: 8.5,overtime: 0.5, isIrregular: true },
  { doctorName: "Dr. Anita Desai",  loginTime: "03:00 PM", logoutTime: "11:30 PM", totalHours: 8.5,overtime: 0.5, isIrregular: false },
  { doctorName: "Dr. Arjun Mehta",  loginTime: "07:05 AM", logoutTime: "03:05 PM", totalHours: 8,  overtime: 0, isIrregular: false },
  { doctorName: "Dr. Priya Nair",   loginTime: "07:00 AM", logoutTime: "03:00 PM", totalHours: 8,  overtime: 0, isIrregular: false },
];

async function seed() {
  try {
    // Clear existing data
    await Promise.all([
      Doctor.deleteMany({}),
      Staff.deleteMany({}),
      Attendance.deleteMany({})
    ]);
    console.log("Cleared existing data");

    // Insert doctors
    const insertedDoctors = await Doctor.insertMany(doctors);
    console.log(`✅ Inserted ${insertedDoctors.length} doctors`);

    // Insert staff (with real doctor _ids)
    const staffData = await seedStaff(insertedDoctors);
    const insertedStaff = await Staff.insertMany(staffData);
    console.log(`✅ Inserted ${insertedStaff.length} staff members`);

    // Insert attendance
    const insertedAttendance = await Attendance.insertMany(attendance);
    console.log(`✅ Inserted ${insertedAttendance.length} attendance records`);

    console.log("\n🎉 Database seeded successfully!");
    process.exit(0);
  } catch (err) {
    console.error("❌ Seed error:", err);
    process.exit(1);
  }
}

seed();
