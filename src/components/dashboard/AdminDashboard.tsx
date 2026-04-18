import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from './DashboardLayout';
import StudyMaterialManager from './StudyMaterialManager';
import CMSManager from './CMSManager';
import SupportManager from './SupportManager';
import { 
  LayoutDashboard, 
  Users, 
  CreditCard, 
  Globe, 
  MessageCircle, 
  Settings,
  Database
} from 'lucide-react';
import AdminContentManager from '../../pages/admin/ContentManager';

const AdminHome = () => (
  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      {[
        { label: 'Total Students', value: '1,248', icon: Users, color: 'text-blue-400' },
        { label: 'Active Teachers', value: '42', icon: Users, color: 'text-purple-400' },
        { label: 'Today Revenue', value: '₹48,500', icon: CreditCard, color: 'text-emerald-400' },
        { label: 'Pending Tickets', value: '12', icon: MessageCircle, color: 'text-orange-400' },
      ].map((stat, i) => (
        <div key={i} className="glass-card p-6 flex flex-col group hover:border-white/20 transition-all border-white/5">
          <div className={`p-3 rounded-xl bg-white/5 w-fit mb-4 group-hover:scale-110 transition-transform`}>
            <stat.icon className={`w-5 h-5 ${stat.color}`} />
          </div>
          <div className="text-2xl font-display font-bold">{stat.value}</div>
          <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{stat.label}</div>
        </div>
      ))}
    </div>

    <div className="grid lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 glass-card p-8 min-h-[400px] border-white/5">
        <h3 className="text-lg font-bold mb-6 flex items-center">
          <Globe className="w-5 h-5 text-indigo-400 mr-2" />
          Institute Centers
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-white/5 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                <th className="pb-4">Center Name</th>
                <th className="pb-4">Admin</th>
                <th className="pb-4 text-center">Students</th>
                <th className="pb-4">Status</th>
                <th className="pb-4 text-right">Progress</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {[
                { name: 'Delhi South Main', admin: 'Rajesh Kumar', students: 450, status: 'Active', perf: '92%' },
                { name: 'Mumbai West Hub', admin: 'Anita Singh', students: 320, status: 'Active', perf: '88%' },
                { name: 'Bangalore Tech Park', admin: 'Siddharth M.', students: 280, status: 'Maintenance', perf: '75%' },
              ].map((c, i) => (
                <tr key={i} className="hover:bg-white/[0.02] transition-colors group">
                  <td className="py-4 font-bold">{c.name}</td>
                  <td className="py-4 text-slate-400">{c.admin}</td>
                  <td className="py-4 text-slate-400 text-center">{c.students}</td>
                  <td className="py-4">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${c.status === 'Active' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-orange-500/10 text-orange-500'}`}>
                      {c.status}
                    </span>
                  </td>
                  <td className="py-4 text-right font-mono text-xs gold-text">{c.perf}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="glass-card p-6 flex flex-col border-white/5">
        <h3 className="text-lg font-bold mb-6">Recent Log</h3>
        <div className="space-y-6 flex-1">
          {[
            { user: 'Student #1024', action: 'Joined Live Class', time: '2m ago' },
            { user: 'Admin Rajesh', action: 'Published Result', time: '15m ago' },
            { user: 'System', action: 'New backup created', time: '1h ago' },
            { user: 'Teacher Anita', action: 'Uploaded PDF', time: '3h ago' },
          ].map((act, i) => (
            <div key={i} className="flex items-start space-x-4">
              <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                <span className="text-[10px] font-bold text-slate-500">{i+1}</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold truncate">{act.user}</p>
                <p className="text-[10px] text-slate-400 uppercase tracking-widest">{act.action}</p>
              </div>
              <span className="text-[10px] text-slate-600 font-bold whitespace-nowrap italic">{act.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const adminMenuItems = [
  { to: '/admin/dashboard', icon: LayoutDashboard, label: 'Overview' },
  { to: '/admin/content', icon: Database, label: 'Curriculum' },
  { to: '/admin/students', icon: Users, label: 'Students' },
  { to: '/admin/settings', icon: Settings, label: 'Settings' },
];

const AdminDashboard = () => {
  return (
    <DashboardLayout menuItems={adminMenuItems}>
      <Routes>
        <Route path="/" element={<AdminHome />} />
        <Route path="/dashboard" element={<AdminHome />} />
        <Route path="/content" element={<AdminContentManager />} />
        <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
      </Routes>
    </DashboardLayout>
  );
};

export default AdminDashboard;

