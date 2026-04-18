import React, { useState } from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Mail, Lock, Loader2, ArrowRight } from 'lucide-react';
import { signInWithPopup, GoogleAuthProvider, signInWithEmailAndPassword } from 'firebase/auth';
import { auth, db } from '../lib/firebase';
import { useNavigate } from 'react-router-dom';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';

import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
  const { login, profile } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  React.useEffect(() => {
    if (profile) {
      redirectByRole(profile.role);
    }
  }, [profile]);

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    setLoading(true);
    setError('');
    try {
      await login(email, password);
      // AuthContext will handle redirection via profile loading
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Login failed. Check credentials.');
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    const provider = new GoogleAuthProvider();
    setLoading(true);
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      
      const userRef = doc(db, 'users', user.uid);
      let userSnap;
      try {
        userSnap = await getDoc(userRef);
      } catch (getErr) {
        console.error("Firestore getDoc Error:", getErr);
        throw new Error("Unable to check existing profile. Please check your internet connection and Firebase rules.");
      }
      
      if (!userSnap.exists()) {
        const role = user.email === 'hg482916@gmail.com' ? 'admin' : 'student';
        const userData: any = {
          uid: user.uid,
          email: user.email,
          role: role,
          createdAt: serverTimestamp(),
        };
        
        if (user.displayName) userData.name = user.displayName;
        if (user.photoURL) userData.avatar = user.photoURL;
        
        try {
          await setDoc(userRef, userData);
        } catch (setErr) {
          console.error("Firestore setDoc Error:", setErr);
          throw new Error("Unable to create user profile. Permission denied.");
        }
      }
      
      const role = userSnap.exists() ? userSnap.data().role : 'student';
      redirectByRole(role);
    } catch (err: any) {
      console.error("Login Error:", err);
      if (err.code === 'auth/configuration-not-found') {
        setError('Firebase Authentication is not fully initialized. Please ensure "Identity Platform" or "Email/Google Auth" is enabled in your Firebase Console.');
      } else if (err.code === 'auth/operation-not-allowed') {
        setError('Google Sign-In is not enabled in your Firebase Console.');
      } else if (err.code === 'auth/unauthorized-domain') {
        setError('This domain is not authorized in your Firebase Console. Please add this URL to the "Authorized Domains" list.');
      } else {
        setError(err.message || 'An unexpected error occurred during login.');
      }
    } finally {
      setLoading(false);
    }
  };

  const redirectByRole = (role: string) => {
    if (role === 'admin') navigate('/admin/dashboard');
    else if (role === 'teacher') navigate('/teacher/dashboard');
    else navigate('/student/dashboard');
  };

  return (
    <div className="min-h-screen flex bg-[#020617] font-sans">
      {/* Left Side: Visual */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#020617] relative items-center justify-center p-12 overflow-hidden border-r border-[var(--color-glass-border)]">
         <div className="absolute inset-0 z-0 elegant-gradient-bg opacity-50" />
         <div className="relative z-10 text-center max-w-md">
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-20 h-20 bg-[var(--color-accent-gold)] rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-2xl"
            >
               <GraduationCap className="text-black w-10 h-10" />
            </motion.div>
            <h1 className="text-5xl font-serif font-normal mb-8 leading-tight">
               Your Path to <br /> <span className="gold-text italic">Excellence</span> Starts Here.
            </h1>
            <p className="text-[#94a3b8] leading-relaxed italic border-l-2 border-[var(--color-accent-gold)] pl-6 text-lg">
               "The elite league of academic high-achievers is waiting. Join the academy built for your future."
            </p>
         </div>
      </div>

      {/* Right Side: Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-[#020617]">
         <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="w-full max-w-md space-y-12"
         >
            <div>
               <h2 className="text-3xl font-serif font-bold mb-4 gold-text">Welcome to the Academy</h2>
               <p className="text-[#94a3b8] uppercase tracking-[3px] text-[10px] font-bold">Sign in to your personalized portal.</p>
            </div>

            <div className="space-y-6">
               <button 
                 onClick={handleGoogleLogin}
                 disabled={loading}
                 className="w-full flex items-center justify-center space-x-4 px-6 py-4 glass-card font-bold hover:bg-white/5 transition-all disabled:opacity-50 text-white"
               >
                  {loading ? <Loader2 className="animate-spin" /> : (
                    <>
                      <img src="https://www.google.com/favicon.ico" className="w-6 h-6 rounded-full" alt="Google" />
                      <span className="uppercase text-xs tracking-widest font-bold">Continue with Google Account</span>
                    </>
                  )}
               </button>

               <div className="relative flex items-center justify-center py-6">
                  <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-[var(--color-glass-border)]"></div></div>
                  <span className="relative z-10 bg-[#020617] px-6 text-[10px] font-bold text-slate-500 uppercase tracking-[4px]">Verified Email</span>
               </div>

               <div className="space-y-6">
                  <div className="space-y-3">
                     <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-2">Email Address</label>
                     <div className="relative group">
                        <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-[var(--color-accent-gold)] transition-colors" />
                        <input 
                           type="email" 
                           value={email}
                           onChange={e => setEmail(e.target.value)}
                           placeholder="topper@academy.edu"
                           className="w-full pl-14 pr-6 py-4 bg-white/5 border border-[var(--color-glass-border)] rounded-xl focus:outline-none focus:border-[var(--color-accent-gold)] transition-all placeholder:text-slate-700 font-bold"
                        />
                     </div>
                  </div>
                  <div className="space-y-3">
                     <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-2">Access Key (Password)</label>
                     <div className="relative group">
                        <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-[var(--color-accent-gold)] transition-colors" />
                        <input 
                           type="password" 
                           value={password}
                           onChange={e => setPassword(e.target.value)}
                           placeholder="••••••••"
                           className="w-full pl-14 pr-6 py-4 bg-white/5 border border-[var(--color-glass-border)] rounded-xl focus:outline-none focus:border-[var(--color-accent-gold)] transition-all placeholder:text-slate-700 font-bold"
                        />
                     </div>
                  </div>
                  {error && <p className="text-xs text-red-400 font-bold bg-red-400/5 p-4 rounded-lg border border-red-400/20">{error}</p>}
                  <button 
                    onClick={handleEmailLogin}
                    disabled={loading}
                    className="btn-primary-gold w-full py-5 text-base flex items-center justify-center group disabled:opacity-50"
                  >
                     {loading ? <Loader2 className="animate-spin w-6 h-6" /> : "Portal Login"}
                     {!loading && <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform" />}
                  </button>
               </div>
            </div>

            <p className="text-center text-[11px] text-slate-500 uppercase tracking-[2px] font-bold">
               New Academy Member? <span className="gold-text cursor-pointer hover:underline">Contact Center for Enrollment</span>
            </p>
         </motion.div>
      </div>
    </div>
  );
};

export default LoginPage;
