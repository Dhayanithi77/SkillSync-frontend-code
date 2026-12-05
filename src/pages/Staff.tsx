import React, { useEffect, useState } from 'react';
import { 
  Users, 
  UserPlus, 
  MoreHorizontal, 
  CheckCircle2
} from 'lucide-react';
import { motion } from 'motion/react';

export default function Staff() {

  const [staff, setStaff] = useState([]);
  const [doctors, setDoctors] = useState([]);

  // 🔥 Fetch staff from MongoDB
  useEffect(() => {
    fetch("http://localhost:5000/staff")
      .then(res => res.json())
      .then(data => setStaff(data));
  }, []);

  // 🔥 Fetch doctors (for assignedTo mapping)
  useEffect(() => {
    fetch("http://localhost:5000/doctors")
      .then(res => res.json())
      .then(data => setDoctors(data));
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Staff Coordination</h1>
          <p className="text-slate-500 mt-1">Assign nurses and support staff to departments and doctors.</p>
        </div>
        <button className="bg-primary text-secondary px-6 py-3 rounded-2xl font-semibold shadow-lg shadow-primary/20 hover:scale-105 transition-transform flex items-center gap-2">
          <UserPlus className="w-5 h-5" />
          Add Staff Member
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {['Cardiology', 'Neurology', 'General'].map((dept, idx) => (
          <div key={dept} className="space-y-4">
            <div className="flex items-center justify-between px-2">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                {dept}
                <span className="bg-slate-100 text-slate-500 text-xs px-2 py-0.5 rounded-full">
                  {staff.filter(s => s.department === dept).length}
                </span>
              </h2>
              <button className="text-slate-400 hover:text-slate-600">
                <MoreHorizontal className="w-5 h-5" />
              </button>
            </div>
            
            <div className="space-y-4">
              {staff.filter(s => s.department === dept).map((member, i) => (
                <motion.div 
                  key={member._id}   // 🔥 MongoDB uses _id
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: (idx * 0.1) + (i * 0.1) }}
                  className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400">
                        <Users className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900">{member.name}</h3>
                        <p className="text-xs text-slate-500 font-medium">{member.role}</p>
                      </div>
                    </div>
                    <button className="p-1.5 text-slate-300 group-hover:text-slate-500">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </div>

                  {/* 🔥 Assign doctor using MongoDB _id */}
                  {member.assignedTo && (
                    <div className="bg-primary/5 border border-primary/10 rounded-xl p-3 mb-4 flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                        <CheckCircle2 className="w-3.5 h-3.5 text-secondary" />
                      </div>
                      <p className="text-xs font-semibold text-secondary">
                        Assigned to {
                          doctors.find(d => d._id === member.assignedTo)?.name
                        }
                      </p>
                    </div>
                  )}

                  <div className="space-y-2">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Current Tasks</p>
                    <div className="flex flex-wrap gap-2">
                      {member.tasks?.map(task => (
                        <span key={task} className="bg-slate-50 text-slate-600 text-[10px] font-bold px-2 py-1 rounded-lg border">
                          {task}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t flex items-center justify-between">
                    <div className="flex items-center gap-1 text-emerald-600">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                      <span className="text-[10px] font-bold">Active</span>
                    </div>
                    <button className="text-[10px] font-bold text-primary hover:underline">
                      Reassign
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}