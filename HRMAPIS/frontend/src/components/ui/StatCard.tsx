import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ElementType;
  trend?: {
    value: number;
    isUp: boolean;
  };
  color: 'blue' | 'green' | 'orange' | 'purple' | 'red';
}

const colorMap = {
  blue: {
    bg: 'bg-blue-600/10',
    icon: 'text-blue-600',
    border: 'border-blue-100',
    glow: 'shadow-blue-500/10'
  },
  green: {
    bg: 'bg-emerald-600/10',
    icon: 'text-emerald-600',
    border: 'border-emerald-100',
    glow: 'shadow-emerald-500/10'
  },
  orange: {
    bg: 'bg-orange-600/10',
    icon: 'text-orange-600',
    border: 'border-orange-100',
    glow: 'shadow-orange-500/10'
  },
  purple: {
    bg: 'bg-violet-600/10',
    icon: 'text-violet-600',
    border: 'border-violet-100',
    glow: 'shadow-violet-500/10'
  },
  red: {
    bg: 'bg-rose-600/10',
    icon: 'text-rose-600',
    border: 'border-rose-100',
    glow: 'shadow-rose-500/10'
  }
};

export default function StatCard({ title, value, icon: Icon, trend, color }: StatCardProps) {
  const styles = colorMap[color];

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.03, boxShadow: '0 25px 50px -12px rgba(37, 99, 235, 0.15)' }}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "bg-white rounded-[2.5rem] p-8 border transition-all duration-500 group relative overflow-hidden",
        styles.border,
        styles.glow
      )}
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-transparent to-slate-50 opacity-50 rounded-bl-[5rem]" />
      
      <div className="flex items-start justify-between mb-8 relative z-10">
        <motion.div 
          whileHover={{ rotate: 15, scale: 1.15 }}
          className={cn("p-5 rounded-3xl transition-all duration-300 shadow-sm", styles.bg)}
        >
          <Icon className={cn("h-8 w-8", styles.icon)} />
        </motion.div>
        
        {trend && (
          <div className={cn(
            "flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-black tracking-wider uppercase border shadow-sm backdrop-blur-md",
            trend.isUp 
              ? "text-emerald-600 bg-emerald-50 border-emerald-100" 
              : "text-rose-600 bg-rose-50 border-rose-100"
          )}>
            {trend.isUp ? <ArrowUpRight className="h-4 w-4 stroke-[3]" /> : <ArrowDownRight className="h-4 w-4 stroke-[3]" />}
            {trend.value}%
          </div>
        )}
      </div>

      <div className="relative z-10">
        <p className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-2">{title}</p>
        <h3 className="text-4xl font-black text-slate-900 tracking-tight">
          {value}
        </h3>
      </div>
      
      <div className="mt-8 pt-6 border-t border-slate-50 relative z-10">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Real-time Stats</span>
          <div className="flex gap-1.5">
            {[1, 2, 3, 4].map((i) => (
              <motion.div
                key={i}
                animate={{ 
                  height: [12, 24, 12],
                  opacity: [0.3, 1, 0.3] 
                }}
                transition={{ 
                  duration: 1 + (i * 0.2), 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
                className={cn("w-1.5 rounded-full", styles.icon.replace('text-', 'bg-'))}
              />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
