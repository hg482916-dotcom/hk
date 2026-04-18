import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { BIHAR_BOARD_CURRICULUM } from '../lib/curriculum';
import Breadcrumbs from '../components/common/Breadcrumbs';
import { 
  Play, 
  FileText, 
  HelpCircle, 
  ChevronRight, 
  CheckCircle2, 
  Lock,
  ArrowLeft,
  BookOpen
} from 'lucide-react';
import Navbar from '../components/layout/Navbar';

const ChapterDetail = () => {
  const { subjectId, chapterSlug } = useParams<{ subjectId: string, chapterSlug: string }>();
  const subject = (BIHAR_BOARD_CURRICULUM as any)[subjectId || ''];
  const chapter = subject?.chapters.find((c: any) => c.slug === chapterSlug);
  
  const [activeTopic, setActiveTopic] = useState(0);

  if (!chapter) return <div className="min-h-screen bg-[#020617] pt-40 text-center text-white">Chapter Not Found</div>;

  const topics = [
    { title: 'Introduction & Basics', status: 'completed' },
    { title: 'Core Concepts & Theories', status: 'current' },
    { title: 'Mathematical Derivations', status: 'locked' },
    { title: 'Solved Examples & PYQ', status: 'locked' },
    { title: 'Summary & Revision', status: 'locked' },
  ];

  return (
    <div className="min-h-screen bg-[#020617] text-white">
      <Navbar />
      
      <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
        <Breadcrumbs />

        <div className="grid lg:grid-cols-12 gap-12">
          {/* Sidebar: Topic Navigation */}
          <div className="lg:col-span-4 space-y-6">
             <div className="glass-card border-white/5 overflow-hidden sticky top-32">
                <div className="p-6 bg-white/5 border-b border-white/5">
                   <h2 className="text-sm font-black uppercase tracking-widest text-[#22d3ee]">Chapter Content</h2>
                   <p className="text-[10px] text-slate-500 mt-1 uppercase font-bold tracking-widest">{chapter.name}</p>
                </div>
                <div className="p-2">
                   {topics.map((topic, i) => (
                     <button
                       key={i}
                       onClick={() => setActiveTopic(i)}
                       className={`w-full p-4 rounded-xl text-left flex items-center justify-between transition-all group ${
                         activeTopic === i ? 'bg-[#22d3ee]/10 border border-[#22d3ee]/30' : 'hover:bg-white/5'
                       }`}
                     >
                        <div className="flex items-center space-x-4">
                           <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-mono text-xs ${
                             activeTopic === i ? 'bg-[#22d3ee] text-black' : 'bg-white/5 text-slate-500'
                           }`}>
                              {i + 1}
                           </div>
                           <div>
                              <p className={`text-xs font-bold transition-colors ${activeTopic === i ? 'text-[#22d3ee]' : 'text-slate-400'}`}>
                                 {topic.title}
                              </p>
                           </div>
                        </div>
                        {topic.status === 'completed' ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                        ) : topic.status === 'locked' ? (
                          <Lock className="w-3.5 h-3.5 text-slate-700" />
                        ) : (
                          <div className="w-2 h-2 bg-[#22d3ee] rounded-full animate-pulse" />
                        )}
                     </button>
                   ))}
                </div>
                <div className="p-6 bg-slate-900/40 border-t border-white/5">
                   <button className="btn-primary-cyan w-full !text-[10px] !py-3">CHAPTER TEST</button>
                </div>
             </div>
          </div>

          {/* Main Content: Topic Resources */}
          <div className="lg:col-span-8 space-y-8">
             <header>
                <div className="flex items-center space-x-4 mb-4">
                   <span className="text-[10px] font-black tracking-[4px] text-[#22d3ee] uppercase bg-[#22d3ee]/10 px-4 py-1.5 rounded-full border border-[#22d3ee]/30">TOPIC {activeTopic + 1}</span>
                   <span className="h-[1px] flex-1 bg-white/5" />
                </div>
                <h1 className="text-4xl font-display font-black mb-6">{topics[activeTopic].title}</h1>
                <p className="text-slate-400 leading-relaxed text-lg italic border-l-4 border-white/10 pl-6">
                   Deep dive into the fundamental principles of {chapter.name}. Mastering this topic is essential for Bihar Board scoring.
                </p>
             </header>

             <div className="grid md:grid-cols-2 gap-6">
                {/* Video Resource */}
                <div className="glass-card p-8 border-white/5 bg-gradient-to-br from-slate-900 to-slate-950 group hover:border-[#22d3ee]/30 transition-all cursor-pointer">
                   <div className="w-12 h-12 bg-red-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-all">
                      <Play className="w-6 h-6 text-red-500 fill-red-500" />
                   </div>
                   <h3 className="font-bold text-lg mb-2">Video Lecture</h3>
                   <p className="text-xs text-slate-500 mb-6">Learn concepts through visual animations and expert explanations.</p>
                   <button className="text-[10px] font-black text-[#22d3ee] uppercase tracking-widest flex items-center group-hover:gap-2 transition-all">
                      WATCH NOW <ChevronRight className="w-4 h-4 ml-1" />
                   </button>
                </div>

                {/* PDF Resource */}
                <div className="glass-card p-8 border-white/5 bg-gradient-to-br from-slate-900 to-slate-950 group hover:border-emerald-500/30 transition-all cursor-pointer">
                   <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-all">
                      <FileText className="w-6 h-6 text-emerald-500" />
                   </div>
                   <h3 className="font-bold text-lg mb-2">Handwritten Notes</h3>
                   <p className="text-xs text-slate-500 mb-6">Curated notes specifically optimized for Bihar Board exam format.</p>
                   <button className="text-[10px] font-black text-emerald-500 uppercase tracking-widest flex items-center group-hover:gap-2 transition-all">
                      DOWNLOAD PDF <ChevronRight className="w-4 h-4 ml-1" />
                   </button>
                </div>
             </div>

             <div className="glass-card p-8 border-white/5">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                   <HelpCircle className="w-5 h-5 text-[#22d3ee]" /> Practice Questions
                </h3>
                <div className="space-y-4">
                   {[1,2,3].map(i => (
                     <div key={i} className="p-6 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-all flex items-center justify-between">
                        <span className="text-sm text-slate-300">Question {i}: Define the core theorem of {chapter.name}.</span>
                        <div className="px-3 py-1 bg-white/5 rounded-full text-[9px] font-black text-slate-500 uppercase tracking-widest">PYQ 2023</div>
                     </div>
                   ))}
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChapterDetail;
