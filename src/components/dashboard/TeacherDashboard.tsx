import React from 'react';
import { Routes, Route, Navigate, Link } from 'react-router-dom';
import DashboardLayout from './DashboardLayout';
import StudyMaterialManager from './StudyMaterialManager';
import DoubtSystem from './DoubtSystem';
import { 
  LayoutDashboard, 
  Users, 
  Video, 
  FileText, 
  ClipboardList, 
  MessageCircle, 
  Settings,
  Calendar,
  Clock,
  Play,
  ArrowRight
} from 'lucide-react';

const TeacherHome = () => (
  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="glass-card p-10 col-span-2 relative overflow-hidden group border-white/5 bg-gradient-to-br from-slate-900 to-slate-950">
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/5 blur-[120px] -mr-48 -mt-48 group-hover:bg-orange-500/10 transition-all duration-1000" />
        <h2 className="text-4xl font-display font-bold mb-4 italic">Next Session in <span className="gold-text underline decoration-amber-500/30 underline-offset-8">15 Minutes</span></h2>
        <p className="text-[#94a3b8] mb-8 font-medium">Subject: Advanced Thermodynamics • Batch: <span className="text-white">B1-NEET</span></p>
        <button className="px-10 py-5 bg-[#f59e0b] text-black rounded-2xl font-black text-xs uppercase tracking-widest flex items-center shadow-2xl shadow-amber-500/20 hover:scale-105 active:scale-95 transition-all">
          <Play className="mr-3 w-4 h-4 fill-black" /> Start Live Class
        </button>
      </div>
      
      <div className="glass-card p-8 flex flex-col justify-between border-white/5">
        <div>
           <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">Live Engagement</h3>
           <div className="text-5xl font-display font-bold gold-text mb-2">94%</div>
           <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Attendance across all batches</p>
        </div>
        <div className="space-y-3 pt-6 border-t border-white/5">
           <div className="flex justify-between text-[10px] font-black uppercase text-slate-500">
              <span className="text-emerald-500">Peak Performance</span>
              <span>450 Students</span>
           </div>
           <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
             <div className="w-[94%] h-full bg-gradient-to-r from-emerald-500 to-cyan-500" />
           </div>
        </div>
      </div>
    </div>

    <div className="grid lg:grid-cols-2 gap-8">
      <div className="glass-card p-8 border-white/5">
        <div className="flex items-center justify-between mb-8">
           <h3 className="text-xl font-serif font-bold tracking-tight flex items-center">
             <Calendar className="w-5 h-5 text-indigo-400 mr-3" />
             Teaching Schedule
           </h3>
           <span className="text-[10px] font-black text-slate-500 bg-white/5 px-3 py-1 rounded-full uppercase tracking-widest">Today</span>
        </div>
        <div className="space-y-4">
          {[
            { time: '10:00 AM', batch: 'JEE-Mains (Batch A)', topic: 'Optics & Lens' },
            { time: '12:30 PM', batch: 'Foundation (Grade 10)', topic: 'Light Refraction' },
            { time: '04:00 PM', batch: 'NEET Special', topic: 'Thermodynamics Laws' },
          ].map((s, i) => (
            <div key={i} className="flex items-center space-x-6 p-5 border border-white/5 rounded-2xl bg-white/[0.02] hover:bg-white/[0.04] transition-all group cursor-pointer">
              <span className="text-xs font-mono font-bold text-amber-500 group-hover:scale-110 transition-transform">{s.time}</span>
              <div className="w-px h-10 bg-white/10" />
              <div className="flex-1">
                <p className="text-sm font-bold mb-1">{s.batch}</p>
                <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">{s.topic}</p>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-700 group-hover:text-white transition-colors" />
            </div>
          ))}
        </div>
      </div>

      <div className="glass-card p-8 border-white/5">
        <div className="flex items-center justify-between mb-8">
           <h3 className="text-xl font-serif font-bold tracking-tight flex items-center">
             <MessageCircle className="w-5 h-5 text-amber-400 mr-3" />
             Unresolved Doubts
           </h3>
           <Link to="/teacher/chat" className="text-[10px] font-black text-amber-500 uppercase tracking-widest hover:underline">Open Inbox</Link>
        </div>
        <div className="space-y-4">
          {[
            { msg: "Sir, please explain the derivation of Lens maker formula again...", student: "Aryan Sharma", time: "Just now" },
            { msg: "I have a doubt in the 3rd question of today's assignment.", student: "Isha V.", time: "15m ago" },
            { msg: "Which book should I refer for Organic Chemistry mechanisms?", student: "Rahul M.", time: "1h ago" }
          ].map((s, i) => (
            <div key={i} className="p-5 border border-white/5 rounded-2xl bg-white/[0.02] flex items-center justify-between group cursor-pointer hover:border-amber-500/20 transition-all">
               <div className="min-w-0 pr-4">
                  <p className="text-xs font-medium mb-2 line-clamp-1 italic text-slate-300">"{s.msg}"</p>
                  <p className="text-[9px] text-slate-500 font-black uppercase tracking-widest">Student: {s.student} • {s.time}</p>
               </div>
               <button className="flex-shrink-0 text-[10px] font-black uppercase tracking-widest text-[#22d3ee] border border-[#22d3ee]/20 px-4 py-2 rounded-lg hover:bg-[#22d3ee] hover:text-black transition-all">Reply</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const teacherMenuItems = [
  { to: '/teacher/dashboard', icon: LayoutDashboard, label: 'Overview' },
  { to: '/teacher/batches', icon: Users, label: 'My Students' },
  { to: '/teacher/live', icon: Video, label: 'Live Sessions' },
  { to: '/teacher/materials', icon: FileText, label: 'Vault Upload' },
  { to: '/teacher/exams', icon: ClipboardList, label: 'Exams Portal' },
  { to: '/teacher/chat', icon: MessageCircle, label: 'Doubt Inbox' },
  { to: '/teacher/settings', icon: Settings, label: 'Profile' },
];

const TeacherDashboard = () => (
  <DashboardLayout menuItems={teacherMenuItems}>
    <Routes>
      <Route path="/" element={<TeacherHome />} />
      <Route path="/dashboard" element={<TeacherHome />} />
      <Route path="/materials" element={<StudyMaterialManager />} />
      <Route path="/chat" element={<DoubtSystem role="teacher" />} />
      <Route path="*" element={<Navigate to="/teacher/dashboard" replace />} />
    </Routes>
  </DashboardLayout>
);

export default TeacherDashboard;

