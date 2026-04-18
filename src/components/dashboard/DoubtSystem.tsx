import React, { useState } from 'react';
import { 
  Send, 
  Image as ImageIcon, 
  Paperclip, 
  CheckCircle2, 
  Clock, 
  Search,
  MoreVertical,
  Plus
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const DoubtSystem = ({ role = 'student' }: { role?: 'student' | 'teacher' }) => {
  const [selectedThread, setSelectedThread] = useState<number | null>(null);
  const [message, setMessage] = useState('');

  const threads = [
    { id: 1, student: 'Aryan Sharma', subject: 'Physics', chapter: 'Quantum Mechanics', lastMsg: 'Sir, I have a doubt in Heisenberg Uncertainty Principle...', status: 'unresolved', time: '10 mins ago' },
    { id: 2, student: 'Isha Verma', subject: 'Mathematics', chapter: 'Complex Numbers', lastMsg: 'Thank you sir, understood.', status: 'resolved', time: '2 hours ago' },
    { id: 3, student: 'Rahul Malik', subject: 'Chemistry', chapter: 'Organic Synthesis', lastMsg: 'Attached the screenshot of the mechanism.', status: 'unresolved', time: 'Yesterday' },
  ];

  return (
    <div className="flex h-[calc(100vh-140px)] glass-card border-white/5 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Sidebar: Threads List */}
      <div className="w-80 border-r border-white/5 flex flex-col bg-slate-900/40">
        <div className="p-6 border-b border-white/5 flex items-center justify-between">
           <h2 className="text-xl font-display font-bold">Doubts</h2>
           <button className="p-2 bg-[#22d3ee] text-black rounded-lg hover:rotate-90 transition-all duration-300">
              <Plus className="w-4 h-4" />
           </button>
        </div>
        <div className="p-4 border-b border-white/5">
           <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-[#22d3ee] transition-colors" />
              <input 
                type="text" 
                placeholder="Search doubts..."
                className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#22d3ee] transition-all text-xs"
              />
           </div>
        </div>
        <div className="flex-1 overflow-y-auto custom-scrollbar">
           {threads.map((t) => (
             <button 
               key={t.id}
               onClick={() => setSelectedThread(t.id)}
               className={`w-full p-6 text-left border-b border-white/5 transition-all hover:bg-white/5 relative ${selectedThread === t.id ? 'bg-white/10 border-l-4 border-l-[#22d3ee]' : ''}`}
             >
                <div className="flex justify-between items-start mb-2">
                   <p className="text-xs font-black text-slate-500 uppercase tracking-widest">{t.subject}</p>
                   <span className="text-[8px] font-mono text-slate-600">{t.time}</span>
                </div>
                <h3 className="text-sm font-bold text-white mb-1">{t.student}</h3>
                <p className="text-[10px] text-[#22d3ee] mb-2 font-black uppercase tracking-widest">{t.chapter}</p>
                <p className="text-xs text-slate-400 line-clamp-1 italic">"{t.lastMsg}"</p>
                {t.status === 'resolved' && (
                  <div className="absolute top-6 right-6">
                     <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  </div>
                )}
             </button>
           ))}
        </div>
      </div>

      {/* Main: Chat Area */}
      {selectedThread ? (
        <div className="flex-1 flex flex-col bg-[#020617]/40">
           {/* Chat Header */}
           <div className="p-6 border-b border-white/5 flex items-center justify-between bg-white/5 backdrop-blur-md">
              <div className="flex items-center space-x-4">
                 <div className="w-12 h-12 rounded-2xl bg-slate-800" />
                 <div>
                    <h3 className="font-bold">Aryan Sharma</h3>
                    <p className="text-[10px] text-[#22d3ee] uppercase tracking-widest font-black">Online • Physics Doubt</p>
                 </div>
              </div>
              <div className="flex items-center space-x-2">
                 <button className="btn-outline-glass !px-4 !py-2 text-[10px] !rounded-lg hover:!text-emerald-500 hover:!border-emerald-500/30">MARK RESOLVED</button>
                 <button className="p-2 text-slate-500 hover:text-white"><MoreVertical className="w-5 h-5" /></button>
              </div>
           </div>

           {/* Messages Section */}
           <div className="flex-1 overflow-y-auto p-12 space-y-8 custom-scrollbar">
              <div className="flex flex-col items-center">
                 <span className="text-[9px] font-black uppercase tracking-[4px] text-slate-600 bg-white/5 px-4 py-1.5 rounded-full border border-white/5">Doubt Raised Today • 10:15 AM</span>
              </div>
              
              <div className="flex justify-start">
                 <div className="max-w-lg">
                    <div className="p-6 bg-white/5 border border-white/5 rounded-3xl rounded-tl-none text-sm leading-relaxed text-slate-300">
                       Hello Sir! I was studying the Heisenberg Principle. Can we practically measure displacement for large objects like a car with zero uncertainty?
                    </div>
                    <span className="text-[8px] text-slate-600 font-mono mt-2 ml-1">10:16 AM</span>
                 </div>
              </div>

              <div className="flex justify-end">
                 <div className="max-w-lg">
                    <div className="p-6 bg-[#22d3ee]/10 border border-[#22d3ee]/30 rounded-3xl rounded-tr-none text-sm leading-relaxed text-[#22d3ee]">
                       Great question, Aryan! In theory, yes the principle applies. But because the mass (m) is so large, the uncertainty in velocity becomes negligible (very tiny). Let's discuss this in today's live session!
                    </div>
                    <div className="flex justify-end items-center gap-2 mt-2 mr-1">
                       <CheckCircle2 className="w-3 h-3 text-[#22d3ee]" />
                       <span className="text-[8px] text-[#22d3ee] font-mono">READ 10:20 AM</span>
                    </div>
                 </div>
              </div>
           </div>

           {/* Input Area */}
           <div className="p-8 bg-black/40 border-t border-white/5">
              <div className="flex items-center space-x-4">
                 <div className="flex space-x-1">
                    <button className="p-3 text-slate-500 hover:text-[#22d3ee] transition-colors"><ImageIcon className="w-5 h-5" /></button>
                    <button className="p-3 text-slate-500 hover:text-[#22d3ee] transition-colors"><Paperclip className="w-5 h-5" /></button>
                 </div>
                 <div className="flex-1 relative group">
                    <input 
                      type="text" 
                      placeholder="Type your response..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full pl-6 pr-14 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-[#22d3ee] transition-all text-sm"
                    />
                    <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2.5 bg-[#22d3ee] text-black rounded-xl hover:scale-105 transition-all">
                       <Send className="w-5 h-5" />
                    </button>
                 </div>
              </div>
           </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center space-y-6 opacity-40">
           <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center animate-pulse">
              <MessageCircle className="w-10 h-10 text-slate-500" />
           </div>
           <p className="text-xs font-black uppercase tracking-[6px] text-slate-500">Select a doubt thread to begin</p>
        </div>
      )}
    </div>
  );
};

const MessageCircle = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </svg>
);

export default DoubtSystem;
