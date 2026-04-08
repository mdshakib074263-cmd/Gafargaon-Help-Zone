import React from 'react';
import { 
  Link, 
  useLocation 
} from 'react-router-dom';
import { 
  Home as HomeIcon, 
  Droplet, 
  Handshake, 
  ShoppingCart, 
  User, 
  Menu, 
  X, 
  LayoutDashboard, 
  LogOut, 
  Phone 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { SiteSettings } from '../types';

export const Sidebar = ({ isOpen, onClose, isAdmin, onLogout, settings }: { 
  isOpen: boolean; 
  onClose: () => void; 
  isAdmin: boolean; 
  onLogout: () => void;
  settings: SiteSettings;
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[60]"
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            className="fixed top-0 right-0 h-full w-80 bg-white z-[70] shadow-2xl p-6 overflow-y-auto"
          >
            <div className="flex justify-between items-center mb-8">
              <div className="flex items-center gap-2">
                {settings.logoIcon ? (
                  <img src={settings.logoIcon} alt="Logo" className="w-10 h-10 object-contain" />
                ) : (
                  <div className="w-10 h-10 border-2 border-indigo-600 rounded-full flex items-center justify-center text-indigo-600 font-bold">{settings.logoText}</div>
                )}
                <span className="font-bold text-slate-800">{settings.name}</span>
              </div>
              <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600">
                <X size={24} />
              </button>
            </div>

            <div className="space-y-2">
              <SidebarLink to="/" icon={<HomeIcon size={20} />} label="হোম" onClick={onClose} />
              <SidebarLink to="/category/upazila" icon={<HomeIcon size={20} />} label="উপজেলা পরিচিতি" onClick={onClose} />
              <SidebarLink to="/category/blood" icon={<Droplet size={20} />} label="ব্লাড ব্যাংক" onClick={onClose} />
              <SidebarLink to="/category/police" icon={<Phone size={20} />} label="থানা পুলিশ" onClick={onClose} />
              <SidebarLink to="/category/doctor" icon={<Phone size={20} />} label="ডাক্তার" onClick={onClose} />
              
              <div className="pt-6 mt-6 border-t border-slate-100">
                {isAdmin ? (
                  <>
                    <SidebarLink to="/admin" icon={<LayoutDashboard size={20} />} label="এডমিন প্যানেল" onClick={onClose} />
                    <button 
                      onClick={() => { onLogout(); onClose(); }}
                      className="w-full flex items-center gap-3 p-3 text-red-600 font-medium hover:bg-red-50 rounded-xl transition-all"
                    >
                      <LogOut size={20} />
                      লগআউট
                    </button>
                  </>
                ) : (
                  <SidebarLink to="/login" icon={<User size={20} />} label="এডমিন লগইন" onClick={onClose} />
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

const SidebarLink = ({ to, icon, label, onClick }: { to: string; icon: React.ReactNode; label: string; onClick: () => void }) => (
  <Link 
    to={to} 
    onClick={onClick}
    className="flex items-center gap-3 p-3 text-slate-600 font-medium hover:bg-slate-50 hover:text-indigo-600 rounded-xl transition-all"
  >
    {icon}
    {label}
  </Link>
);

export const BottomNav = ({ isAdmin }: { isAdmin: boolean }) => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-50 h-20 z-50 flex items-center justify-around px-4 pb-4 shadow-[0_-4px_20px_rgba(0,0,0,0.03)]">
      <Link to="/category/blood" className={cn("flex flex-col items-center gap-1.5 transition-all", isActive('/category/blood') ? "text-blue-600 scale-110" : "text-slate-400")}>
        <Droplet size={22} strokeWidth={isActive('/category/blood') ? 2.5 : 2} />
        <span className="text-[10px] font-black">ব্লাড</span>
      </Link>
      <Link to="/category/job" className={cn("flex flex-col items-center gap-1.5 transition-all", isActive('/category/job') ? "text-blue-600 scale-110" : "text-slate-400")}>
        <Handshake size={22} strokeWidth={isActive('/category/job') ? 2.5 : 2} />
        <span className="text-[10px] font-black">চাকরি</span>
      </Link>
      <Link to="/" className={cn("flex flex-col items-center gap-1.5 transition-all", isActive('/') ? "text-blue-600 scale-110" : "text-slate-400")}>
        <HomeIcon size={22} strokeWidth={isActive('/') ? 2.5 : 2} />
        <span className="text-[10px] font-black">হোম</span>
      </Link>
      <Link to="/category/buy_sell" className={cn("flex flex-col items-center gap-1.5 transition-all", isActive('/category/buy_sell') ? "text-blue-600 scale-110" : "text-slate-400")}>
        <ShoppingCart size={22} strokeWidth={isActive('/category/buy_sell') ? 2.5 : 2} />
        <span className="text-[10px] font-black">শপ</span>
      </Link>
      <Link to={isAdmin ? "/admin" : "/login"} className={cn("flex flex-col items-center gap-1.5 transition-all", (isActive('/admin') || isActive('/login')) ? "text-blue-600 scale-110" : "text-slate-400")}>
        <LayoutDashboard size={22} strokeWidth={(isActive('/admin') || isActive('/login')) ? 2.5 : 2} />
        <span className="text-[10px] font-black">এডমিন</span>
      </Link>
    </div>
  );
};

export const Navbar = ({ onOpenSidebar, settings }: { onOpenSidebar: () => void; settings: SiteSettings }) => {
  return (
    <nav className="bg-white border-b border-slate-50 py-4 px-6 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center overflow-hidden border border-slate-200">
            {settings.logoIcon ? (
              <img src={settings.logoIcon} alt="Logo" className="w-full h-full object-cover" />
            ) : (
              <span className="text-blue-600 font-black text-xs">{settings.logoText}</span>
            )}
          </div>
          <span className="text-xl font-black text-slate-900 tracking-tight">{settings.name}</span>
        </Link>
        <button 
          onClick={onOpenSidebar} 
          className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-blue-600 transition-colors"
        >
          <Menu size={28} />
        </button>
      </div>
    </nav>
  );
};
