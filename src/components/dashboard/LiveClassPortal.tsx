import React, { useState } from 'react';
import { 
  Video, 
  Mic, 
  Settings, 
  Hand, 
  MessageSquare, 
  Users, 
  X,
  Send,
  Monitor,
  Layout,
  Share2,
  MoreVertical,
  Circle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const LiveClassPortal = ({ sessionTitle = "Advanced Quantum Mechanics - Ch 4", teacherName = "Harsh Gupta" }) => {
  const [chatOpen, setChatOpen] = useState(true);
  const [activeTab, setActiveTab] = useState<'chat' | 'doubts' | 'resources'>('chat');
  const [message, setMessage] = useState('');
  const [isHandRaised, setIsHandRaised] = useState(false);

  return (
    <div className="flex h-screen bg-[#020617] text-white overflow-hidden font-sans">
      {/* Main Stream Area */}
      <div className="flex-1 flex flex-col relative">
        {/* Stream Header */}
        <div className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between p-6 bg-gradient-to-b from-black/80 to-transparent">
          <div className="flex items-center space-x-4">
            <div className="bg-red-500 text-white px-2 py-0.5 rounded text-[10px] font-bold uppercase flex items-center gap-1.5 ring-4 ring-red-500/20">
              <Circle className="w-2 h-2 fill-current animate-pulse" />
              LIVE
            </div>
            <div>
              <h1 className="text-sm font-bold tracking-tight">{sessionTitle}</h1>
              <p className="text-[10px] text-[#94a3b8] uppercase tracking-widest font-bold">Inst: {teacherName}</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
             <div className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg flex items-center space-x-2 text-xs font-bold">
                <Users className="w-3 h-3 text-[#22d3ee]" />
                <span>1,248 attending</span>
             </div>
             <button className="p-2 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-all">
                <Settings className="w-4 h-4 text-[#94a3b8]" />
             </button>
          </div>
        </div>

        {/* The "Blackboard" or Teacher Stream */}
        <div className="flex-1 bg-slate-900/50 flex items-center justify-center relative overflow-hidden">
           <div className="absolute inset-0 elegant-gradient-bg opacity-30" />
           <div className="relative z-10 w-full max-w-5xl aspect-video glass-card border-none shadow-[0_0_100px_rgba(34,211,238,0.05)] flex flex-col">
              {/* Fake Content Area */}
              <div className="flex-1 p-12 flex flex-col justify-center">
                 <motion.h2 
                   initial={{ opacity: 0, x: -20 }}
                   animate={{ opacity: 1, x: 0 }}
                   className="text-4xl font-serif mb-6 gold-text italic"
                 >
                   Heisenberg Uncertainty Principle
                 </motion.h2>
                 <motion.div 
                   initial={{ opacity: 0 }}
                   animate={{ opacity: 1 }}
                   transition={{ delay: 0.5 }}
                   className="text-5xl font-mono leading-relaxed"
                 >
                    Δx · Δp ≥ ℏ / 2
                 </motion.div>
                 <div className="mt-12 p-6 border-l-2 border-[#22d3ee] bg-[#22d3ee]/5 rounded-r-xl">
                    <p className="text-[#94a3b8] italic">"You cannot simultaneously know the exact position and momentum of a particle."</p>
                 </div>
              </div>
              {/* Small Picture in Picture for Teacher */}
              <div className="absolute bottom-6 right-6 w-48 h-32 glass-card overflow-hidden shadow-2xl ring-2 ring-[#22d3ee]/20">
                 <img src="https://picsum.photos/seed/harsh/200/150" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                 <div className="absolute bottom-2 left-2 text-[8px] font-bold bg-black/60 px-1.5 py-0.5 rounded text-white tracking-widest uppercase">HARSH GUPTA</div>
              </div>
           </div>
        </div>

        {/* Control Bar */}
        <div className="h-24 bg-black/40 backdrop-blur-xl border-t border-white/5 flex items-center justify-center px-10 relative z-30">
           <div className="flex items-center space-x-6">
              <button className="p-4 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-all group">
                 <Mic className="w-6 h-6 text-[#94a3b8] group-hover:text-white" />
              </button>
              <button className="p-4 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-all group">
                 <Video className="w-6 h-6 text-[#94a3b8] group-hover:text-white" />
              </button>
              <button className="p-4 rounded-full bg-[#f59e0b] text-black hover:opacity-90 active:scale-95 transition-all shadow-lg shadow-[#f59e0b]/20">
                 <Monitor className="w-6 h-6" />
              </button>
              <button 
                onClick={() => setIsHandRaised(!isHandRaised)}
                className={`p-4 rounded-full border transition-all ${isHandRaised ? 'bg-[#22d3ee] border-[#22d3ee] text-black shadow-lg shadow-[#22d3ee]/30 animate-bounce' : 'bg-white/5 border-white/10 text-[#94a3b8] hover:bg-white/10'}`}
              >
                 <Layout className="w-6 h-6" />
              </button>
              <div className="w-px h-8 bg-white/10 mx-2" />
              <button className="p-4 rounded-full bg-red-500/10 text-red-500 border border-red-500/20 hover:bg-red-500 hover:text-white transition-all">
                 <X className="w-6 h-6" />
              </button>
           </div>
           
           <div className="absolute left-10 flex items-center space-x-4">
              <button className="p-2 text-[#94a3b8] hover:text-white transition-colors">
                 <Share2 className="w-5 h-5" />
              </button>
              <button className="p-2 text-[#94a3b8] hover:text-white transition-colors">
                 <MoreVertical className="w-5 h-5" />
              </button>
           </div>
           
           <div className="absolute right-10 flex items-center space-x-4">
              <button 
                onClick={() => setChatOpen(!chatOpen)}
                className={`p-3 rounded-xl transition-all ${chatOpen ? 'bg-[#22d3ee]/20 text-[#22d3ee] border border-[#22d3ee]/30' : 'bg-white/5 text-[#94a3b8] hover:text-white'}`}
              >
                 <MessageSquare className="w-5 h-5" />
              </button>
           </div>
        </div>
      </div>

      {/* Side Panel (Chat / Doubts) */}
      <AnimatePresence>
        {chatOpen && (
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="w-96 bg-[#020617] border-l border-white/5 flex flex-col relative z-40"
          >
            <div className="p-6 border-b border-white/5 shrink-0 flex items-center justify-between">
               <div className="flex space-x-4">
                  {['chat', 'doubts'].map((tab) => (
                    <button 
                      key={tab}
                      onClick={() => setActiveTab(tab as any)}
                      className={`text-[10px] font-bold uppercase tracking-widest transition-all px-2 py-1 relative ${activeTab === tab ? 'text-[#22d3ee]' : 'text-slate-500 hover:text-white'}`}
                    >
                       {tab}
                       {activeTab === tab && (
                         <motion.div layoutId="tab-underline" className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#22d3ee]" />
                       )}
                    </button>
                  ))}
               </div>
               <button onClick={() => setChatOpen(false)} className="p-1 hover:bg-white/5 rounded">
                  <X className="w-4 h-4 text-slate-500" />
               </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
               {activeTab === 'chat' ? (
                 <>
                   {[
                     { user: 'Aryan Sharma', text: 'Sir, what happens if the particle has zero momentum?', time: '12:02' },
                     { user: 'Isha Verma', text: 'Does it apply to macroscopic objects too?', time: '12:03' },
                     { user: 'System', text: 'Teacher shared a resource: Principle_Notes.pdf', type: 'system' }
                   ].map((msg, idx) => (
                     <div key={idx} className={`${msg.type === 'system' ? 'text-center' : ''}`}>
                        {msg.type === 'system' ? (
                          <span className="text-[10px] font-bold text-[#22d3ee] bg-[#22d3ee]/10 px-3 py-1 rounded-full uppercase tracking-widest">{msg.text}</span>
                        ) : (
                          <div className="space-y-1">
                             <div className="flex justify-between items-center px-1">
                                <span className="text-[10px] font-bold text-[#94a3b8] uppercase tracking-wide">{msg.user}</span>
                                <span className="text-[8px] text-slate-600 font-mono">{msg.time}</span>
                             </div>
                             <div className="p-3 bg-white/5 border border-white/5 rounded-2xl rounded-tl-none text-xs leading-relaxed">
                                {msg.text}
                             </div>
                          </div>
                        )}
                     </div>
                   ))}
                 </>
               ) : (
                 <div className="flex flex-col items-center justify-center h-full text-center space-y-4 opacity-50">
                    <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center">
                       <MessageSquare className="w-8 h-8 text-[#94a3b8]" />
                    </div>
                    <p className="text-xs font-bold uppercase tracking-widest text-[#94a3b8]">No Doubts Raised Yet</p>
                    <button className="text-[10px] font-bold text-[#22d3ee] underline underline-offset-4">ASK A DOUBT</button>
                 </div>
               )}
            </div>

            <div className="p-6 bg-black/40 border-t border-white/5 shrink-0">
               <div className="relative group">
                  <input 
                    type="text" 
                    placeholder={activeTab === 'chat' ? "Type a message..." : "Describe your doubt..."}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full pl-4 pr-12 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#22d3ee] transition-all text-xs"
                  />
                  <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-[#22d3ee] text-black rounded-lg hover:scale-105 transition-all">
                     <Send className="w-4 h-4" />
                  </button>
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LiveClassPortal;
