import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { 
  GraduationCap, 
  BookOpen, 
  Video, 
  FileText, 
  MessageCircle, 
  BarChart3, 
  ShieldCheck,
  ChevronRight,
  Star,
  Users,
  Menu,
  X,
  Play,
  CheckCircle,
  Award,
  Zap,
  Clock,
  ArrowRight,
  ExternalLink,
  Lock,
  Search,
  BookMarked
} from 'lucide-react';
import { Link } from 'react-router-dom';

const PublicNav = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { to: "/courses", label: "Programmes" },
    { to: "/courses", label: "Live Classes" },
    { to: "/courses", label: "Study Material" },
    { to: "/courses", label: "Success Stories" },
    { to: "/courses", label: "Faculty" },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${scrolled ? 'bg-[#020617]/80 backdrop-blur-xl border-b border-white/5 py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-3 group relative">
          <motion.div 
            whileHover={{ scale: 1.1, rotate: 5 }}
            className="w-11 h-11 bg-[#22d3ee] rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/20"
          >
            <GraduationCap className="text-black w-6 h-6" />
          </motion.div>
          <div>
            <span className="text-xl font-display font-black text-white block leading-none tracking-widest uppercase">ELITE ACADEMY</span>
            <span className="text-[10px] tracking-[0.3em] text-[#22d3ee] uppercase font-black opacity-70">BIHAR BOARD SPECIAL</span>
          </div>
        </Link>
        
        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center space-x-1 pointer-events-auto">
          {[
            { to: "/class-12/physics", label: "Physics" },
            { to: "/class-12/chemistry", label: "Chemistry" },
            { to: "/class-12/mathematics", label: "Mathematics" },
            { to: "/class-12/hindi", label: "Hindi" },
            { to: "/class-12/english", label: "English" },
          ].map((link, idx) => (
            <Link 
              key={`${link.to}-${idx}`} 
              to={link.to} 
              className="px-4 py-2 text-[11px] font-bold text-[#94a3b8] hover:text-[#22d3ee] transition-all uppercase tracking-widest relative group"
            >
              {link.label}
              <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-[#22d3ee] scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
            </Link>
          ))}
          <div className="w-px h-6 bg-white/10 mx-6" />
          <div className="flex items-center space-x-4">
            <Link to="/login" className="text-xs font-black text-[#f8fafc] uppercase hover:text-[#22d3ee] transition-colors tracking-widest text-[#22d3ee]">
              Student Portal
            </Link>
            <Link to="/class-12" className="btn-primary-cyan !py-3 !px-8 !text-[11px]">
              EXPLORE CLASS 12
            </Link>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden p-3 bg-white/5 border border-white/10 rounded-full text-slate-300 hover:text-white transition-all shadow-inner"
        >
          {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="lg:hidden absolute top-full left-4 right-4 mt-4 bg-[#020617] border border-white/10 rounded-2xl overflow-hidden shadow-2xl p-8 z-[101]"
          >
            <div className="flex flex-col space-y-6">
              {navLinks.map((link, idx) => (
                <Link 
                  key={`mobile-${link.to}-${idx}`} 
                  to={link.to} 
                  onClick={() => setIsMenuOpen(false)}
                  className="text-xl font-serif font-bold text-white hover:text-[#22d3ee] transition-colors flex items-center justify-between"
                >
                  {link.label}
                  <ChevronRight className="w-5 h-5 opacity-30" />
                </Link>
              ))}
              <div className="h-px bg-white/5 mx-[-2rem]" />
              <Link 
                to="/login" 
                onClick={() => setIsMenuOpen(false)}
                className="btn-primary-gold w-full text-center py-5 rounded-xl text-base"
              >
                Sign In to Dashboard
              </Link>
              <p className="text-center text-[10px] uppercase tracking-[4px] font-bold text-slate-600">Premium EdTech Access</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const ImmersiveHero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 50]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-[#020617]">
      {/* Background Animated Layers */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_40%,#1e1b4b_0%,#020617_70%)]" />
        <motion.div style={{ y: y1 }} className="absolute inset-0 opacity-40">
           <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-amber-500/10 blur-[150px] rounded-full" />
           <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-cyan-500/10 blur-[150px] rounded-full" />
        </motion.div>
        {/* Stars/Particles */}
        <div className="absolute inset-0 pointer-events-none">
           {[...Array(40)].map((_, i) => (
             <motion.div
               key={i}
               initial={{ opacity: Math.random() }}
               animate={{ opacity: [0.2, 0.8, 0.2] }}
               transition={{ duration: 3 + Math.random() * 5, repeat: Infinity }}
               className="absolute w-0.5 h-0.5 bg-white rounded-full"
               style={{ 
                 top: `${Math.random() * 100}%`, 
                 left: `${Math.random() * 100}%` 
               }}
             />
           ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10 w-full h-full py-16">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-center lg:text-left"
        >
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full mb-8 backdrop-blur-md">
             <span className="w-2 h-2 rounded-full bg-[#f59e0b] animate-pulse" />
             <span className="text-[10px] font-black uppercase tracking-[3px] text-amber-200">Admissions Open 2024-25</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-serif font-normal leading-[0.95] mb-10 tracking-tight">
             Board <span className="italic text-[#22d3ee]">Simplified.</span><br />
             Ranks <span className="italic text-[#22d3ee]">Visualized.</span><br />
             Success <span className="font-bold underline decoration-[#22d3ee]/40 underline-offset-[12px]">Guaranteed.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-[#94a3b8] max-w-xl mb-12 leading-relaxed font-medium mx-auto lg:mx-0">
             The most elite study resource for Bihar Board Class 12 Science. From Chapter-wise Notes to PYQ Masterclass - all in one premium portal.
          </p>

          <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-16">
            <Link to="/class-12">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary-cyan !px-12 !py-6 !rounded-2xl text-lg flex items-center group shadow-2xl shadow-cyan-600/20"
              >
                Start Learning
                <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </motion.button>
            </Link>
            <Link to="/login">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                className="btn-outline-glass !px-12 !py-6 !rounded-2xl text-lg"
              >
                Student Portal
              </motion.button>
            </Link>
          </div>
          
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-700">
             <div className="flex flex-col">
                <span className="text-3xl font-serif font-bold text-white">99.8%ile</span>
                <span className="text-[9px] uppercase tracking-widest font-black text-slate-500">Highest Score</span>
             </div>
             <div className="w-px h-10 bg-white/10" />
             <div className="flex flex-col">
                <span className="text-3xl font-serif font-bold text-white">1:25</span>
                <span className="text-[9px] uppercase tracking-widest font-black text-slate-500">Teacher Ratio</span>
             </div>
             <div className="w-px h-10 bg-white/10" />
             <div className="flex flex-col">
                <span className="text-3xl font-serif font-bold text-white">50k+</span>
                <span className="text-[9px] uppercase tracking-widest font-black text-slate-500">Video Library</span>
             </div>
          </div>
        </motion.div>

        {/* The Magic Window */}
        <motion.div
          style={{ y: y2 }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative group hidden lg:block"
        >
          {/* Glass Portal Container */}
          <div className="relative w-full max-w-[550px] mx-auto perspective-1000">
             <motion.div 
               animate={{ rotateY: [0, 5, -5, 0], rotateX: [0, -3, 3, 0] }}
               transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
               className="relative glass-card border-white/20 p-4 shadow-[0_50px_100px_-20px_rgba(0,0,0,1)] bg-slate-900/40"
             >
                {/* Dashboard Interface Preview */}
                <div className="rounded-xl overflow-hidden bg-black/40 border border-white/5 h-[650px] flex flex-col">
                   <div className="h-14 border-b border-white/5 flex items-center justify-between px-6 bg-white/5">
                      <div className="flex gap-2">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                        <div className="w-2.5 h-2.5 rounded-full bg-amber-500/50" />
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/50" />
                      </div>
                      <div className="bg-white/10 px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest text-[#22d3ee]">Live Classroom session</div>
                   </div>
                   
                   <div className="flex-1 p-6 space-y-6">
                      <div className="aspect-video bg-slate-800 rounded-xl relative overflow-hidden group/stream">
                         <img src="https://picsum.photos/seed/science/800/450" className="w-full h-full object-cover opacity-60" referrerPolicy="no-referrer" />
                         <div className="absolute inset-0 flex items-center justify-center">
                            <motion.div 
                              whileHover={{ scale: 1.1 }}
                              className="w-16 h-16 bg-[#f59e0b] rounded-full flex items-center justify-center shadow-xl shadow-amber-500/40 cursor-pointer"
                            >
                               <Play className="w-6 h-6 text-black fill-black" />
                            </motion.div>
                         </div>
                         <div className="absolute top-4 right-4 flex items-center gap-2">
                            <div className="bg-red-500 text-[9px] font-black px-2 py-0.5 rounded flex items-center gap-1">
                               <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                               RECORDING
                            </div>
                         </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                         <div className="p-4 bg-white/5 border border-white/5 rounded-2xl">
                            <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">Topic Focus</h4>
                            <p className="text-sm font-bold text-white">Modern Physics: Photons</p>
                            <div className="mt-4 flex -space-x-2">
                               {[1,2,3,4].map(i => (
                                 <div key={i} className="w-6 h-6 rounded-full border-2 border-slate-900 bg-slate-700" />
                               ))}
                               <div className="w-6 h-6 rounded-full border-2 border-slate-900 bg-amber-500 flex items-center justify-center text-[8px] font-bold text-black">+42</div>
                            </div>
                         </div>
                         <div className="p-4 bg-[#22d3ee]/5 border border-[#22d3ee]/20 rounded-2xl">
                            <h4 className="text-[10px] font-black uppercase tracking-widest text-[#22d3ee] mb-2">Live Quiz</h4>
                            <p className="text-[10px] font-medium text-slate-300">"What is Planck's constant?"</p>
                            <div className="mt-4 h-1 w-full bg-[#22d3ee]/20 rounded-full">
                               <motion.div animate={{ width: ['0%', '75%'] }} className="h-full bg-[#22d3ee]" />
                            </div>
                         </div>
                      </div>

                      <div className="space-y-3">
                         <div className="flex items-center justify-between px-2">
                            <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-500">Upcoming Schedule</h4>
                            <ChevronRight className="w-4 h-4 text-slate-600" />
                         </div>
                         {[
                           { class: "Mathematics - Calculus", time: "2:30 PM", status: "join" },
                           { class: "Organic Chemistry", time: "4:00 PM", status: "soon" }
                         ].map((item, idx) => (
                           <div key={idx} className="p-4 border border-white/5 rounded-2xl bg-white/5 flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                 <div className="w-8 h-8 rounded-lg bg-[#22d3ee]/20 flex items-center justify-center">
                                    <Clock className="w-4 h-4 text-[#22d3ee]" />
                                 </div>
                                 <div>
                                    <p className="text-[11px] font-bold">{item.class}</p>
                                    <p className="text-[9px] text-slate-500 font-bold tracking-widest">{item.time}</p>
                                 </div>
                              </div>
                              <div className={`text-[9px] font-black uppercase px-3 py-1 rounded-full ${item.status === 'join' ? 'bg-[#f59e0b] text-black' : 'border border-white/10 text-slate-500'}`}>
                                 {item.status === 'join' ? 'JOIN NOW' : 'REMIND ME'}
                              </div>
                           </div>
                         ))}
                      </div>
                   </div>
                </div>
             </motion.div>

             {/* Out-of-window Floating Elements */}
             <motion.div 
               animate={{ y: [-15, 15, -15], rotate: [0, 5, 0] }}
               transition={{ duration: 6, repeat: Infinity }}
               className="absolute -top-12 -left-12 w-28 h-28 glass-card flex items-center justify-center text-4xl shadow-2xl z-20"
             >
                ⚛️
             </motion.div>
             <motion.div 
               animate={{ y: [10, -10, 10], rotate: [0, -4, 0] }}
               transition={{ duration: 5, repeat: Infinity }}
               className="absolute -bottom-8 -right-8 glass-card p-4 flex items-center gap-4 shadow-2xl z-20 border-[#22d3ee]/30"
             >
                <div className="w-10 h-10 rounded-full bg-[#22d3ee] flex items-center justify-center text-black">
                   <Users className="w-5 h-5" />
                </div>
                <div>
                   <p className="text-sm font-black text-white">450+</p>
                   <p className="text-[9px] uppercase tracking-widest text-[#22d3ee] font-black">Live Now</p>
                </div>
             </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Decorative Blur Orbs */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white opacity-[0.02] rounded-full blur-[180px] -translate-y-1/2 translate-x-1/2" />
    </section>
  );
};

const TrustStrip = () => (
  <section className="bg-black py-16 border-y border-white/5 relative z-10 overflow-hidden">
    <div className="max-w-7xl mx-auto px-6">
       <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center items-center opacity-70">
          {[
            { label: 'Trusted Students', val: '50,000+' },
            { label: 'Classes Conducted', val: '1.2M' },
            { label: 'Expert Mentors', val: '250+' },
            { label: 'IITian Faculty', val: '45+' }
          ].map((stat, i) => (
            <motion.div 
              whileHover={{ opacity: 1, y: -5 }}
              key={i} 
              className="space-y-2 border-r last:border-0 border-white/5"
            >
               <h3 className="text-3xl md:text-4xl font-serif font-bold gold-text">{stat.val}</h3>
               <p className="text-[10px] uppercase tracking-[0.3em] font-black text-slate-500">{stat.label}</p>
            </motion.div>
          ))}
       </div>
    </div>
  </section>
);

const CourseGrid = () => {
  const courses = [
    { title: "IIT-JEE Ultimate", target: "Class 11, 12 & Droppers", icon: Zap, color: "from-amber-500/20 to-orange-500/20", tagline: "Target JEE Advanced 2025" },
    { title: "NEET Conquer", target: "Pre-Medical Aspirants", icon: Award, color: "from-emerald-500/20 to-teal-800/20", tagline: "Success in Medical Exams" },
    { title: "Foundation Elite", target: "Class 8, 9 & 10", icon: Star, color: "from-cyan-500/20 to-blue-800/20", tagline: "Build Strong Academic Roots" },
    { title: "Olympiad Special", target: "Class 6 to 12", icon: BookMarked, color: "from-purple-500/20 to-indigo-800/20", tagline: "Excel in Global Challenges" }
  ];

  return (
    <section className="py-32 relative bg-[#020617]">
       <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
             <div>
                <motion.span 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  className="text-[10px] font-black uppercase tracking-[5px] gold-text mb-4 block"
                >
                  Our Specialisations
                </motion.span>
                <h2 className="text-4xl md:text-6xl font-serif leading-tight">Elite Programmes built <br /> for <span className="italic">Academic Supremacy.</span></h2>
             </div>
             <Link to="/courses" className="btn-outline-glass !rounded-full group h-fit">
                View All Courses
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
             </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
             {courses.map((course, i) => (
               <Link to="/courses" key={i} className="h-full block">
                 <motion.div 
                   initial={{ opacity: 0, y: 30 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   transition={{ delay: i * 0.1 }}
                   whileHover={{ y: -12 }}
                   className={`group relative p-8 glass-card border-white/5 bg-gradient-to-br ${course.color} hover:border-[#f59e0b]/30 transition-all duration-500 h-[380px] flex flex-col justify-between overflow-hidden shadow-2xl`}
                 >
                    <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/5 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-1000" />
                    <div>
                       <div className="w-14 h-14 rounded-2xl bg-black/40 flex items-center justify-center mb-8 border border-white/10 group-hover:border-[var(--color-accent-gold)]/50 transition-colors">
                          <course.icon className="w-6 h-6 gold-text" />
                       </div>
                       <h3 className="text-2xl font-serif font-bold mb-3">{course.title}</h3>
                       <p className="text-[10px] font-black uppercase tracking-widest text-[#22d3ee] mb-6">{course.target}</p>
                       <p className="text-xs text-[#94a3b8] leading-relaxed italic border-l-2 border-white/10 pl-4">{course.tagline}</p>
                    </div>
                    <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[3px] gold-text mt-8 group/btn">
                      Course Details
                      <ChevronRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
                    </div>
                 </motion.div>
               </Link>
             ))}
          </div>
       </div>
    </section>
  );
};

const WhyAcademy = () => {
   const perks = [
      { t: "Live Mentorship", d: "Real-time face-to-face sessions with India's top academic minds.", icon: Video },
      { t: "Smart Curriculum", d: "Structured path from basics to board to competitive exams.", icon: BookOpen },
      { t: "Doubt Clearance", d: "24/7 priority support to ensure no concept remains blurry.", icon: MessageCircle },
      { t: "Performance AI", d: "Advanced data analytics to identify and fix your weak areas.", icon: BarChart3 },
      { t: "Study Library", d: "Access over 100k+ research-backed notes and recordings.", icon: FileText },
      { t: "Parents Portal", d: "Direct transparency for parents to track student growth.", icon: ShieldCheck }
   ];

   return (
      <section className="py-32 bg-[#020617] border-t border-white/5 relative overflow-hidden">
         <div className="absolute top-1/2 left-0 w-96 h-96 bg-cyan-500/5 blur-[120px] rounded-full -translate-x-1/2 -z-10" />
         <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-24">
               <span className="text-[10px] font-black uppercase tracking-[6px] text-[#22d3ee] mb-4 block">The HG Edge</span>
               <h2 className="text-4xl md:text-6xl font-serif mb-8">Why Parents Trust Our <br /> <span className="italic">Academy for Success.</span></h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
               {perks.map((p, i) => (
                 <motion.div 
                   key={i} 
                   whileHover={{ x: 10 }}
                   className="flex items-start gap-6 p-6 group hover:bg-white/[0.02] rounded-3xl transition-colors"
                 >
                    <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center shrink-0 border border-white/10 group-hover:border-[var(--color-accent-cyan)]/30 transition-colors">
                       <p.icon className="w-6 h-6 text-[#94a3b8] group-hover:text-[#22d3ee]" />
                    </div>
                    <div>
                       <h3 className="text-lg font-bold mb-3">{p.t}</h3>
                       <p className="text-sm text-[#94a3b8] leading-relaxed font-medium">{p.d}</p>
                    </div>
                 </motion.div>
               ))}
            </div>
         </div>
      </section>
   );
};

const SuccessStories = () => {
   return (
      <section className="py-32 bg-black border-y border-white/5 overflow-hidden">
         <div className="max-w-7xl mx-auto px-6 text-center">
            <span className="text-[10px] font-black uppercase tracking-[6px] gold-text mb-4 block">Achievers Hall</span>
            <h2 className="text-4xl md:text-6xl font-serif mb-24">Real Rankers. Real Scores.</h2>
            
            <div className="grid md:grid-cols-3 gap-8">
               {[
                 { name: "Harshit Verma", result: "IIT-JEE (AIR 24)", session: "Batch 2023", quote: "The mentorship at HG Academy made tough concepts like Thermodynamics feel like a child's play." },
                 { name: "Ananya Goyal", result: "NEET (695/720)", session: "Batch 2024", quote: "Personal doubt solving sessions with Harsh Sir were the game changer for my Biology preparation." },
                 { name: "Rahul Deshmukh", result: "KVPY Fellow", session: "Batch 2022", quote: "Advanced study material and regular mock tests gave me the confidence to excel in competitive exams." }
               ].map((story, idx) => (
                 <motion.div 
                   key={idx}
                   whileHover={{ scale: 1.02 }}
                   className="glass-card p-10 relative flex flex-col justify-between h-full bg-slate-900/40"
                 >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(circle_at_100%_0%,rgba(34,211,238,0.1),transparent)] rounded-tr-2xl" />
                    <div className="mb-8">
                       <div className="flex gap-1 mb-6">
                          {[1,2,3,4,5].map(s => <Star key={s} className="w-3 h-3 text-[#f59e0b] fill-[#f59e0b]" />)}
                       </div>
                       <p className="text-lg font-medium text-white italic leading-relaxed mb-10">"{story.quote}"</p>
                    </div>
                    <div className="flex items-center gap-4 text-left">
                       <div className="w-12 h-12 rounded-full bg-slate-800" />
                       <div>
                          <p className="text-sm font-bold gold-text">{story.name}</p>
                          <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">{story.result} • {story.session}</p>
                       </div>
                    </div>
                 </motion.div>
               ))}
            </div>
         </div>
      </section>
   );
};

const FounderSection = () => (
  <section className="py-32 bg-[#020617] relative overflow-hidden">
     <div className="absolute top-1/2 left-1/2 w-[800px] h-[800px] bg-amber-500/5 blur-[150px] -translate-x-1/2 -translate-y-1/2" />
     <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="relative group mx-auto lg:mx-0"
        >
           <div className="absolute -inset-8 bg-gradient-to-br from-amber-500/20 to-transparent blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
           <div className="w-64 h-80 md:w-80 md:h-[450px] rounded-3xl overflow-hidden glass-card border-white/10 relative z-10 shadow-2xl">
              <img 
                src="https://picsum.photos/seed/founder-portrait/600/900" 
                alt="Harsh Gupta" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-0 inset-x-0 p-8 bg-gradient-to-t from-black via-black/40 to-transparent">
                 <p className="text-3xl font-serif font-bold gold-text">Harsh Gupta</p>
                 <p className="text-[10px] font-black uppercase tracking-[4px] text-white opacity-60">Founder • Lead Mentor</p>
              </div>
           </div>
           
           <div className="absolute -bottom-6 -right-6 glass-card p-6 bg-amber-500 text-black border-none shadow-2xl z-20 hidden md:block">
              <p className="text-4xl font-serif font-black">AIR 48</p>
              <p className="text-[9px] font-black tracking-widest uppercase">Certified Academician</p>
           </div>
        </motion.div>

        <div>
           <span className="text-[10px] font-black uppercase tracking-[6px] text-cyan-400 mb-6 block">The Visionary</span>
           <h2 className="text-4xl md:text-6xl font-serif leading-tight mb-10">Mentorship that <br /> <span className="italic">Redefines Excellence.</span></h2>
           <p className="text-lg text-slate-400 leading-relaxed mb-10 italic">
              "My mission is to democratize elite-level education. Every student has a topper within, they just need the right path, the right tools, and an unwavering mentor. At HG Academy, we don't just teach subjects; we architect futures."
           </p>
           <div className="space-y-6">
              {[
                "10+ Years of Academic Excellence",
                "Mentored 5,000+ Success Stories",
                "Author of 3 Competitive Exam Books"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                   <div className="w-6 h-6 rounded-full bg-cyan-500/20 flex items-center justify-center">
                      <CheckCircle className="w-3 h-3 text-cyan-500" />
                   </div>
                   <span className="text-sm font-bold text-slate-200">{item}</span>
                </div>
              ))}
           </div>
        </div>
     </div>
  </section>
);

const PublicFooter = () => (
  <footer className="bg-[#020617] pt-32 pb-12 border-t border-white/5 relative z-10">
    <div className="max-w-7xl mx-auto px-6">
       <div className="grid lg:grid-cols-4 gap-16 mb-24">
          <div className="lg:col-span-1">
             <Link to="/" className="flex items-center space-x-3 mb-10">
                <div className="w-10 h-10 bg-[var(--color-accent-gold)] rounded-xl flex items-center justify-center">
                  <GraduationCap className="text-black w-6 h-6" />
                </div>
                <span className="font-serif font-bold tracking-tight text-xl gold-text uppercase">HARSH GUPTA ACADEMY</span>
             </Link>
             <p className="text-sm text-[#94a3b8] leading-relaxed mb-10 font-medium">Original, Premium Educational platform designed for high-ranking academic excellence. Empowering India's brightest minds through elite technology and mentorship.</p>
             <div className="flex gap-4">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all cursor-pointer">
                     <span className="w-1 h-1 bg-slate-500 rounded-full" />
                  </div>
                ))}
             </div>
          </div>
          
          <div>
             <h4 className="text-[10px] uppercase tracking-[4px] font-black text-white mb-10">Our Programmes</h4>
             <ul className="space-y-4 text-xs font-bold text-[#94a3b8] uppercase tracking-widest">
                <li className="hover:text-[var(--color-accent-gold)] cursor-pointer transition-colors">IIT-JEE (Mains + Adv)</li>
                <li className="hover:text-[var(--color-accent-gold)] cursor-pointer transition-colors">NEET-UG Foundation</li>
                <li className="hover:text-[var(--color-accent-gold)] cursor-pointer transition-colors">Class 8th - 10th Pre-Nurture</li>
                <li className="hover:text-[var(--color-accent-gold)] cursor-pointer transition-colors">KVPY & NTSE Prep</li>
                <li className="hover:text-[var(--color-accent-gold)] cursor-pointer transition-colors">International Olympiads</li>
             </ul>
          </div>

          <div>
             <h4 className="text-[10px] uppercase tracking-[4px] font-black text-white mb-10">Student Help</h4>
             <ul className="space-y-4 text-xs font-bold text-[#94a3b8] uppercase tracking-widest">
                <li className="hover:text-[#22d3ee] cursor-pointer transition-colors">Book a Free Counselling</li>
                <li className="hover:text-[#22d3ee] cursor-pointer transition-colors">Material Downloads</li>
                <li className="hover:text-[#22d3ee] cursor-pointer transition-colors">Join Demo Class</li>
                <li className="hover:text-[#22d3ee] cursor-pointer transition-colors">Fee Structures</li>
                <li className="hover:text-[#22d3ee] cursor-pointer transition-colors">Refund Policy</li>
             </ul>
          </div>

              <div className="p-8 glass-card border-white/10 flex flex-col items-center text-center justify-center">
                 <div className="w-12 h-12 bg-[#22d3ee]/20 rounded-full flex items-center justify-center mb-6">
                    <Search className="w-5 h-5 text-[#22d3ee]" />
                 </div>
                 <p className="text-xs font-bold text-white mb-4 uppercase tracking-[2px]">Have Questions?</p>
                 <Link to="/login" className="w-full">
                    <button className="btn-primary-gold !rounded-full !px-8 w-full">Ask a Counsellor</button>
                 </Link>
                 <p className="text-[9px] text-slate-500 mt-4 uppercase tracking-widest font-black leading-relaxed">MON-SAT: 10AM - 8PM IST</p>
              </div>
       </div>

       <div className="border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-[10px] text-slate-600 font-black uppercase tracking-[3px]">© 2024 Harsh Gupta Academy. Built with Academic Pride.</p>
          <div className="flex gap-8 text-[9px] font-black uppercase tracking-widest text-slate-700">
             <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
             <span className="hover:text-white cursor-pointer transition-colors">Terms of Service</span>
             <span className="hover:text-white cursor-pointer transition-colors">Legal Notice</span>
          </div>
       </div>
    </div>
  </footer>
);

const Homepage = () => {
  return (
    <main className="min-h-screen bg-[#020617] scroll-smooth selection:bg-[#22d3ee] selection:text-black">
      <PublicNav />
      <ImmersiveHero />
      <TrustStrip />
      <CourseGrid />
      <WhyAcademy />
      <FounderSection />
      <SuccessStories />
      <PublicFooter />
    </main>
  );
};

export default Homepage;

