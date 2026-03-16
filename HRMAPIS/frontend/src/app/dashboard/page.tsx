'use client';

import React from 'react';
import StatCard from '@/components/ui/StatCard';
import { 
  Users, 
  Calendar, 
  Clock, 
  CreditCard,
  ArrowUpRight,
  TrendingUp,
  AlertCircle,
  ChevronRight
} from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export default function DashboardPage() {
  const stats = [
    { title: 'Personnel Force', value: '1,248', icon: Users, change: '+12%', trend: 'up' },
    { title: 'Active Synchronization', value: '942', icon: Clock, change: '+5.2%', trend: 'up' },
    { title: 'Protocol Requests', value: '24', icon: Calendar, change: '-2', trend: 'down' },
    { title: 'Capital Flow', value: '$842K', icon: CreditCard, change: '+8%', trend: 'up' },
  ];

  return (
    <div className="space-y-10 py-6 relative">
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] flex items-center justify-center overflow-hidden">
        <motion.img 
          src="/logo.png" 
          alt="" 
          className="w-[800px] h-[800px] object-contain"
          animate={{ 
            rotate: 360,
            scale: [1, 1.1, 1]
          }}
          transition={{ 
            rotate: { duration: 100, repeat: Infinity, ease: "linear" },
            scale: { duration: 20, repeat: Infinity, ease: "easeInOut" }
          }}
        />
      </div>
      {/* Precision Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter leading-tight mb-2">
            System <span className="text-blue-600">Matrix</span>
          </h1>
          <p className="text-slate-500 font-bold text-lg flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Operational Status: <span className="text-slate-900 uppercase tracking-widest text-xs ml-1 font-black">Optimized</span>
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex -space-x-3">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="w-10 h-10 rounded-xl border-2 border-white bg-slate-100 overflow-hidden relative group cursor-pointer shadow-sm">
                <div className="absolute inset-0 bg-blue-600/10 group-hover:bg-transparent transition-all" />
                <Users className="w-full h-full p-2.5 text-slate-400 group-hover:text-blue-500 transition-colors" />
              </div>
            ))}
            <div className="w-10 h-10 rounded-xl border-2 border-white bg-slate-900 flex items-center justify-center text-[10px] font-black text-white shadow-xl z-10">
              +12
            </div>
          </div>
          <button className="h-10 px-6 bg-slate-900 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-blue-600 transition-all shadow-xl shadow-slate-900/10 active:scale-95">
            Deploy Report
          </button>
        </div>
      </div>

      {/* Primary Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white p-6 rounded-3xl border border-slate-100 hover:border-blue-200 transition-all hover:shadow-[0_20px_40px_rgba(0,0,0,0.03)] group"
          >
            <div className="flex items-center justify-between mb-6">
              <div className={cn("p-3 rounded-2xl bg-slate-50 border border-slate-100 group-hover:bg-blue-50 group-hover:border-blue-100 transition-colors")}>
                <stat.icon className="h-5 w-5 text-slate-400 group-hover:text-blue-600" />
              </div>
              <div className={cn(
                "px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest",
                stat.trend === 'up' ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"
              )}>
                {stat.change}
              </div>
            </div>
            <p className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-1">{stat.title}</p>
            <h3 className="text-3xl font-black text-slate-900 tracking-tight">{stat.value}</h3>
            <div className="mt-4 h-1 w-full bg-slate-50 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-blue-600"
                initial={{ width: 0 }}
                animate={{ width: '65%' }}
                transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
              />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
            <div className="flex items-center justify-between mb-10">
              <h2 className="text-xl font-black text-slate-900 tracking-tight uppercase tracking-[0.1em]">Recent Talent Acquisition</h2>
              <button className="text-xs font-black text-blue-600 uppercase tracking-widest hover:underline px-4 py-2 hover:bg-blue-50 rounded-xl transition-all">View Analytics</button>
            </div>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center justify-between p-5 rounded-3xl border border-transparent hover:border-slate-100 hover:bg-slate-50/50 transition-all group">
                  <div className="flex items-center gap-5">
                    <div className="h-12 w-12 bg-slate-100 rounded-2xl flex items-center justify-center border border-white group-hover:bg-white transition-colors">
                      <Users className="h-6 w-6 text-slate-400 group-hover:text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm font-black text-slate-900">Protocol Associate {i}</p>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Onboarding Matrix</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <p className="text-xs font-black text-slate-900 leading-none">Status: Active</p>
                      <div className="mt-1.5 h-1 w-12 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500 w-3/4" />
                      </div>
                    </div>
                    <button className="p-2.5 text-slate-300 hover:text-blue-600 transition-colors">
                      <TrendingUp className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white shadow-2xl shadow-slate-900/20 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/20 blur-[60px] rounded-full group-hover:scale-150 transition-transform duration-700" />
            <div className="relative z-10">
              <h2 className="text-lg font-black uppercase tracking-[0.2em] mb-6">Action Terminal</h2>
              <div className="space-y-3">
                {['Broadcast Protocol', 'Audit Resource', 'Initialize Scan'].map((action) => (
                  <button key={action} className="w-full flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 border border-white/5 rounded-2xl transition-all group/btn">
                    <span className="text-[10px] font-black uppercase tracking-widest">{action}</span>
                    <ArrowUpRight className="h-4 w-4 text-slate-600 group-hover/btn:text-blue-400 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-all" />
                  </button>
                ))}
              </div>
              <div className="mt-10 p-5 bg-blue-600 rounded-3xl">
                <p className="text-[10px] font-black uppercase tracking-widest mb-1 opacity-80">Security Status</p>
                <div className="flex items-center justify-between">
                  <span className="text-base font-black">Level Alpha</span>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4].map(b => (
                      <div key={b} className="h-4 w-1 bg-white/30 rounded-full" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
