import React from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { 
  GraduationCap, 
  Search, 
  Bell, 
  User, 
  Menu, 
  X, 
  LogOut, 
  Settings,
  LayoutDashboard
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
  const { user, profile, logout } = useAuth();
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const navigate = useNavigate();

  React.useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Physics', path: '/class-12/physics' },
    { name: 'Chemistry', path: '/class-12/chemistry' },
    { name: 'Mathematics', path: '/class-12/mathematics' },
    { name: 'Hindi', path: '/class-12/hindi' },
    { name: 'English', path: '/class-12/english' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled ? 'bg-[#020617]/80 backdrop-blur-xl border-b border-white/5 py-3' : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-3 group">
          <div className="w-10 h-10 bg-[#22d3ee] rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/20 group-hover:rotate-12 transition-transform duration-500">
            <GraduationCap className="text-black w-6 h-6" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-display font-black tracking-widest text-white leading-none">ELITE ACADEMY</span>
            <span className="text-[9px] font-black tracking-[4px] text-[#22d3ee] uppercase opacity-70">Empowering Success</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center space-x-1">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) => `
                px-5 py-2 text-[11px] font-black uppercase tracking-[2px] rounded-full transition-all duration-300
                ${isActive ? 'bg-white/10 text-[#22d3ee] border border-white/10' : 'text-slate-400 hover:text-white hover:bg-white/5'}
              `}
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Search & Actions */}
        <div className="hidden lg:flex items-center space-x-4">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-[#22d3ee] transition-colors" />
            <input 
              type="text" 
              placeholder="Search topics..."
              className="pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-full focus:outline-none focus:border-[#22d3ee] transition-all text-xs w-48 focus:w-64"
            />
          </div>
          
          {user ? (
            <div className="flex items-center space-x-3 pl-4 border-l border-white/10">
              <button className="p-2 text-slate-400 hover:text-white relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-[#020617]"></span>
              </button>
              <Link to="/profile" className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 p-[1px]">
                <div className="w-full h-full rounded-[11px] bg-[#020617] flex items-center justify-center overflow-hidden">
                  {profile?.avatar ? (
                    <img src={profile.avatar} alt="Profile" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  ) : (
                    <User className="w-5 h-5 text-[#22d3ee]" />
                  )}
                </div>
              </Link>
            </div>
          ) : (
            <Link to="/login" className="btn-primary-cyan !py-2.5 !px-6 !text-[10px]">GET STARTED</Link>
          )}
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden p-2 text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-[#020617] border-b border-white/10 p-6 lg:hidden"
          >
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-sm font-bold text-slate-300 hover:text-[#22d3ee] uppercase tracking-widest"
                >
                  {link.name}
                </Link>
              ))}
              {user && (
                <button 
                  onClick={() => {
                    logout();
                    setIsMobileMenuOpen(false);
                  }}
                  className="text-left text-sm font-bold text-red-400 uppercase tracking-widest flex items-center pt-4 border-t border-white/5"
                >
                  <LogOut className="w-4 h-4 mr-2" /> LOG OUT
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
