import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { BIHAR_BOARD_CURRICULUM } from '../lib/curriculum';
import Breadcrumbs from '../components/common/Breadcrumbs';
import * as LucideIcons from 'lucide-react';
import { 
  ArrowRight, 
  PlayCircle, 
  FileText, 
  Search, 
  Filter,
  MoreVertical,
  CheckCircle2
} from 'lucide-react';

const SubjectDetail = () => {
  const { subjectId } = useParams<{ subjectId: string }>();
  const subject = (BIHAR_BOARD_CURRICULUM as any)[subjectId || ''];

  if (!subject) return <div className="min-h-screen bg-[#020617] pt-40 px-6 text-center text-white">Subject Not Found</div>;

  const IconComponent = (LucideIcons as any)[subject.icon || 'Book'];

  return (
    <div className="min-h-screen bg-[#020617] pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <Breadcrumbs />

        <div className="grid lg:grid-cols-4 gap-12">
          {/* Sidebar Info */}
          <div className="lg:col-span-1 space-y-8">
             <div className="glass-card p-8 border-white/5 bg-gradient-to-br from-slate-900 to-slate-950">
                <div className="w-16 h-16 bg-[#22d3ee]/10 rounded-2xl flex items-center justify-center mb-6 border border-[#22d3ee]/20">
                   <IconComponent className="w-8 h-8 text-[#22d3ee]" />
                </div>
                <h1 className="text-3xl font-display font-black text-white mb-2">{subject.name}</h1>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-[4px] mb-6">NCERT ALIGNED</p>
                
                <div className="space-y-4 pt-6 border-t border-white/5">
                   <div className="flex justify-between items-center">
                      <span className="text-xs text-slate-500 font-bold">Total Chapters</span>
                      <span className="text-sm font-mono text-white">{subject.chapters?.length || 0}</span>
                   </div>
                   <div className="flex justify-between items-center">
                      <span className="text-xs text-slate-500 font-bold">Important Topics</span>
                      <span className="text-sm font-mono text-white">45+</span>
                   </div>
                   <div className="flex justify-between items-center">
                      <span className="text-xs text-slate-500 font-bold">PYQ Covered</span>
                      <span className="text-sm font-mono text-emerald-500">10 Years</span>
                   </div>
                </div>
             </div>

             <div className="glass-card p-6 border-white/5 bg-amber-500/5">
                <h3 className="text-[10px] font-black tracking-widest text-amber-500 uppercase mb-4">Master Section</h3>
                <div className="space-y-3">
                   <button className="w-full p-4 bg-white/5 rounded-xl text-left hover:bg-white/10 transition-all border border-white/5 flex items-center justify-between group">
                      <div className="flex items-center gap-3">
                         <FileText className="w-4 h-4 text-amber-500" />
                         <span className="text-xs font-bold">Formula Sheet</span>
                      </div>
                      <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all" />
                   </button>
                   <button className="w-full p-4 bg-white/5 rounded-xl text-left hover:bg-white/10 transition-all border border-white/5 flex items-center justify-between group">
                      <div className="flex items-center gap-3">
                         <PlayCircle className="w-4 h-4 text-amber-500" />
                         <span className="text-xs font-bold">One Shot Videos</span>
                      </div>
                      <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all" />
                   </button>
                </div>
             </div>
          </div>

          {/* Main Content: Chapters List */}
          <div className="lg:col-span-3 space-y-8">
             <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="relative flex-1 group">
                   <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                   <input 
                     type="text" 
                     placeholder={`Search within ${subject.name}...`}
                     className="w-full pl-12 pr-6 py-4 bg-white/3 border border-white/5 rounded-2xl focus:outline-none focus:border-[#22d3ee]/50 transition-all text-sm"
                   />
                </div>
                <div className="flex items-center space-x-2">
                   <button className="p-4 bg-white/5 border border-white/5 rounded-xl text-slate-500 hover:text-white transition-all"><Filter className="w-4 h-4" /></button>
                   <button className="p-4 bg-white/10 border border-[#22d3ee]/20 text-[#22d3ee] rounded-xl text-xs font-black uppercase tracking-widest">In Progress</button>
                </div>
             </div>

             <div className="space-y-4">
                {subject.chapters?.map((chapter: any, index: number) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link 
                      to={`/class-12/${subjectId}/${chapter.slug}`}
                      className="group flex flex-col md:flex-row md:items-center justify-between p-6 glass-card border-white/5 hover:border-[#22d3ee]/30 transition-all duration-500 hover:bg-white/[0.04]"
                    >
                       <div className="flex items-center space-x-6 mb-4 md:mb-0">
                          <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center font-mono font-bold text-[#22d3ee] border border-white/5 group-hover:bg-[#22d3ee] group-hover:text-black transition-all duration-500">
                             {index + 1}
                          </div>
                          <div>
                             <h3 className="text-base font-bold text-white mb-1 group-hover:text-[#22d3ee] transition-colors">{chapter.name}</h3>
                             <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest flex items-center gap-3">
                                NCERT Chapter • <span className="text-[#22d3ee]/60">12 Topics</span> • <span className="text-[#22d3ee]/60">4 Videos</span>
                             </p>
                          </div>
                       </div>
                       
                       <div className="flex items-center space-x-6">
                          <div className="hidden md:flex flex-col items-end">
                             <div className="flex items-center gap-2 mb-1">
                                <span className="text-[8px] font-black uppercase tracking-widest text-slate-600">Progress</span>
                                <span className="text-[10px] font-mono text-emerald-500">100%</span>
                             </div>
                             <div className="w-24 h-1 bg-white/5 rounded-full overflow-hidden">
                                <div className="h-full bg-emerald-500 w-full" />
                             </div>
                          </div>
                          <CheckCircle2 className="w-5 h-5 text-emerald-500 opacity-60" />
                          <ArrowRight className="w-5 h-5 text-slate-700 group-hover:text-[#22d3ee] group-hover:translate-x-1 transition-all" />
                       </div>
                    </Link>
                  </motion.div>
                ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubjectDetail;
