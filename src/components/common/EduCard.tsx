import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, BookOpen, Video, FileText, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

interface EduCardProps {
  title: string;
  subtitle?: string;
  tagline?: string;
  icon: React.ReactNode;
  path: string;
  stats?: {
    chapters?: number;
    notes?: number;
    videos?: number;
  };
  progress?: number;
  isLocked?: boolean;
}

const EduCard: React.FC<EduCardProps> = ({ 
  title, 
  subtitle, 
  tagline, 
  icon, 
  path, 
  stats, 
  progress = 0,
  isLocked = false 
}) => {
  return (
    <Link to={isLocked ? '#' : path} className={`block group relative ${isLocked ? 'cursor-not-allowed opacity-70' : ''}`}>
      <motion.div 
        whileHover={isLocked ? {} : { y: -8, scale: 1.02 }}
        className="h-full glass-card border-white/5 p-8 relative overflow-hidden group-hover:border-[#22d3ee]/30 transition-all duration-500"
      >
        {/* Background Decorative Pattern */}
        <div className="absolute -right-4 -top-4 w-32 h-32 bg-[#22d3ee]/5 rounded-full blur-3xl group-hover:bg-[#22d3ee]/10 transition-colors duration-500"></div>
        
        <div className="relative z-10">
          <div className="flex justify-between items-start mb-6">
            <div className="w-14 h-14 bg-slate-800/50 rounded-2xl flex items-center justify-center border border-white/5 group-hover:border-[#22d3ee]/50 group-hover:bg-[#22d3ee]/10 transition-all duration-500">
              <div className="group-hover:scale-110 transition-transform duration-500 text-[#22d3ee]">
                {icon}
              </div>
            </div>
            {progress > 0 && (
              <div className="flex items-center space-x-2 bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
                <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                <span className="text-[10px] font-black tracking-widest text-emerald-500 uppercase">{progress}%</span>
              </div>
            )}
          </div>

          <h3 className="text-xl font-display font-bold text-white mb-2 group-hover:text-[#22d3ee] transition-colors">{title}</h3>
          
          {subtitle && (
            <p className="text-[10px] font-black tracking-[3px] text-slate-500 uppercase mb-4">{subtitle}</p>
          )}

          {tagline && (
            <p className="text-sm text-slate-400 mb-8 line-clamp-2 italic">"{tagline}"</p>
          )}

          {stats && (
            <div className="flex items-center space-x-6 py-6 border-t border-white/5">
              <div className="flex flex-col">
                <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest mb-1 flex items-center">
                  <BookOpen className="w-3 h-3 mr-1.5 opacity-40" /> Chapters
                </span>
                <span className="text-sm font-mono text-white">{stats.chapters || 0}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest mb-1 flex items-center">
                  <FileText className="w-3 h-3 mr-1.5 opacity-40" /> Notes
                </span>
                <span className="text-sm font-mono text-white">{stats.notes || 0}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest mb-1 flex items-center">
                  <Video className="w-3 h-3 mr-1.5 opacity-40" /> Videos
                </span>
                <span className="text-sm font-mono text-white">{stats.videos || 0}</span>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between mt-4">
             <div className="h-[2px] w-12 bg-white/10 group-hover:w-full group-hover:bg-[#22d3ee]/30 transition-all duration-700"></div>
             <ArrowRight className="w-5 h-5 text-[#22d3ee] opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 ml-4" />
          </div>
        </div>

        {/* Locked Overlay */}
        {isLocked && (
          <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-[2px] flex items-center justify-center">
            <div className="text-center group-hover:scale-110 transition-transform">
              <div className="w-12 h-12 bg-black/40 rounded-full flex items-center justify-center mx-auto mb-3 border border-white/10">
                <ArrowRight className="w-5 h-5 text-slate-500 rotate-45" />
              </div>
              <span className="text-[10px] font-black tracking-[4px] text-slate-500 uppercase">Coming Soon</span>
            </div>
          </div>
        )}
      </motion.div>
    </Link>
  );
};

export default EduCard;
