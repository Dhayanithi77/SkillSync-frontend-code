import React, { useEffect, useState } from 'react';
import {
  Search,
  Download,
  AlertCircle,
  Clock,
  Calendar,
  CheckCircle2
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

export default function Attendance() {

  const [attendance, setAttendance] = useState([]);

  // 🔥 Fetch from backend
  useEffect(() => {
    fetch("http://localhost:5000/attendance")
      .then(res => res.json())
      .then(data => setAttendance(data))
      .catch(err => console.error("Fetch error:", err));
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Attendance Tracking</h1>
          <p className="text-slate-500 mt-1">Monitor daily check-ins, working hours, and overtime.</p>
        </div>

        <div className="flex items-center gap-3">
          <button className="bg-white text-slate-700 border border-slate-200 px-6 py-3 rounded-2xl font-semibold hover:bg-slate-50 flex items-center gap-2">
            <Download className="w-5 h-5" />
            Export CSV
          </button>

          <button className="bg-primary text-secondary px-6 py-3 rounded-2xl font-semibold shadow-lg shadow-primary/20 hover:scale-105 transition-transform">
            Mark Attendance
          </button>
        </div>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="bg-white p-6 rounded-2xl shadow-sm border">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-slate-500 text-sm font-bold">On Time Today</h3>
          </div>
          <p className="text-2xl font-bold text-slate-900">92%</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-amber-600">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="text-slate-500 text-sm font-bold">Avg. Working Hours</h3>
          </div>
          <p className="text-2xl font-bold text-slate-900">8.4 hrs</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-rose-100 flex items-center justify-center text-rose-600">
              <AlertCircle className="w-6 h-6" />
            </div>
            <h3 className="text-slate-500 text-sm font-bold">Irregularities</h3>
          </div>
          <p className="text-2xl font-bold text-slate-900">
            {attendance.filter(a => a.isIrregular).length}
          </p>
        </div>

      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">

        <div className="p-6 border-b flex flex-col md:flex-row justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search staff..."
                className="bg-slate-50 rounded-xl py-2.5 pl-12 pr-4 outline-none text-sm"
              />
            </div>

            <button className="p-2.5 bg-slate-50 rounded-xl">
              <Calendar className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">

            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-6 py-4">Doctor Name</th>
                <th className="px-6 py-4">Login</th>
                <th className="px-6 py-4">Logout</th>
                <th className="px-6 py-4">Hours</th>
                <th className="px-6 py-4">Overtime</th>
                <th className="px-6 py-4 text-right">Status</th>
              </tr>
            </thead>

            <tbody>
              {attendance.map((record, i) => (
                <motion.tr
                  key={record._id || i}   
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="hover:bg-slate-50/50"
                >
                  <td className="px-6 py-4">
                    {record.doctorName}
                    {record.isIrregular && (
                      <AlertCircle className="inline ml-2 text-red-500 w-4" />
                    )}
                  </td>

                  <td className="px-6 py-4">{record.loginTime}</td>
                  <td className="px-6 py-4">{record.logoutTime}</td>
                  <td className="px-6 py-4 font-semibold">{record.totalHours}h</td>

                  <td className="px-6 py-4">
                    <span className={cn(
                      record.overtime > 0 ? "text-green-600 font-bold" : "text-slate-400"
                    )}>
                      {record.overtime > 0 ? `+${record.overtime}h` : '-'}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-right">
                    <span className={cn(
                      "px-2 py-1 rounded-full text-xs font-bold",
                      record.isIrregular
                        ? "bg-red-100 text-red-600"
                        : "bg-green-100 text-green-600"
                    )}>
                      {record.isIrregular ? "Irregular" : "Normal"}
                    </span>
                  </td>

                </motion.tr>
              ))}
            </tbody>

          </table>
        </div>
      </div>
    </div>
  );
}