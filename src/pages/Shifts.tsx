import React, { useState } from 'react';
import { 
  Calendar, 
  ChevronLeft, 
  ChevronRight, 
  Sparkles, 
  AlertTriangle,
  Clock,
  User,
  Plus
} from 'lucide-react';
import { doctors } from '../data/mockData';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const hours = ['08:00', '10:00', '12:00', '14:00', '16:00', '18:00', '20:00'];

export default function Shifts() {
  const [view, setView] = useState<'weekly' | 'monthly'>('weekly');
  const [isSuggesting, setIsSuggesting] = useState(false);

  const handleAISuggest = () => {
    setIsSuggesting(true);
    setTimeout(() => setIsSuggesting(false), 1500);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Shift Scheduling</h1>
          <p className="text-slate-500 mt-1">Plan and manage medical staff rotations.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={handleAISuggest}
            className="bg-secondary text-white px-6 py-3 rounded-2xl font-semibold shadow-lg hover:bg-slate-800 transition-all flex items-center gap-2"
          >
            <Sparkles className={cn("w-5 h-5 text-primary", isSuggesting && "animate-pulse")} />
            {isSuggesting ? 'Optimizing...' : 'AI Suggest'}
          </button>
          <button className="bg-primary text-secondary px-6 py-3 rounded-2xl font-semibold shadow-lg shadow-primary/20 hover:scale-105 transition-transform">
            Assign Shift
          </button>
        </div>
      </div>

      <div className="bg-rose-50 border border-rose-100 p-4 rounded-2xl flex items-center gap-3 text-rose-700">
        <AlertTriangle className="w-5 h-5 flex-shrink-0" />
        <p className="text-sm font-medium">Conflict Detected: Dr. Sarah Johnson is over-scheduled for Wednesday's night shift.</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex bg-slate-100 p-1 rounded-xl">
              <button 
                onClick={() => setView('weekly')}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-semibold transition-all",
                  view === 'weekly' ? "bg-white text-secondary shadow-sm" : "text-slate-500 hover:text-slate-700"
                )}
              >
                Weekly
              </button>
              <button 
                onClick={() => setView('monthly')}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-semibold transition-all",
                  view === 'monthly' ? "bg-white text-secondary shadow-sm" : "text-slate-500 hover:text-slate-700"
                )}
              >
                Monthly
              </button>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                <ChevronLeft className="w-5 h-5 text-slate-600" />
              </button>
              <span className="text-sm font-bold text-slate-900">Oct 12 - Oct 18, 2023</span>
              <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                <ChevronRight className="w-5 h-5 text-slate-600" />
              </button>
            </div>
          </div>
          <button className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-primary transition-colors">
            <Calendar className="w-5 h-5" />
            Today
          </button>
        </div>

        <div className="overflow-x-auto">
          <div className="min-w-[800px]">
            <div className="grid grid-cols-8 border-b border-slate-100">
              <div className="p-4 bg-slate-50/50"></div>
              {days.map(day => (
                <div key={day} className="p-4 text-center font-bold text-slate-500 text-xs uppercase tracking-wider bg-slate-50/50 border-l border-slate-100">
                  {day}
                </div>
              ))}
            </div>
            
            {hours.map((hour, i) => (
              <div key={hour} className="grid grid-cols-8 border-b border-slate-50 last:border-0">
                <div className="p-4 text-xs font-bold text-slate-400 text-right pr-6 flex items-center justify-end">
                  {hour}
                </div>
                {days.map((day, j) => (
                  <div key={`${day}-${hour}`} className="p-2 border-l border-slate-50 min-h-[100px] relative group hover:bg-slate-50/30 transition-colors">
                    {(i === 1 && j === 0) && (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-primary/10 border border-primary/30 p-2 rounded-xl h-full cursor-pointer hover:shadow-md transition-all"
                      >
                        <div className="flex items-center gap-1.5 mb-1">
                          <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center">
                            <User className="w-3 h-3 text-secondary" />
                          </div>
                          <span className="text-[10px] font-bold text-secondary truncate">Dr. Sarah J.</span>
                        </div>
                        <div className="flex items-center gap-1 text-[9px] text-slate-600">
                          <Clock className="w-2.5 h-2.5" />
                          <span>08:00 - 12:00</span>
                        </div>
                      </motion.div>
                    )}
                    {(i === 3 && j === 2) && (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-amber-100 border border-amber-200 p-2 rounded-xl h-full cursor-pointer hover:shadow-md transition-all"
                      >
                        <div className="flex items-center gap-1.5 mb-1">
                          <div className="w-5 h-5 rounded-full bg-amber-200 flex items-center justify-center">
                            <User className="w-3 h-3 text-amber-700" />
                          </div>
                          <span className="text-[10px] font-bold text-amber-800 truncate">Dr. Michael C.</span>
                        </div>
                        <div className="flex items-center gap-1 text-[9px] text-amber-700">
                          <Clock className="w-2.5 h-2.5" />
                          <span>14:00 - 18:00</span>
                        </div>
                      </motion.div>
                    )}
                    <button className="absolute inset-0 w-full h-full opacity-0 group-hover:opacity-100 flex items-center justify-center bg-white/40 backdrop-blur-[1px] transition-opacity">
                      <Plus className="w-6 h-6 text-primary" />
                    </button>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
