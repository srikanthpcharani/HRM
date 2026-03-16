'use client';

import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { 
  Bell, 
  Search, 
  LogOut, 
  Settings,
  User as UserIcon
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function TopBar() {
  const { user, logout, role } = useAuth();
  const [showProfile, setShowProfile] = React.useState(false);

  return (
    <header className="h-24 bg-white/80 backdrop-blur-xl border-b border-blue-100/50 sticky top-0 z-30 px-8 flex items-center justify-between ml-72">
      <div className="flex items-center gap-8 flex-1">
        <motion.div 
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="relative"
        >
          <div className="absolute inset-0 bg-blue-600/10 blur-xl rounded-full" />
          <img src="/logo.png" alt="Nexi5" className="w-12 h-12 object-contain relative z-10" />
        </motion.div>
        <div className="relative w-full max-w-xl group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
          <input
            type="text"
            placeholder="Search System Resources..."
            className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3.5 pl-12 pr-6 text-sm font-bold placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:ring-blue-600/5 focus:bg-white focus:border-blue-200 transition-all shadow-sm"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <button className="relative p-2.5 text-slate-400 hover:text-slate-900 border border-transparent hover:border-slate-100 hover:bg-slate-50 rounded-xl transition-all group">
          <Bell className="h-5 w-5" />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-blue-600 rounded-full border-2 border-white ring-4 ring-blue-600/10" />
        </button>

        <div className="h-8 w-px bg-slate-100" />

        <div className="relative">
          <button 
            onClick={() => setShowProfile(!showProfile)}
            className="flex items-center gap-4 group"
          >
            <div className="text-right hidden sm:block">
              <p className="text-sm font-black text-slate-900 leading-none group-hover:text-blue-600 transition-colors">
                {user?.displayName || user?.email?.split('@')[0] || 'Vasu P'}
              </p>
              <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mt-1.5 opacity-70">
                {role || 'System Admin'}
              </p>
            </div>
            <div className="h-10 w-10 bg-slate-900 rounded-xl flex items-center justify-center border border-white/10 shadow-lg shadow-slate-900/10 overflow-hidden relative group-hover:scale-105 transition-transform">
              <div className="absolute inset-0 bg-blue-600/10 group-hover:bg-blue-600/20 transition-all" />
              {user?.photoURL ? (
                <img src={user.photoURL} alt="Profile" className="w-full h-full object-cover relative z-10" />
              ) : (
                <UserIcon className="h-5 w-5 text-white relative z-10" />
              )}
            </div>
          </button>

          <AnimatePresence>
            {showProfile && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute right-0 mt-4 w-64 bg-white rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.08)] border border-slate-100 p-2 z-50 overflow-hidden"
              >
                <div className="p-4 border-b border-slate-50 mb-1 bg-slate-50/50 rounded-xl">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Identity Verified</p>
                  <p className="text-xs font-bold text-slate-900 truncate">Token: {user?.uid.slice(0, 8)}...</p>
                </div>
                
                <button className="w-full flex items-center gap-3 px-4 py-3 text-xs font-black text-slate-600 hover:bg-slate-50 rounded-xl transition-all uppercase tracking-widest">
                  <Settings className="h-4 w-4" /> Account Protocol
                </button>
                
                <button 
                  onClick={logout}
                  className="w-full flex items-center gap-3 px-4 py-3 text-xs font-black text-rose-500 hover:bg-rose-50 rounded-xl transition-all uppercase tracking-widest"
                >
                  <LogOut className="h-4 w-4" /> Terminate Session
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
