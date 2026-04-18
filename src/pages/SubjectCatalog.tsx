import React from 'react';
import { motion } from 'motion/react';
import { BIHAR_BOARD_CURRICULUM } from '../lib/curriculum';
import EduCard from '../components/common/EduCard';
import * as LucideIcons from 'lucide-react';
import Breadcrumbs from '../components/common/Breadcrumbs';

const SubjectCatalog = () => {
  const subjects = Object.entries(BIHAR_BOARD_CURRICULUM).map(([key, data]: [string, any]) => ({
    id: key,
    ...data
  }));

  return (
    <div className="min-h-screen bg-[#020617] pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <Breadcrumbs />
        
        <header className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-8"
          >
            <div>
              <h1 className="text-5xl font-display font-black text-white mb-4 tracking-tight">
                CLASS 12 <span className="gold-text italic">CURRICULUM</span>
              </h1>
              <p className="text-slate-400 text-lg max-w-2xl font-medium italic border-l-4 border-[#22d3ee] pl-6">
                Bihar Board Class XII - Science (PCM), Hindi & English. Structured learning materials with NCERT alignment.
              </p>
            </div>
            <div className="flex gap-4">
              <div className="bg-white/5 border border-white/10 px-6 py-4 rounded-2xl flex flex-col items-center">
                 <span className="text-[10px] font-black tracking-widest text-[#22d3ee] uppercase mb-1">Total Subjects</span>
                 <span className="text-2xl font-mono text-white">05</span>
              </div>
              <div className="bg-white/5 border border-white/10 px-6 py-4 rounded-2xl flex flex-col items-center">
                 <span className="text-[10px] font-black tracking-widest text-emerald-500 uppercase mb-1">Batch Valid</span>
                 <span className="text-2xl font-mono text-white">2025</span>
              </div>
            </div>
          </motion.div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {subjects.map((subject, index) => {
            const IconComponent = (LucideIcons as any)[subject.icon || 'Book'];
            return (
              <motion.div
                key={subject.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <EduCard
                  title={subject.name}
                  subtitle="Board Preparation"
                  tagline={subject.id === 'physics' ? "From Coulomb's Law to Semiconductors." : subject.id === 'mathematics' ? "Calculus, Algebra and Probability." : "Comprehensive board resources."}
                  icon={<IconComponent className="w-8 h-8" />}
                  path={`/class-12/${subject.id}`}
                  stats={{
                    chapters: subject.chapters?.length || 15,
                    notes: 40,
                    videos: 120
                  }}
                  progress={index === 0 ? 45 : 0}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default SubjectCatalog;
