import React, { useState } from 'react';
import { 
  Globe, 
  Save, 
  Layout, 
  Image as ImageIcon, 
  Type, 
  Plus, 
  Trash2, 
  ExternalLink,
  Smartphone,
  Monitor
} from 'lucide-react';

const CMSManager = () => {
  const [activeTab, setActiveTab] = useState('hero');

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center justify-between">
         <div>
            <h2 className="text-3xl font-display font-bold">Website Content</h2>
            <p className="text-slate-500 text-sm mt-1">Manage public marketing pages and section visibility.</p>
         </div>
         <div className="flex items-center gap-3">
            <button className="px-6 py-2.5 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all">Preview Site</button>
            <button className="px-6 py-2.5 bg-[#22d3ee] text-black rounded-xl text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all flex items-center shadow-lg shadow-[#22d3ee]/20">
               <Save className="w-3.5 h-3.5 mr-2" />
               Publish Changes
            </button>
         </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
         {/* CMS Navigation */}
         <div className="glass-card p-4 h-fit border-white/5 space-y-2">
            {[
              { id: 'hero', label: 'Immersive Hero', icon: Layout },
              { id: 'courses', label: 'Course Showcase', icon: Globe },
              { id: 'founder', label: 'Founder Section', icon: ImageIcon },
              { id: 'testimonials', label: 'Success Stories', icon: Type },
              { id: 'footer', label: 'Footer & Links', icon: Layout }
            ].map(tab => (
              <button 
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center space-x-3 p-4 rounded-xl transition-all text-[10px] font-black uppercase tracking-widest ${activeTab === tab.id ? 'bg-[#22d3ee]/10 text-[#22d3ee] border border-[#22d3ee]/20' : 'text-slate-500 hover:bg-white/5'}`}
              >
                 <tab.icon className="w-4 h-4" />
                 <span>{tab.label}</span>
              </button>
            ))}
         </div>

         {/* Editor Area */}
         <div className="lg:col-span-3 space-y-6">
            <div className="glass-card p-8 border-white/5 bg-slate-900/40">
               <div className="flex items-center justify-between mb-8 border-b border-white/5 pb-6">
                  <h3 className="text-lg font-bold capitalize">{activeTab} Section Editor</h3>
                  <div className="flex bg-black/40 p-1 rounded-lg border border-white/10">
                     <button className="p-2 bg-white/10 rounded"><Monitor className="w-3.5 h-3.5" /></button>
                     <button className="p-2 text-slate-500 hover:text-white"><Smartphone className="w-3.5 h-3.5" /></button>
                  </div>
               </div>

               <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                     <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Main Headline</label>
                        <input 
                          type="text" 
                          defaultValue="Master your Success."
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-[#22d3ee] transition-all text-sm font-bold"
                        />
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Subtext Paragraph</label>
                        <textarea 
                          rows={4}
                          defaultValue="Join Bharat's most elite learning portal for JEE, NEET & Foundation. Experience mentorship that transforms potential into performance."
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-[#22d3ee] transition-all text-sm leading-relaxed"
                        />
                     </div>
                  </div>
                  <div className="space-y-6">
                     <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Primary CTA Label</label>
                        <input 
                          type="text" 
                          defaultValue="Book Free Demo"
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-[#22d3ee] transition-all text-sm font-bold"
                        />
                     </div>
                     <div className="space-y-4">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block">Section Media</label>
                        <div className="w-full aspect-video rounded-2xl border-2 border-dashed border-white/10 flex flex-col items-center justify-center text-slate-500 group hover:border-[#22d3ee]/30 hover:bg-[#22d3ee]/5 transition-all cursor-pointer">
                           <ImageIcon className="w-8 h-8 mb-2 opacity-40 group-hover:opacity-100" />
                           <p className="text-[9px] font-black uppercase tracking-widest">Replace Header Asset</p>
                        </div>
                     </div>
                  </div>
               </div>
            </div>

            <div className="glass-card p-8 border-white/5 bg-slate-900/40">
               <div className="flex items-center justify-between mb-8">
                  <h3 className="text-lg font-bold">Visibility Settings</h3>
               </div>
               <div className="grid md:grid-cols-3 gap-6">
                  {['Show in Mobile', 'Auto-play Video', 'Show Trust Indicators'].map(opt => (
                    <div key={opt} className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
                       <span className="text-xs font-bold text-slate-400">{opt}</span>
                       <div className="w-10 h-5 bg-[#22d3ee] rounded-full relative shadow-inner">
                          <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow" />
                       </div>
                    </div>
                  ))}
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default CMSManager;
