import React, { useState } from 'react';
import { 
  MessageCircle, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  Filter,
  Search,
  MoreVertical,
  User,
  ExternalLink
} from 'lucide-react';

const SupportManager = () => {
  const [filter, setFilter] = useState('all');

  const tickets = [
    { id: 'TKT-1002', user: 'Amit S.', type: 'Fee Issue', subject: 'Transaction failed but amount deducted', status: 'pending', priority: 'high', time: '10m ago' },
    { id: 'TKT-1001', user: 'Priya R.', type: 'Academic', subject: 'Not able to access Physics Lecture 4', status: 'active', priority: 'medium', time: '2h ago' },
    { id: 'TKT-0998', user: 'Vikram K.', type: 'Technical', subject: 'App crashing on iOS 17', status: 'resolved', priority: 'low', time: 'Yesterday' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center justify-between">
         <h2 className="text-3xl font-display font-bold">Complaints & Tickets</h2>
         <div className="flex bg-white/5 border border-white/10 rounded-xl overflow-hidden p-1">
            {['all', 'pending', 'resolved'].map(f => (
              <button 
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${filter === f ? 'bg-[#22d3ee] text-black shadow-lg shadow-[#22d3ee]/20' : 'text-slate-500 hover:text-white'}`}
              >
                {f}
              </button>
            ))}
         </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
         <div className="lg:col-span-3 space-y-4">
            <div className="glass-card border-white/5 overflow-hidden">
               <div className="p-6 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
                  <div className="relative group flex-1 mr-8">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <input 
                      type="text" 
                      placeholder="Filter by ID, User or Subject..."
                      className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs focus:outline-none focus:border-[#22d3ee] transition-all"
                    />
                  </div>
                  <button className="flex items-center gap-2 text-[10px] font-black uppercase text-slate-500 hover:text-white transition-colors">
                     <Filter className="w-4 h-4" />
                     Advanced Filters
                  </button>
               </div>
               
               <div className="divide-y divide-white/5">
                  {tickets.map(t => (
                    <div key={t.id} className="p-6 flex items-center justify-between group hover:bg-white/[0.02] transition-all">
                       <div className="flex items-center space-x-6 flex-1">
                          <div className={`p-3 rounded-2xl bg-white/5 group-hover:scale-110 transition-transform ${t.status === 'pending' ? 'text-orange-500' : t.status === 'active' ? 'text-cyan-400' : 'text-emerald-500'}`}>
                             {t.status === 'pending' ? <AlertCircle className="w-6 h-6" /> : t.status === 'active' ? <Clock className="w-6 h-6" /> : <CheckCircle2 className="w-6 h-6" />}
                          </div>
                          <div className="min-w-0">
                             <div className="flex items-center gap-2 mb-1">
                                <span className="text-[10px] font-mono font-bold text-slate-500">{t.id}</span>
                                <span className={`text-[8px] font-black uppercase tracking-wider px-2 py-0.5 rounded ${t.priority === 'high' ? 'bg-red-500/10 text-red-500' : t.priority === 'medium' ? 'bg-amber-500/10 text-amber-500' : 'bg-slate-500/10 text-slate-500'}`}>{t.priority}</span>
                             </div>
                             <h4 className="font-bold text-sm truncate">{t.subject}</h4>
                             <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">Requested by {t.user} • {t.type} • {t.time}</p>
                          </div>
                       </div>
                       <div className="flex items-center space-x-3 ml-8">
                          <button className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all opacity-0 group-hover:opacity-100">Quick View</button>
                          <button className="p-2 text-slate-500 hover:text-white"><MoreVertical className="w-5 h-5" /></button>
                       </div>
                    </div>
                  ))}
               </div>
            </div>
         </div>

         <div className="space-y-6">
            <div className="glass-card p-6 border-white/5 bg-gradient-to-br from-[#22d3ee]/5 to-transparent">
               <h3 className="text-sm font-black uppercase tracking-widest text-white mb-6">Support Analytics</h3>
               <div className="space-y-8">
                  <div>
                    <div className="flex justify-between items-end mb-2">
                       <span className="text-[10px] font-black uppercase text-slate-500">Avg. Response Time</span>
                       <span className="text-lg font-display font-bold text-cyan-400">42m</span>
                    </div>
                    <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                       <div className="w-3/4 h-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.5)]" />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between items-end mb-2">
                       <span className="text-[10px] font-black uppercase text-slate-500">CSAT Score</span>
                       <span className="text-lg font-display font-bold text-emerald-400">4.8/5.0</span>
                    </div>
                    <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                       <div className="w-[90%] h-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.5)]" />
                    </div>
                  </div>
               </div>
            </div>

            <div className="glass-card p-6 border-white/5">
                <h3 className="text-sm font-black uppercase tracking-widest text-white mb-6">Online Support Agents</h3>
                <div className="space-y-4">
                   {[
                     { name: 'Sameer J.', status: 'online' },
                     { name: 'Kavita L.', status: 'online' },
                     { name: 'Nitesh M.', status: 'busy' }
                   ].map(agent => (
                     <div key={agent.name} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                           <div className="w-8 h-8 rounded-full bg-slate-800" />
                           <span className="text-xs font-bold">{agent.name}</span>
                        </div>
                        <span className={`w-2 h-2 rounded-full ${agent.status === 'online' ? 'bg-emerald-500' : 'bg-orange-500'}`} />
                     </div>
                   ))}
                </div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default SupportManager;
