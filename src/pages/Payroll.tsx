import React from 'react';
import { 
  CreditCard, 
  TrendingUp, 
  ArrowUpRight, 
  Download, 
  Search,
  CheckCircle2,
  Clock
} from 'lucide-react';
import { motion } from 'motion/react';

export default function Payroll() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Payroll Management</h1>
          <p className="text-slate-500 mt-1">Manage staff salaries, bonuses, and financial records.</p>
        </div>
        <button className="bg-primary text-secondary px-6 py-3 rounded-2xl font-semibold shadow-lg shadow-primary/20 hover:scale-105 transition-transform flex items-center gap-2">
          <CreditCard className="w-5 h-5" />
          Process Payroll
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <p className="text-slate-500 text-sm font-bold mb-1">Total Monthly Payout</p>
          <div className="flex items-center justify-between">
            <p className="text-2xl font-bold text-slate-900">$428,500</p>
            <span className="text-emerald-600 text-xs font-bold bg-emerald-50 px-2 py-1 rounded-lg">+2.4%</span>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <p className="text-slate-500 text-sm font-bold mb-1">Pending Approvals</p>
          <p className="text-2xl font-bold text-slate-900">12</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <p className="text-slate-500 text-sm font-bold mb-1">Next Payment Date</p>
          <p className="text-2xl font-bold text-slate-900">Oct 28, 2023</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">Recent Transactions</h2>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input type="text" placeholder="Search..." className="bg-slate-50 border-none rounded-xl py-2 pl-9 pr-4 text-sm focus:ring-2 focus:ring-primary/20 outline-none" />
            </div>
            <button className="p-2 bg-slate-50 text-slate-600 rounded-xl hover:bg-slate-100 transition-colors">
              <Download className="w-5 h-5" />
            </button>
          </div>
        </div>
        <div className="p-6 space-y-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex items-center justify-between p-4 bg-slate-50/50 rounded-2xl border border-slate-100 hover:border-primary/30 transition-all cursor-pointer">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <CreditCard className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">Dr. Sarah Johnson</p>
                  <p className="text-xs text-slate-500">Monthly Salary - Oct 2023</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-slate-900">$12,450.00</p>
                <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider">Completed</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
