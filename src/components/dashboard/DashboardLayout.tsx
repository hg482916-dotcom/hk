import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  BookOpen, 
  Video, 
  FileText, 
  MessageCircle, 
  Settings, 
  LogOut,
  Users,
  CreditCard,
  ClipboardList,
  Building2,
  Bell,
  Menu,
  X
} from 'lucide-react';
import { auth } from '../../lib/firebase';
import { useAuth } from '../../context/AuthContext';

interface SidebarItemProps {
  to: string;
  icon: any;
  label: string;
}

const SidebarItem: React.FC<SidebarItemProps & { onClick?: () => void }> = ({ to, icon: Icon, label, onClick }) => (
  <NavLink
    to={to}
    onClick={onClick}
    className={({ isActive }) => `
      flex items-center space-x-3 px-4 py-3 rounded-xl transition-all group
      ${isActive ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/20 font-bold' : 'text-slate-400 hover:text-white hover:bg-white/5'}
    `}
  >
    <Icon className="w-5 h-5" />
    <span className="text-sm tracking-wide">{label}</span>
  </NavLink>
);

const DashboardLayout: React.FC<{ children: React.ReactNode, menuItems: SidebarItemProps[] }> = ({ children, menuItems }) => {
  const { profile } = useAuth();
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleLogout = async () => {
    await auth.signOut();
    navigate('/');
  };

  const Sidebar = ({ mobile = false }) => (
    <aside className={`
      ${mobile ? 'w-72 h-full' : 'hidden lg:flex w-72 h-screen'}
      border-r border-[var(--color-glass-border)] bg-[#020617] flex flex-col p-6
    `}>
      <div className="flex items-center justify-between mb-10 px-2 text-white">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-[var(--color-accent-gold)] rounded flex items-center justify-center">
            <span className="font-bold text-black text-[10px]">HG</span>
          </div>
          <span className="font-serif font-bold tracking-tight text-lg gold-text">ACADEMY</span>
        </div>
        {mobile && (
          <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden text-[#94a3b8]">
            <X className="w-6 h-6" />
          </button>
        )}
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto custom-scrollbar">
        {menuItems.map((item, idx) => (
          <NavLink
            key={idx}
            to={item.to}
            onClick={mobile ? () => setIsSidebarOpen(false) : undefined}
            className={({ isActive }) => `
              flex items-center space-x-3 px-4 py-3 rounded-xl transition-all group
              ${isActive ? 'bg-[#22d3ee]/10 text-[#22d3ee] border border-[#22d3ee]/20 font-bold' : 'text-[#94a3b8] hover:text-white hover:bg-white/5'}
            `}
          >
            <item.icon className="w-5 h-5" />
            <span className="text-xs uppercase tracking-widest">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto pt-6 border-t border-[var(--color-glass-border)] space-y-4">
        <div className="flex items-center space-x-3 px-4 py-2">
          <div className="w-10 h-10 rounded-full bg-slate-900 border border-[var(--color-glass-border)] flex items-center justify-center overflow-hidden">
            <img src={profile?.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${profile?.name || 'User'}`} alt="User" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold truncate text-white">{profile?.name || 'User'}</p>
            <p className="text-[10px] text-[#22d3ee] uppercase font-bold tracking-widest">{profile?.role || 'Role'}</p>
          </div>
        </div>
        <button 
          onClick={handleLogout}
          className="w-full flex items-center space-x-3 px-4 py-3 text-red-400 hover:bg-red-400/10 rounded-xl transition-all"
        >
          <LogOut className="w-5 h-5" />
          <span className="text-sm font-medium">Logout</span>
        </button>
      </div>
    </aside>
  );

  return (
    <div className="flex h-screen bg-[#020617] text-[#f8fafc] overflow-hidden relative font-sans">
      {/* Desktop Sidebar */}
      <Sidebar />

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 bg-[#020617]/80 backdrop-blur-sm z-[60] lg:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 z-[70] lg:hidden"
            >
              <Sidebar mobile />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <header className="h-20 border-b border-[var(--color-glass-border)] flex items-center justify-between px-4 lg:px-8 bg-[#020617]/50 backdrop-blur-md shrink-0">
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 text-[#94a3b8] hover:text-white bg-white/5 border border-white/10 rounded-xl"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h2 className="text-xl font-serif font-bold gold-text">Dashboard</h2>
          </div>
          <div className="flex items-center space-x-2 lg:space-x-4">
            <button className="p-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all relative">
              <Bell className="w-5 h-5 text-[#94a3b8]" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-[#f59e0b] rounded-full border-2 border-[#020617]" />
            </button>
            <div className="hidden sm:block h-8 w-px bg-[var(--color-glass-border)] mx-2" />
            <div className="hidden sm:flex items-center space-x-3 px-4 py-2 rounded-xl bg-white/5 border border-white/10">
              <div className="w-6 h-6 bg-[#f59e0b]/20 rounded flex items-center justify-center">
                 <span className="text-[#f59e0b] text-[10px] font-bold tracking-tighter">VIP</span>
              </div>
              <span className="text-[10px] font-bold text-[#f59e0b] uppercase tracking-widest">98% Progress</span>
            </div>
          </div>
        </header>

        {/* Scrollable Area */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8 custom-scrollbar bg-[radial-gradient(circle_at_50%_0%,#1e1b4b_0%,#020617_50%)]">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
