import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, Zap, Award, Star, BookMarked, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const CoursesPage = () => {
  const courses = [
    { title: "IIT-JEE Ultimate", target: "Class 11, 12 & Droppers", icon: Zap, color: "from-amber-500/20 to-orange-500/20", tagline: "Target JEE Advanced 2025", fee: "₹45,000/yr" },
    { title: "NEET Conquer", target: "Pre-Medical Aspirants", icon: Award, color: "from-emerald-500/20 to-teal-800/20", tagline: "Success in Medical Exams", fee: "₹42,000/yr" },
    { title: "Foundation Elite", target: "Class 8, 9 & 10", icon: Star, color: "from-cyan-500/20 to-blue-800/20", tagline: "Build Strong Academic Roots", fee: "₹25,000/yr" },
    { title: "Olympiad Special", target: "Class 6 to 12", icon: BookMarked, color: "from-purple-500/20 to-indigo-800/20", tagline: "Excel in Global Challenges", fee: "₹15,000/yr" }
  ];

  return (
    <div className="min-h-screen bg-[#020617] text-white p-8 md:p-20">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-20">
          <div>
            <Link to="/" className="text-[10px] font-black uppercase tracking-[5px] text-amber-500 mb-4 block hover:opacity-80 transition-opacity">← Back to Home</Link>
            <h1 className="text-5xl md:text-7xl font-serif leading-none tracking-tight">Academic <br /><span className="italic gold-text">Catalog.</span></h1>
          </div>
          <Link to="/login" className="btn-primary-gold !rounded-full !px-8">Enroll Now</Link>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {courses.map((course, i) => (
            <motion.div 
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              key={i}
              className={`p-10 glass-card border-white/5 bg-gradient-to-br ${course.color} flex flex-col justify-between h-[450px] shadow-2xl`}
            >
              <div>
                <div className="w-16 h-16 rounded-2xl bg-black/40 flex items-center justify-center mb-10 border border-white/10 text-amber-500">
                  <course.icon className="w-8 h-8" />
                </div>
                <h3 className="text-3xl font-serif font-bold mb-4">{course.title}</h3>
                <p className="text-sm font-black uppercase tracking-[3px] text-cyan-400 mb-6">{course.target}</p>
                <p className="text-slate-400 leading-relaxed max-w-md">{course.tagline}. Our flagship curriculum designed by experts with years of proven success.</p>
              </div>
              <div className="flex items-center justify-between mt-10">
                <p className="text-2xl font-serif font-bold gold-text">{course.fee}</p>
                <Link to="/login" className="flex items-center gap-3 text-xs font-black uppercase tracking-widest hover:gap-5 transition-all">
                  Book Free Counselling
                  <ArrowRight className="w-4 h-4 text-amber-500" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CoursesPage;
