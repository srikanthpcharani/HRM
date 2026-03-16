'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Users, 
  Clock, 
  FileText, 
  CreditCard,
  ChevronRight,
  LogOut
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

const navItems = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Employees', href: '/employees', icon: Users },
  { name: 'Attendance', href: '/attendance', icon: Clock },
  { name: 'Leaves', href: '/leaves', icon: FileText },
  { name: 'Payroll', href: '/payroll', icon: CreditCard },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { logout } = useAuth();

  return (
    <aside className="w-72 bg-slate-900 border-r border-white/5 h-screen sticky top-0 flex flex-col z-50">
      {/* Branding Section */}
      <div className="p-8 border-b border-white/5 flex flex-col items-center text-center">
        <motion.div 
          className="relative mb-6"
          animate={{ 
            scale: [1, 1.1, 1],
            rotate: [0, 5, -5, 0]
          }}
          transition={{ 
            duration: 5, 
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <div className="absolute inset-0 bg-blue-600/30 blur-2xl rounded-full" />
          <img src="/logo.png" alt="Nexi5" className="w-20 h-20 object-contain relative z-10 drop-shadow-[0_0_15px_rgba(37,99,235,0.5)]" />
        </motion.div>
        <div>
          <h1 className="text-3xl font-black text-white tracking-[0.2em] leading-none mb-2">NEXI<span className="text-blue-500">5</span></h1>
          <p className="text-xs font-black text-blue-400 uppercase tracking-[0.3em]">Global Ecosystem</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-6 space-y-2 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group flex items-center gap-4 px-4 py-4 rounded-xl transition-all duration-300 relative",
                isActive 
                  ? "bg-blue-600/10 text-white" 
                  : "text-slate-400 hover:text-white hover:bg-white/5"
              )}
            >
              <Icon className={cn(
                "w-5 h-5 transition-transform group-hover:scale-110",
                isActive ? "text-blue-500" : "text-slate-500 group-hover:text-blue-400"
              )} />
              <span className="text-sm font-black uppercase tracking-widest">{item.name}</span>
              
              {isActive && (
                <motion.div 
                  layoutId="sidebar-active"
                  className="absolute left-0 w-1 h-6 bg-blue-600 rounded-full"
                />
              )}
            </Link>
          );
        })}
      </nav>

      {/* User Actions */}
      <div className="p-6 border-t border-white/5 bg-slate-950/30">
        <button
          onClick={logout}
          className="w-full flex items-center gap-4 px-4 py-4 text-slate-400 hover:text-rose-400 hover:bg-rose-400/5 rounded-xl transition-all group"
        >
          <LogOut className="w-5 h-5 group-hover:rotate-12 transition-transform" />
          <span className="text-sm font-black uppercase tracking-widest">Terminate Access</span>
        </button>
      </div>
    </aside>
  );
}
