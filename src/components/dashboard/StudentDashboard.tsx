import React from 'react';
import DashboardLayout from './DashboardLayout';
import { 
  LayoutDashboard, 
  BookOpen, 
  Video, 
  FileText, 
  ClipboardList, 
  MessageCircle, 
  BarChart2, 
  Settings,
  Play,
  Clock,
  ChevronRight,
  Search,
  Filter,
  Download
} from 'lucide-react';
import { Routes, Route, Link } from 'react-router-dom';
import DoubtSystem from './DoubtSystem';
import LiveClassPortal from './LiveClassPortal';
import StudyMaterialManager from './StudyMaterialManager';

const StudentHome = () => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="glass-card p-10 col-span-2 relative overflow-hidden group border-white/5 bg-gradient-to-br from-slate-900 to-slate-950">
          <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 blur-[120px] -mr-48 -mt-48 group-hover:bg-cyan-500/10 transition-all duration-1000" />
          <div className="relative z-10">
            <h2 className="text-4xl font-display font-bold mb-4">Master your <span className="gold-text italic">Success.</span></h2>
            <p className="text-[#94a3b8] mb-8 max-w-md italic font-medium">Excellent work on your last Chemistry test! You scored in the top 5% of your batch.</p>
            <div className="flex flex-wrap items-center gap-4">
               <Link to="/student/live" className="btn-primary-gold !rounded-xl !px-10 flex items-center group">
                  <Play className="w-4 h-4 mr-2 fill-black" />
                  Join Live Class
               </Link>
               <button className="px-8 py-4 bg-white/5 border border-white/10 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-white/10 transition-all flex items-center">
                  <Clock className="w-4 h-4 mr-2" />
                  View Schedule
               </button>
            </div>
          </div>
        </div>
        
        <div className="glass-card p-8 flex flex-col justify-between border-white/5 bg-gradient-to-br from-amber-500/5 to-transparent">
          <div>
            <div className="flex items-center justify-between mb-8">
               <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Study Streak</span>
               <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-500 text-xs">🔥</div>
            </div>
            <div className="text-6xl font-display font-bold gold-text mb-2 tracking-tighter">14</div>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Days Continuous Learning</p>
          </div>
          <div className="pt-6 border-t border-white/5">
             <div className="flex -space-x-2">
                {[1,2,3,4].map(i => <div key={i} className="w-8 h-8 rounded-full border-2 border-slate-950 bg-slate-800" />)}
                <div className="w-8 h-8 rounded-full bg-slate-900 border-2 border-slate-950 flex items-center justify-center text-[8px] font-bold text-[#22d3ee]">+2k</div>
             </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Courses Active', value: '05', icon: BookOpen, color: 'text-blue-500' },
          { label: 'Live Today', value: '03', icon: Video, color: 'text-purple-500' },
          { label: 'Solved Mock', value: '12', icon: ClipboardList, color: 'text-emerald-500' },
          { label: 'Doubt Help', value: '24', icon: MessageCircle, color: 'text-amber-500' },
        ].map((stat, i) => (
          <div key={i} className="glass-card p-6 border-white/5 flex flex-col hover:border-[#22d3ee]/30 transition-all group">
            <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
               <stat.icon className={`w-5 h-5 ${stat.color}`} />
            </div>
            <div className="text-3xl font-display font-bold leading-none mb-2">{stat.value}</div>
            <div className="text-[10px] text-slate-500 font-black uppercase tracking-widest">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
         <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
               <h3 className="text-xl font-serif font-bold tracking-tight">Upcoming Live Sessions</h3>
               <button className="text-[10px] font-bold gold-text uppercase tracking-widest hover:underline">Full Timetable</button>
            </div>
            <div className="space-y-4">
               {[
                 { subject: 'Advanced Calculus', teacher: 'Harsh Gupta', time: '14:30', status: 'live' },
                 { subject: 'Quantum Physics', teacher: 'Dr. Vivek S.', time: '16:00', status: 'soon' },
                 { subject: 'Organic Chemistry', teacher: 'Neha M.', time: '17:30', status: 'locked' }
               ].map((item, i) => (
                 <div key={i} className="glass-card p-6 flex items-center justify-between border-white/5 hover:bg-white/[0.04] transition-all group">
                    <div className="flex items-center space-x-6">
                       <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center relative overflow-hidden">
                          <div className="absolute inset-0 bg-cyan-500/10" />
                          <Video className="w-6 h-6 text-slate-500 relative z-10" />
                       </div>
                       <div>
                          <p className="font-bold text-base mb-1 group-hover:text-[#22d3ee] transition-colors">{item.subject}</p>
                          <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest flex items-center gap-2">
                             {item.teacher} • <Clock className="w-3 h-3" /> {item.time} IST
                          </p>
                       </div>
                    </div>
                    {item.status === 'live' ? (
                       <Link to="/student/live" className="btn-primary-gold !px-6 !py-2.5 !text-[10px] ring-4 ring-amber-500/10">JOIN NOW</Link>
                    ) : ( 
                       <button className="text-[10px] font-black uppercase tracking-widest text-slate-500 px-6 py-2.5 border border-white/10 rounded-lg">Notify Me</button>
                    )}
                 </div>
               ))}
            </div>
         </div>

         <div className="space-y-6">
            <h3 className="text-xl font-serif font-bold tracking-tight">Recent Resources</h3>
            <div className="glass-card p-2 border-white/5">
                {[
                  { title: 'Thermodynamics Notes.pdf', size: '2.4 MB', type: 'PDF' },
                  { title: 'Integration Formulas.ppt', size: '1.1 MB', type: 'PPT' },
                  { title: 'Ionic Equilibrium.pdf', size: '3.8 MB', type: 'PDF' }
                ].map((file, i) => (
                  <div key={i} className="p-4 hover:bg-white/5 rounded-xl transition-all flex items-center justify-between group cursor-pointer">
                     <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center">
                           <FileText className="w-5 h-5 text-slate-600 group-hover:text-[#22d3ee]" />
                        </div>
                        <div>
                           <p className="text-sm font-bold truncate max-w-[140px]">{file.title}</p>
                           <p className="text-[9px] text-slate-500 font-bold tracking-widest">{file.size}</p>
                        </div>
                     </div>
                     <Download className="w-4 h-4 text-slate-700 group-hover:text-white" />
                  </div>
                ))}
            </div>
            <button className="w-full py-4 text-[10px] font-black uppercase border border-dashed border-white/10 rounded-2xl text-slate-600 hover:border-[#22d3ee]/30 hover:text-white transition-all">Go to Notes Library</button>
         </div>
      </div>
    </div>
  );
};

const studentMenuItems = [
  { to: '/student/dashboard', icon: LayoutDashboard, label: 'Overview' },
  { to: '/student/courses', icon: BookOpen, label: 'My Batches' },
  { to: '/student/live', icon: Video, label: 'Live Classes' },
  { to: '/student/notes', icon: FileText, label: 'Study Vault' },
  { to: '/student/doubts', icon: MessageCircle, label: 'Ask Doubts' },
  { to: '/student/tests', icon: ClipboardList, label: 'Mock Series' },
  { to: '/student/stats', icon: BarChart2, label: 'Progress' },
  { to: '/student/settings', icon: Settings, label: 'Profile' },
];

const StudentDashboard = () => {
  return (
    <DashboardLayout menuItems={studentMenuItems}>
      <Routes>
        <Route path="/" element={<StudentHome />} />
        <Route path="/dashboard" element={<StudentHome />} />
        <Route path="/live" element={<LiveClassPortal />} />
        <Route path="/doubts" element={<DoubtSystem role="student" />} />
        <Route path="/notes" element={<StudyMaterialManager />} />
        <Route path="*" element={<StudentHome />} />
      </Routes>
    </DashboardLayout>
  );
};

export default StudentDashboard;

