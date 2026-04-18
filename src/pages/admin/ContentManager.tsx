import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Search, 
  Settings2, 
  Trash2, 
  Edit3, 
  ChevronRight,
  LayoutGrid,
  MonitorPlay,
  FileText,
  HelpCircle,
  Database
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { db } from '../../lib/firebase';
import { 
  collection, 
  addDoc, 
  getDocs, 
  query, 
  orderBy, 
  doc, 
  updateDoc, 
  deleteDoc 
} from 'firebase/firestore';

const AdminContentManager = () => {
  const [activeTab, setActiveTab] = useState<'subjects' | 'chapters' | 'topics' | 'resources'>('subjects');
  const [loading, setLoading] = useState(false);

  // Add Form States
  const [showAddModal, setShowAddModal] = useState(false);
  const [formData, setFormData] = useState<any>({});

  const tabs = [
    { id: 'subjects', label: 'Subjects', icon: LayoutGrid },
    { id: 'chapters', label: 'Chapters', icon: Database },
    { id: 'topics', label: 'Topics', icon: Settings2 },
    { id: 'resources', label: 'Resources', icon: MonitorPlay },
  ];

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-700">
      {/* Admin Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Total Subjects', value: '05', icon: LayoutGrid, color: 'text-[#22d3ee]' },
          { label: 'Chapters', value: '48', icon: Database, color: 'text-purple-500' },
          { label: 'Active Topics', value: '240', icon: Settings2, color: 'text-amber-500' },
          { label: 'PDF Library', value: '1,200', icon: FileText, color: 'text-emerald-500' },
        ].map((stat, i) => (
          <div key={i} className="glass-card p-6 border-white/5 bg-slate-900/40">
            <div className={`w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mb-6`}>
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
            </div>
            <div className="text-3xl font-display font-black text-white leading-none mb-1">{stat.value}</div>
            <div className="text-[10px] text-slate-500 font-black uppercase tracking-widest">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Main Content Area */}
      <div className="glass-card border-white/5 overflow-hidden">
        {/* Navigation Tabs */}
        <div className="bg-white/5 border-b border-white/5 px-6 flex items-center justify-between">
          <div className="flex items-center space-x-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center space-x-2 px-6 py-5 text-[10px] font-black uppercase tracking-[2px] border-b-2 transition-all ${
                  activeTab === tab.id 
                  ? 'border-[#22d3ee] text-[#22d3ee] bg-[#22d3ee]/5' 
                  : 'border-transparent text-slate-500 hover:text-white hover:bg-white/5'
                }`}
              >
                <tab.icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
          <button 
            onClick={() => setShowAddModal(true)}
            className="flex items-center space-x-2 bg-[#22d3ee] text-black px-6 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add New {activeTab.slice(0, -1)}</span>
          </button>
        </div>

        {/* Content Table Placeholder */}
        <div className="p-8">
           <div className="flex items-center justify-between mb-8">
              <div className="relative w-96 group">
                 <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-[#22d3ee]" />
                 <input 
                   type="text" 
                   placeholder={`Search ${activeTab}...`}
                   className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-6 py-3 text-sm focus:outline-none focus:border-[#22d3ee]/30 transition-all"
                 />
              </div>
              <div className="flex items-center space-x-4">
                 <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Showing 10 of 48 results</span>
              </div>
           </div>

           <div className="space-y-3">
              {[1,2,3,4,5].map((item) => (
                <div key={item} className="p-5 flex items-center justify-between bg-white/[0.02] border border-white/5 rounded-2xl hover:bg-white/[0.05] transition-all group">
                   <div className="flex items-center space-x-6 text-sm">
                      <div className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center border border-white/5 text-slate-400 group-hover:text-[#22d3ee]">
                         #{item}
                      </div>
                      <div>
                         <h4 className="font-bold text-white mb-0.5">Example {activeTab.slice(0, -1)} Name</h4>
                         <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Modified 2 Days Ago</p>
                      </div>
                   </div>
                   <div className="flex items-center space-x-2">
                      <button className="p-3 text-slate-500 hover:text-white transition-colors"><Edit3 className="w-4 h-4" /></button>
                      <button className="p-3 text-slate-500 hover:text-red-400 transition-colors"><Trash2 className="w-4 h-4" /></button>
                      <button className="p-3 text-slate-500 hover:text-[#22d3ee] transition-colors"><ChevronRight className="w-4 h-4" /></button>
                   </div>
                </div>
              ))}
           </div>
        </div>
      </div>

      {/* Add Modal Placeholder */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              onClick={() => setShowAddModal(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="w-full max-w-2xl bg-[#020617] border border-white/10 rounded-[32px] p-12 relative z-10 shadow-2xl"
            >
              <h2 className="text-3xl font-display font-black text-white mb-8 uppercase tracking-widest">
                Add <span className="text-[#22d3ee]">New {activeTab.slice(0, -1)}</span>
              </h2>
              
              <div className="grid grid-cols-2 gap-8">
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-2">Name</label>
                    <input className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-sm focus:border-[#22d3ee]/50 outline-none" placeholder="e.g. Current Electricity" />
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-2">Slug</label>
                    <input className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-sm focus:border-[#22d3ee]/50 outline-none" placeholder="e.g. current-electricity" />
                 </div>
                 <div className="col-span-2 space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-2">Description</label>
                    <textarea className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-sm focus:border-[#22d3ee]/50 outline-none h-32" placeholder="Brief overview of the content..." />
                 </div>
              </div>

              <div className="flex items-center justify-end space-x-6 mt-12">
                 <button onClick={() => setShowAddModal(false)} className="text-[10px] font-black text-slate-500 uppercase tracking-widest hover:text-white transition-colors">Cancel</button>
                 <button className="btn-primary-cyan !px-12 !py-4 !text-[10px]">SAVE CHANGES</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminContentManager;
