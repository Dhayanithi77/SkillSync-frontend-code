//import React, { useState } from 'react';
import { useEffect, useState } from "react";
import axios from "axios";
import { 
  Pill, 
  Utensils, 
  Ambulance, 
  Zap,
  TrendingUp,
  AlertCircle,
  Package,
  Droplets,
  Wind,
  Battery,
  Truck,
  ArrowRight,
  Wrench,
  Calendar,
  Droplet,
  Plus,
  History
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

type DashboardType = 'pharmacy' | 'food-court' | 'vehicles' | 'essentials' | 'blood-bank';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<DashboardType>('pharmacy');

  const tabs = [
    { id: 'pharmacy', label: 'Pharmacy', icon: Pill, color: 'bg-blue-500' },
    { id: 'food-court', label: 'Food Court', icon: Utensils, color: 'bg-emerald-500' },
    { id: 'vehicles', label: 'Vehicles & Stretchers', icon: Ambulance, color: 'bg-amber-500' },
    { id: 'essentials', label: 'Essential Needs', icon: Zap, color: 'bg-rose-500' },
    { id: 'blood-bank', label: 'Blood Bank', icon: Droplet, color: 'bg-red-500' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Hospital Dashboard</h1>
          <p className="text-slate-500 mt-1">Manage critical hospital resources and services.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-white p-1.5 rounded-2xl shadow-sm border border-slate-100">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as DashboardType)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all",
                  activeTab === tab.id 
                    ? `${tab.color} text-white shadow-lg` 
                    : "text-slate-500 hover:bg-slate-50"
                )}
              >
                <tab.icon className="w-4 h-4" />
                <span className="hidden md:inline">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === 'pharmacy' && <PharmacyDashboard />}
          {activeTab === 'food-court' && <FoodCourtDashboard />}
          {activeTab === 'vehicles' && <VehicleDashboard />}
          {activeTab === 'essentials' && <EssentialsDashboard />}
          {activeTab === 'blood-bank' && <BloodBankDashboard />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function PharmacyDashboard() {
 const [medicines, setMedicines] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    lowStock: 0,
    expiring: 0
  });

  useEffect(() => {
    fetch("http://localhost:5000/api/medicines")
      .then(res => res.json())
      .then(data => {
        setMedicines(data.medicines);
        setStats({
          total: data.total,
          lowStock: data.lowStock,
          expiring: data.expiring
        });
      });
  }, []);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <p className="text-slate-500 text-sm font-bold mb-1">Total Medicines</p><p className="text-2xl font-bold text-slate-900">{stats.total}</p>

        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <p className="text-slate-500 text-sm font-bold mb-1">Low Stock Alerts</p>

<p className="text-2xl font-bold text-rose-600">{stats.lowStock}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <p className="text-slate-500 text-sm font-bold mb-1">Expiring Soon</p>

<p className="text-2xl font-bold text-amber-600">{stats.expiring}</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900">Medicine Management</h2>
          <button className="text-primary text-sm font-bold hover:underline">View All Inventory</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Medicine Name</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Stock Count</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Expiry</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {medicines.map((med) => (
                <tr key={med._id || med.name} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 text-sm font-semibold text-slate-900">{med.name}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{med.stock} units</td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-2.5 py-1 rounded-full text-[10px] font-bold uppercase",
                      med.status === 'In Stock' ? "bg-emerald-100 text-emerald-700" :
                      med.status === 'Low Stock' ? "bg-amber-100 text-amber-700" :
                      "bg-rose-100 text-rose-700"
                    )}>
                      {med.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">{med.expiry}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function FoodCourtDashboard() {
  const [stocks, setStocks] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/foods")
      .then(res => {
        console.log("DATA:", res.data); 
        setStocks(res.data);
      })
      .catch(err => console.log(err));
  }, []);
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
          <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <Package className="w-5 h-5 text-emerald-500" />
            Stock Count
          </h2>
          <div className="space-y-4">
            {stocks.map((s) => (
              <div key={s.item} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                <div>
                  <p className="font-bold text-slate-900">{s.item}</p>
                  <p className="text-xs text-slate-500">{s.stock} {s.unit} remaining</p>
                </div>
                {s.alert && (
                  <div className="flex items-center gap-1 text-rose-600">
                    <AlertCircle className="w-4 h-4" />
                    <span className="text-[10px] font-bold uppercase">Shortage</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
          <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            Consumption Trends
          </h2>
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-slate-500 uppercase">
                <span>Daily Meals Served</span>
                <span>850 / 1000</span>
              </div>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-primary w-[85%]"></div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-slate-500 uppercase">
                <span>Kitchen Efficiency</span>
                <span>92%</span>
              </div>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 w-[92%]"></div>
              </div>
            </div>
          </div>
          <div className="mt-8 p-4 bg-amber-50 border border-amber-100 rounded-xl">
            <p className="text-xs text-amber-800 font-medium">
              AI Suggestion: Increase vegetable order by 20% for next week based on patient count trends.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function VehicleDashboard() {
   const [vehicles, setVehicles] = useState([]);
  const [maintenance, setMaintenance] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/vehicles")
      .then(res => setVehicles(res.data))
      .catch(err => console.log(err));

    axios.get("http://localhost:5000/api/maintenance")
      .then(res => setMaintenance(res.data))
      .catch(err => console.log(err));
  }, []);

  const alerts = maintenance.filter(m => m.status === 'Upcoming' || m.status === 'Overdue');

  return (
    <div className="space-y-8">
      {alerts.length > 0 && (
        <div className="space-y-3">
          {alerts.map((alert) => (
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              key={alert.type}
              className={cn(
                "p-4 rounded-2xl border flex items-center justify-between shadow-sm",
                alert.status === 'Overdue' 
                  ? "bg-rose-50 border-rose-100 text-rose-700" 
                  : "bg-blue-50 border-blue-100 text-blue-700"
              )}
            >
              <div className="flex items-center gap-3">
                <div className={cn(
                  "p-2 rounded-xl",
                  alert.status === 'Overdue' ? "bg-rose-100" : "bg-blue-100"
                )}>
                  <AlertCircle className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold">
                    {alert.status === 'Overdue' ? 'Critical Maintenance Overdue' : 'Upcoming Maintenance Alert'}
                  </p>
                  <p className="text-xs opacity-80">
                    {alert.type} is {alert.status === 'Overdue' ? 'past' : 'approaching'} its service date: <span className="font-bold">{alert.nextService}</span>
                  </p>
                </div>
              </div>
              <button className={cn(
                "px-4 py-2 rounded-xl text-xs font-bold transition-all hover:scale-105",
                alert.status === 'Overdue' ? "bg-rose-600 text-white" : "bg-blue-600 text-white"
              )}>
                Schedule Now
              </button>
            </motion.div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {vehicles.map((v) => (
          <div key={v._id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-amber-100 p-3 rounded-xl text-amber-600">
                {v.type.includes('Ambulance') ? <Ambulance className="w-6 h-6" /> : <Truck className="w-6 h-6" />}
              </div>
              <span className={cn(
                "text-[10px] font-bold px-2 py-1 rounded-lg uppercase",
                v.status === 'Available' ? "bg-emerald-100 text-emerald-700" :
                v.status === 'Busy' ? "bg-rose-100 text-rose-700" :
                "bg-amber-100 text-amber-700"
              )}>
                {v.status}
              </span>
            </div>
            <h3 className="text-slate-900 font-bold">{v.type}</h3>
            <div className="mt-4 flex items-end justify-between">
              <div>
                <p className="text-2xl font-bold text-slate-900">{v.available}</p>
                <p className="text-xs text-slate-500">Available of {v.total}</p>
              </div>
              <div className="h-12 w-12 rounded-full border-4 border-slate-100 flex items-center justify-center relative">
                <svg className="w-full h-full -rotate-90">
                  <circle
                    cx="24" cy="24" r="20"
                    fill="none" stroke="currentColor" strokeWidth="4"
                    className="text-primary"
                    strokeDasharray={`${(v.available / v.total) * 125.6} 125.6`}
                  />
                </svg>
                <span className="absolute text-[10px] font-bold">{Math.round((v.available / v.total) * 100)}%</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Wrench className="w-5 h-5 text-amber-500" />
            Maintenance Tracking
          </h2>
          <button className="text-primary text-sm font-bold hover:underline">Schedule Service</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Vehicle Type</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Last Service</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Next Service Due</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {maintenance.map((m) => (
                <tr key={m._id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 text-sm font-semibold text-slate-900">{m.type}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-slate-400" />
                      {m.lastService}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-slate-400" />
                      {m.nextService}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-2.5 py-1 rounded-full text-[10px] font-bold uppercase",
                      m.status === 'On Track' ? "bg-emerald-100 text-emerald-700" :
                      m.status === 'Upcoming' ? "bg-blue-100 text-blue-700" :
                      m.status === 'Overdue' ? "bg-rose-100 text-rose-700" :
                      "bg-amber-100 text-amber-700"
                    )}>
                      {m.status ? m.status : "N/A"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function BloodBankDashboard() {
  const [bloodStorage, setBloodStorage] = useState([]);

useEffect(() => {
  axios.get("http://localhost:5000/api/blood")
    .then(res => setBloodStorage(res.data))
    .catch(err => console.log(err));
}, []);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {bloodStorage.slice(0, 4).map((b) => (
          <div key={b._id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-rose-100 p-3 rounded-xl text-rose-600">
                <Droplet className="w-6 h-6 fill-current" />
              </div>
              <span className={cn(
                "text-[10px] font-bold px-2 py-1 rounded-lg uppercase",
                b.status === 'Optimal' ? "bg-emerald-100 text-emerald-700" :
                b.status === 'Stable' ? "bg-blue-100 text-blue-700" :
                b.status === 'Low' ? "bg-amber-100 text-amber-700" :
                "bg-rose-100 text-rose-700"
              )}>
                {b.status?? "N/A"}
              </span>
            </div>
            <h3 className="text-slate-900 font-bold">{b.type}</h3>
            <div className="mt-4">
              <p className="text-2xl font-bold text-slate-900">{b.units} Units</p>
              <div className="mt-2 h-2 bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className={cn("h-full transition-all duration-500", 
                    b.status === 'Optimal' ? "bg-emerald-500 w-[85%]" :
                    b.status === 'Stable' ? "bg-blue-500 w-[60%]" :
                    b.status === 'Low' ? "bg-amber-500 w-[30%]" :
                    "bg-rose-500 w-[15%]"
                  )}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <History className="w-5 h-5 text-rose-500" />
              Recent Donations & Usage
            </h2>
            <button className="text-primary text-sm font-bold hover:underline">View Full Log</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/50">
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Type</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Action</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Quantity</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  { type: 'O+', action: 'Donation', qty: '+4 Units', date: '2024-04-08 14:20', color: 'text-emerald-600' },
                  { type: 'A-', action: 'Emergency Use', qty: '-2 Units', date: '2024-04-08 11:45', color: 'text-rose-600' },
                  { type: 'B+', action: 'Donation', qty: '+8 Units', date: '2024-04-07 16:30', color: 'text-emerald-600' },
                  { type: 'AB-', action: 'Surgery', qty: '-1 Unit', date: '2024-04-07 09:15', color: 'text-rose-600' },
                ].map((log, i) => (
                  <tr key={i} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 text-sm font-bold text-slate-900">{log.type}</td>
                    <td className="px-6 py-4 text-sm text-slate-600">{log.action}</td>
                    <td className={cn("px-6 py-4 text-sm font-bold", log.color)}>{log.qty}</td>
                    <td className="px-6 py-4 text-sm text-slate-500">{log.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
          <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <Plus className="w-5 h-5 text-rose-500" />
            Add New Record
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Blood Type</label>
              <select className="w-full bg-slate-50 border-none rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-primary/20 outline-none">
                <option>O Positive</option>
                <option>O Negative</option>
                <option>A Positive</option>
                <option>A Negative</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Quantity (Units)</label>
              <input type="number" placeholder="Enter units..." className="w-full bg-slate-50 border-none rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-primary/20 outline-none" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Action Type</label>
              <div className="grid grid-cols-2 gap-2">
                <button className="py-3 bg-emerald-50 text-emerald-700 rounded-xl text-xs font-bold border border-emerald-100">Donation</button>
                <button className="py-3 bg-rose-50 text-rose-700 rounded-xl text-xs font-bold border border-rose-100">Usage</button>
              </div>
            </div>
            <button className="w-full mt-4 py-4 bg-secondary text-white rounded-xl font-bold text-sm hover:bg-slate-800 transition-colors">
              Update Inventory
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function EssentialsDashboard() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-blue-100 p-3 rounded-xl text-blue-600">
            <Droplets className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-slate-900">Water Supply</h2>
        </div>
        <div className="space-y-6">
          <div className="relative h-48 bg-slate-50 rounded-2xl overflow-hidden border border-slate-100">
            <div className="absolute bottom-0 left-0 w-full bg-blue-400/30 h-[75%] animate-pulse"></div>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <p className="text-4xl font-bold text-slate-900">75%</p>
              <p className="text-xs font-bold text-slate-500 uppercase">Main Tank Level</p>
            </div>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-500">Daily Consumption</span>
            <span className="font-bold text-slate-900">12,400 L</span>
          </div>
        </div>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-rose-100 p-3 rounded-xl text-rose-600">
            <Wind className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-slate-900">Oxygen Levels</h2>
        </div>
        <div className="space-y-6">
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm font-bold text-slate-700">Central Reservoir</span>
              <span className="text-emerald-600 font-bold">Stable</span>
            </div>
            <div className="h-4 bg-slate-200 rounded-full overflow-hidden">
              <div className="h-full bg-rose-500 w-[92%]"></div>
            </div>
            <p className="mt-2 text-right text-xs font-bold text-slate-500">92% Capacity</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
              <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Cylinders</p>
              <p className="text-lg font-bold text-slate-900">124</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
              <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Backup</p>
              <p className="text-lg font-bold text-slate-900">48</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-amber-100 p-3 rounded-xl text-amber-600">
            <Battery className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-slate-900">Power Management</h2>
        </div>
        <div className="space-y-6">
          <div className="flex items-center justify-between p-4 bg-emerald-50 border border-emerald-100 rounded-xl">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-emerald-600" />
              <span className="text-sm font-bold text-emerald-700">Main Grid Active</span>
            </div>
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></div>
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Generator 1 Status</span>
              <span className="text-xs font-bold text-slate-500 uppercase">Standby</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Fuel Level</span>
              <span className="text-xs font-bold text-slate-900">85%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">UPS Battery</span>
              <span className="text-xs font-bold text-emerald-600">100%</span>
            </div>
          </div>
          <button className="w-full mt-4 py-3 bg-slate-900 text-white rounded-xl font-bold text-sm hover:bg-slate-800 transition-colors flex items-center justify-center gap-2">
            System Diagnostics
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
